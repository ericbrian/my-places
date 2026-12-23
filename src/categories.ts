import type { CSSProperties } from "react";
import geoJson, { type PlaceType } from "./geojson";
import { BriefcaseIcon, CalendarIcon, HomeIcon, PlaneIcon, SparkleIcon, StarIcon, type IconComponent } from "./icons";

export interface CategoryConfig {
    label: string;
    Icon: IconComponent;
    /** Main pin / toggle color. */
    color: string;
    /** End color of the popup header gradient. */
    gradientEnd: string;
    /** Darker shade used for the popup's category pill text. */
    darkColor: string;
    /** RGB triplet of `color`, for translucent variants. */
    rgb: string;
    /** Whether the category is shown when the page loads. */
    defaultVisible: boolean;
}

/** Display order of categories in the control panel. */
export const CATEGORY_ORDER: PlaceType[] = ["Birth", "Home", "Work", "Travel", "Upcoming", "Future"];

export const CATEGORIES: Record<PlaceType, CategoryConfig> = {
    Birth: { label: "Birth", gradientEnd: "#7c3aed", Icon: SparkleIcon, color: "#8b5cf6", darkColor: "#6d28d9", rgb: "139, 92, 246", defaultVisible: true },
    Home: { label: "Home", gradientEnd: "#059669", Icon: HomeIcon, color: "#10b981", darkColor: "#047857", rgb: "16, 185, 129", defaultVisible: true },
    Work: { label: "Work", gradientEnd: "#1d4ed8", Icon: BriefcaseIcon, color: "#3b82f6", darkColor: "#1d4ed8", rgb: "59, 130, 246", defaultVisible: true },
    Travel: { label: "Travel", gradientEnd: "#be185d", Icon: PlaneIcon, color: "#ec4899", darkColor: "#be185d", rgb: "236, 72, 153", defaultVisible: true },
    Upcoming: { label: "Upcoming", gradientEnd: "#0891b2", Icon: CalendarIcon, color: "#06b6d4", darkColor: "#0e7490", rgb: "6, 182, 212", defaultVisible: true },
    Future: { label: "Future", gradientEnd: "#d97706", Icon: StarIcon, color: "#f59e0b", darkColor: "#b45309", rgb: "245, 158, 11", defaultVisible: false },
};

/** Number of places in each category. */
export const CATEGORY_COUNTS = geoJson.features.reduce(
    (counts, f) => ({ ...counts, [f.properties.placeType]: counts[f.properties.placeType] + 1 }),
    Object.fromEntries(CATEGORY_ORDER.map((t) => [t, 0])) as Record<PlaceType, number>,
);

export type CategoryVisibility = Record<PlaceType, boolean>;

export const defaultVisibility = (): CategoryVisibility =>
    Object.fromEntries(CATEGORY_ORDER.map((t) => [t, CATEGORIES[t].defaultVisible])) as CategoryVisibility;

/** CSS custom properties consumed by the category-colored classes in App.css. */
export const categoryStyle = (type: PlaceType): CSSProperties => {
    const c = CATEGORIES[type];
    return {
        "--cat-color": c.color,
        "--cat-gradient-end": c.gradientEnd,
        "--cat-dark": c.darkColor,
        "--cat-rgb": c.rgb,
    } as CSSProperties;
};
