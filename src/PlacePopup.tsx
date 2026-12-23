import { useEffect, useSyncExternalStore } from "react";
import DOMPurify from "dompurify";
import { Popup } from "react-map-gl/mapbox";
import type { PlaceProperties } from "./geojson";
import { CATEGORIES, categoryStyle } from "./categories";
import { CloseIcon, ZoomInIcon } from "./icons";

export interface SelectedPlace extends PlaceProperties {
    longitude: number;
    latitude: number;
}

interface PlacePopupProps {
    place: SelectedPlace;
    onClose: () => void;
    onZoom: () => void;
}

/**
 * Keep the card clear of its pin. Pins are anchored at their tip and are about
 * 56px tall when selected, so cards above the pin are lifted by that much.
 */
const POPUP_OFFSETS = {
    top: [0, 6],
    "top-left": [0, 6],
    "top-right": [0, 6],
    bottom: [0, -58],
    "bottom-left": [0, -58],
    "bottom-right": [0, -58],
    left: [22, -28],
    right: [-22, -28],
} satisfies Record<string, [number, number]>;

const SMALL_SCREEN = "(max-width: 600px)";

/** True on phone-sized screens, where the card is shown as a bottom sheet instead of a map popup. */
function useIsSmallScreen(): boolean {
    return useSyncExternalStore(
        (onChange) => {
            const mql = window.matchMedia(SMALL_SCREEN);
            mql.addEventListener("change", onChange);
            return () => mql.removeEventListener("change", onChange);
        },
        () => window.matchMedia(SMALL_SCREEN).matches,
    );
}

/** "al-Kobar, Saudi Arabia" → name "al-Kobar", region "Saudi Arabia". */
function splitPlace(place: string): { name: string; region: string | null } {
    const comma = place.indexOf(",");
    if (comma === -1) return { name: place, region: null };
    return { name: place.slice(0, comma).trim(), region: place.slice(comma + 1).trim() };
}

export function PlacePopup({ place, onClose, onZoom }: PlacePopupProps) {
    const { Icon, label } = CATEGORIES[place.placeType];
    const { name, region } = splitPlace(place.place);

    // Close with Escape
    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => e.key === "Escape" && onClose();
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [onClose]);

    const isSmallScreen = useIsSmallScreen();

    const card = (
        <article className="place-card" style={categoryStyle(place.placeType)}>
            <header className="place-card-header">
                <span className="place-card-chip">
                    <Icon size={13} strokeWidth={2.25} />
                    {label}
                </span>
                <button type="button" className="place-card-close" aria-label="Close" onClick={onClose}>
                    <CloseIcon size={14} strokeWidth={2.25} />
                </button>
            </header>

            <h3 className="place-card-name">{name}</h3>
            {region && <p className="place-card-region">{region}</p>}
            {place.localname && (
                <p className="place-card-localname" dir="auto">
                    {place.localname}
                </p>
            )}

            <div
                className="place-card-description"
                dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(place.description) }}
            />

            <footer className="place-card-footer">
                <button type="button" className="place-card-zoom" onClick={onZoom}>
                    <ZoomInIcon size={14} />
                    Zoom in here
                </button>
            </footer>
        </article>
    );

    if (isSmallScreen) {
        return <div className="place-sheet">{card}</div>;
    }

    return (
        <Popup
            longitude={place.longitude}
            latitude={place.latitude}
            onClose={onClose}
            closeButton={false}
            closeOnClick={false}
            focusAfterOpen={false}
            offset={POPUP_OFFSETS}
            maxWidth="none"
            className="place-popup"
        >
            {card}
        </Popup>
    );
}
