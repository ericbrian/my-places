import type { PlaceType } from "./geojson";
import { CATEGORIES, categoryStyle } from "./categories";

interface MapMarkerProps {
    place: string;
    localname: string | null;
    placeType: PlaceType;
    isSelected?: boolean;
}

/** Teardrop pin with a hover / selected tooltip. Click handling lives on the parent <Marker>. */
export function MapMarker({ place, localname, placeType, isSelected = false }: MapMarkerProps) {
    const { Icon, color } = CATEGORIES[placeType];

    return (
        <div className={`map-marker${isSelected ? " is-selected" : ""}`} style={categoryStyle(placeType)}>
            <div className="marker-tooltip">
                <Icon size={14} />
                <div className="marker-tooltip-text">
                    <span>{place}</span>
                    {localname && <span className="marker-tooltip-localname">{localname}</span>}
                </div>
            </div>

            <svg className="marker-pin" width="34" height="44" viewBox="0 0 34 44" fill="none" aria-hidden="true">
                <path
                    d="M17 1C8.163 1 1 8.163 1 17c0 11 16 26 16 26s16-15 16-26C33 8.163 25.837 1 17 1z"
                    fill={color}
                    stroke="#ffffff"
                    strokeWidth="1.5"
                />
                <Icon x={8} y={7} size={18} color="#ffffff" strokeWidth={2.25} />
            </svg>
        </div>
    );
}
