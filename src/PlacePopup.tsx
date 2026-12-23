import DOMPurify from "dompurify";
import { Popup } from "react-map-gl/mapbox";
import type { PlaceProperties } from "./geojson";
import { CATEGORIES, categoryStyle } from "./categories";

export interface SelectedPlace extends PlaceProperties {
    longitude: number;
    latitude: number;
}

export function PlacePopup({ place, onClose }: { place: SelectedPlace; onClose: () => void }) {
    const category = CATEGORIES[place.placeType];

    return (
        <Popup
            longitude={place.longitude}
            latitude={place.latitude}
            onClose={onClose}
            closeOnClick={false}
            className="custom-popup"
        >
            <div style={categoryStyle(place.placeType)}>
                <div className="popup-header">
                    <div className="popup-icon">
                        <category.Icon size={22} />
                    </div>
                    <div className="popup-title">
                        <h3>{place.place}</h3>
                        {place.localname && <h4>{place.localname}</h4>}
                    </div>
                </div>

                <div className="popup-body">
                    <div
                        className="popup-description"
                        dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(place.description) }}
                    />
                    <span className="popup-pill">{category.label}</span>
                </div>
            </div>
        </Popup>
    );
}
