import type { PlaceType } from "./geojson";
import { CATEGORIES, CATEGORY_ORDER, categoryStyle, type CategoryVisibility } from "./categories";

interface ControlPanelProps {
    visibility: CategoryVisibility;
    onToggle: (type: PlaceType) => void;
    onReset: () => void;
}

export function ControlPanel({ visibility, onToggle, onReset }: ControlPanelProps) {
    return (
        <div className="glass-panel control-panel">
            <div className="control-panel-heading">Categories</div>
            <div className="category-list">
                {CATEGORY_ORDER.map((type) => {
                    const { label, icon } = CATEGORIES[type];
                    const active = visibility[type];
                    return (
                        <button
                            key={type}
                            type="button"
                            className={`category-toggle${active ? " is-active" : ""}`}
                            style={categoryStyle(type)}
                            aria-pressed={active}
                            onClick={() => onToggle(type)}
                        >
                            <span className="category-toggle-icon">{icon}</span>
                            {label}
                        </button>
                    );
                })}
            </div>

            <div className="control-panel-footer">
                <button type="button" className="reset-button" onClick={onReset}>
                    🔄 Reset View
                </button>
            </div>
        </div>
    );
}
