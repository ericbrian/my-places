import type { PlaceType } from "./geojson";
import { ResetIcon } from "./icons";
import { CATEGORIES, CATEGORY_COUNTS, CATEGORY_ORDER, categoryStyle, type CategoryVisibility } from "./categories";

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
                    const { label, Icon } = CATEGORIES[type];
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
                            <span className="category-toggle-icon">
                                <Icon size={12} strokeWidth={2.5} />
                            </span>
                            <span className="category-toggle-label">{label}</span>
                            <span className="category-toggle-count">{CATEGORY_COUNTS[type]}</span>
                        </button>
                    );
                })}
            </div>

            <div className="control-panel-footer">
                <button type="button" className="reset-button" onClick={onReset}>
                    <ResetIcon size={13} />
                    Reset View
                </button>
            </div>
        </div>
    );
}
