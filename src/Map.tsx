import { useState, useRef, useMemo, useCallback } from "react";
import Map, { Marker } from "react-map-gl/mapbox";
import type { MapRef } from "react-map-gl/mapbox";
import Supercluster from "supercluster";
import type { BBox } from "geojson";

import "mapbox-gl/dist/mapbox-gl.css";
import { mapboxAccessToken, siteTitle } from "./siteconfig";
import geoJson, { type PlaceProperties, type PlaceType } from "./geojson";
import { defaultVisibility } from "./categories";
import { MapMarker } from "./MapMarker";
import { ClusterMarker } from "./ClusterMarker";
import { PlacePopup, type SelectedPlace } from "./PlacePopup";
import { ControlPanel } from "./ControlPanel";
import { MapIcon } from "./icons";

type LngLatBounds = [[number, number], [number, number]];

/** Bounds that fit every place, plus a 10% buffer used to limit panning. */
function computeBounds(): { fitBounds: LngLatBounds; maxBounds: LngLatBounds } {
    const lngs = geoJson.features.map((f) => f.geometry.coordinates[0]);
    const lats = geoJson.features.map((f) => f.geometry.coordinates[1]);
    const [minLng, maxLng] = [Math.min(...lngs), Math.max(...lngs)];
    const [minLat, maxLat] = [Math.min(...lats), Math.max(...lats)];
    const lngBuffer = (maxLng - minLng) * 0.1;
    const latBuffer = (maxLat - minLat) * 0.1;

    return {
        fitBounds: [[minLng, minLat], [maxLng, maxLat]],
        maxBounds: [
            [minLng - lngBuffer, minLat - latBuffer],
            [maxLng + lngBuffer, maxLat + latBuffer],
        ],
    };
}

/** Rough zoom level for a span in degrees, so the first render doesn't jump. */
function zoomForSpan(degrees: number): number {
    if (degrees > 100) return 1;
    if (degrees > 50) return 2;
    if (degrees > 20) return 3;
    if (degrees > 10) return 4;
    if (degrees > 5) return 5;
    return 6;
}

const bounds = computeBounds();
const [[west, south], [east, north]] = bounds.fitBounds;
const initialViewState = {
    longitude: (west + east) / 2,
    latitude: (south + north) / 2,
    zoom: zoomForSpan(Math.max(east - west, north - south)),
};

function MapComponent() {
    const mapRef = useRef<MapRef>(null);
    const [viewState, setViewState] = useState(initialViewState);
    const [visibility, setVisibility] = useState(defaultVisibility);
    const [selected, setSelected] = useState<SelectedPlace | null>(null);

    const toggleCategory = (type: PlaceType) => setVisibility((v) => ({ ...v, [type]: !v[type] }));

    // Cluster index over the places in the visible categories
    const clusterIndex = useMemo(() => {
        const index = new Supercluster<PlaceProperties>({ radius: 18, maxZoom: 10 });
        index.load(geoJson.features.filter((f) => visibility[f.properties.placeType]));
        return index;
    }, [visibility]);

    // Clusters and single places in the current viewport
    const clusters = useMemo(() => {
        const b = mapRef.current?.getMap().getBounds();
        const bbox: BBox = b ? [b.getWest(), b.getSouth(), b.getEast(), b.getNorth()] : [-180, -85, 180, 85];
        return clusterIndex.getClusters(bbox, Math.floor(viewState.zoom));
    }, [clusterIndex, viewState]);

    const closePopup = useCallback(() => setSelected(null), []);

    const zoomToSelected = () => {
        if (!selected) return;
        const { longitude, latitude } = selected;
        setViewState((prev) => ({ ...prev, longitude, latitude, zoom: Math.max(prev.zoom, 11) }));
    };

    const zoomIntoCluster = (clusterId: number, longitude: number, latitude: number) => {
        const zoom = clusterIndex.getClusterExpansionZoom(clusterId);
        setViewState((prev) => ({ ...prev, longitude, latitude, zoom: Math.min(zoom, 18) }));
    };

    return (
        <Map
            ref={mapRef}
            {...viewState}
            mapboxAccessToken={mapboxAccessToken}
            onMove={(evt) => setViewState(evt.viewState)}
            style={{ width: "100vw", height: "100vh" }}
            mapStyle="mapbox://styles/mapbox/light-v11"
            projection="mercator"
            maxBounds={bounds.maxBounds}
            minZoom={0}
        >
            {clusters.map((feature) => {
                const [longitude, latitude] = feature.geometry.coordinates;
                const props = feature.properties;

                if ("cluster" in props && props.cluster) {
                    const { cluster_id, point_count } = props;
                    return (
                        <Marker
                            key={`cluster-${cluster_id}`}
                            longitude={longitude}
                            latitude={latitude}
                            anchor="center"
                            onClick={(e) => {
                                e.originalEvent.stopPropagation();
                                zoomIntoCluster(cluster_id, longitude, latitude);
                            }}
                        >
                            <ClusterMarker count={point_count} />
                        </Marker>
                    );
                }

                const place = props as PlaceProperties;
                return (
                    <Marker
                        key={`point-${longitude}-${latitude}-${place.place}`}
                        longitude={longitude}
                        latitude={latitude}
                        anchor="bottom"
                        onClick={(e) => {
                            e.originalEvent.stopPropagation();
                            setSelected({ ...place, longitude, latitude });
                        }}
                    >
                        <MapMarker
                            place={place.place}
                            localname={place.localname}
                            placeType={place.placeType}
                            isSelected={selected?.place === place.place}
                        />
                    </Marker>
                );
            })}

            {selected && <PlacePopup place={selected} onClose={closePopup} onZoom={zoomToSelected} />}

            <div className="glass-panel site-title">
                <h1>
                    <MapIcon className="site-title-icon" size={24} />
                    {siteTitle}
                </h1>
            </div>

            <ControlPanel visibility={visibility} onToggle={toggleCategory} onReset={() => setViewState(initialViewState)} />
        </Map>
    );
}

export default MapComponent;
