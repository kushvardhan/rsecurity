
"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
    RS_CENTERS,
    type RsCenter,
} from "@/src/data/centers";

/* =========================================================
   CONFIGURATION
========================================================= */

const SVG_WIDTH = 460;
const SVG_HEIGHT = 520;

const GEOJSON_URL = "/maps/india-states.geojson";

const STATES = [
    "Jharkhand",
    "Odisha",
    "Bihar",
    "All States",
] as const;

type StateName = "Bihar" | "Jharkhand" | "Odisha";

interface GeoFeature {
    type: "Feature";
    properties: Record<string, unknown>;
    geometry: {
        type: "Polygon" | "MultiPolygon";
        coordinates: any;
    };
}

interface GeoJSONData {
    type: "FeatureCollection";
    features: GeoFeature[];
}

interface MapFeature {
    feature: GeoFeature;
    state: StateName;
}

/* =========================================================
   ONLY THREE STATES

   No neighbouring states are allowed on the map.
========================================================= */

const ALLOWED_STATES: StateName[] = [
    "Bihar",
    "Jharkhand",
    "Odisha",
];

const STATE_COLORS: Record<StateName, string> = {
    Bihar: "#A94D60",
    Jharkhand: "#681421",
    Odisha: "#B76879",
};

const STATE_GRADIENTS: Record<StateName, string> = {
    Bihar: "url(#biharMaroonGrad)",
    Jharkhand: "url(#jharkhandMaroonGrad)",
    Odisha: "url(#odishaMaroonGrad)",
};

const STATE_LABELS: Record<
    StateName,
    { label: string; coordinates: [number, number] }
> = {
    Bihar: {
        label: "BIHAR",
        coordinates: [85.35, 25.35],
    },
    Jharkhand: {
        label: "JHARKHAND",
        coordinates: [85.45, 23.45],
    },
    Odisha: {
        label: "ODISHA",
        coordinates: [84.65, 19.75],
    },
};

/* =========================================================
   STATE NAME NORMALIZATION

   Handles common names used in Indian GeoJSON datasets.
========================================================= */

const STATE_ALIASES: Record<string, StateName> = {
    BIHAR: "Bihar",
    JHARKHAND: "Jharkhand",
    ODISHA: "Odisha",
    ORISSA: "Odisha",
};

function normalizeStateName(value: unknown): StateName | null {
    if (typeof value !== "string") return null;

    const normalized = value
        .trim()
        .toUpperCase()
        .replace(/[_-]/g, " ")
        .replace(/\s+/g, " ");

    return STATE_ALIASES[normalized] ?? null;
}

/* =========================================================
   DETECT PARENT STATE

   Works with:
   1. State-level GeoJSON
   2. District-level GeoJSON

   Examples of supported properties:
   st_nm, ST_NM, STATE, state, STNAME,
   NAME_1, State_Name, state_name, etc.
========================================================= */

function getFeatureState(feature: GeoFeature): StateName | null {
    const properties = feature.properties;

    const parentStateKeys = [
        "st_nm",
        "ST_NM",
        "state_name",
        "STATE_NAME",
        "state",
        "State",
        "STATE",
        "State_Name",
        "stateName",
        "stname",
        "STNAME",
        "parent_state",
        "PARENT_STATE",
        "NAME_1",
        "name_1",
        "STATE_NAME_1",
    ];

    // First try parent-state properties.
    for (const key of parentStateKeys) {
        const result = normalizeStateName(properties[key]);

        if (result) return result;
    }

    // Then try state-level feature names.
    const featureNameKeys = [
        "name",
        "NAME",
        "StateName",
        "stateName",
        "shapeName",
        "STATE_NAME",
        "st_nm",
    ];

    for (const key of featureNameKeys) {
        const result = normalizeStateName(properties[key]);

        if (result) return result;
    }

    return null;
}

/* =========================================================
   GEOGRAPHICAL COORDINATE EXTRACTION

   Supports Polygon and MultiPolygon.
========================================================= */

function getAllCoordinates(
    feature: GeoFeature
): [number, number][] {
    const coordinates: [number, number][] = [];

    function walk(value: unknown): void {
        if (!Array.isArray(value)) return;

        if (
            value.length >= 2 &&
            typeof value[0] === "number" &&
            typeof value[1] === "number"
        ) {
            coordinates.push([value[0], value[1]]);
            return;
        }

        value.forEach(walk);
    }

    walk(feature.geometry.coordinates);

    return coordinates;
}

/* =========================================================
   DYNAMIC MAP BOUNDS

   Calculate bounds ONLY from the three allowed states.

   This removes neighbouring-state fragments and
   automatically zooms into the required geographical area.
========================================================= */

interface MapBounds {
    minLng: number;
    maxLng: number;
    minLat: number;
    maxLat: number;
    centerLat: number;
}

function calculateMapBounds(
    features: MapFeature[]
): MapBounds {
    const allCoordinates = features.flatMap(({ feature }) =>
        getAllCoordinates(feature)
    );

    const fallback: MapBounds = {
        minLng: 82.5,
        maxLng: 88.5,
        minLat: 18,
        maxLat: 27,
        centerLat: 23,
    };

    if (!allCoordinates.length) return fallback;

    const lngs = allCoordinates.map(([lng]) => lng);
    const lats = allCoordinates.map(([, lat]) => lat);

    const minLng = Math.min(...lngs);
    const maxLng = Math.max(...lngs);
    const minLat = Math.min(...lats);
    const maxLat = Math.max(...lats);

    return {
        minLng,
        maxLng,
        minLat,
        maxLat,
        centerLat: (minLat + maxLat) / 2,
    };
}

/* =========================================================
   GEOGRAPHICAL PROJECTION

   Uses longitude and latitude instead of manually
   positioned polygon coordinates.

   Equirectangular projection with latitude correction.
========================================================= */

function createProjection(bounds: MapBounds) {
    const padding = 20;

    const availableWidth = SVG_WIDTH - padding * 2;
    const availableHeight = SVG_HEIGHT - padding * 2;

    const longitudeScale = Math.cos(
        (bounds.centerLat * Math.PI) / 180
    );

    const projectX = (lng: number) =>
        lng * longitudeScale;

    const projectY = (lat: number) => lat;

    const minX = projectX(bounds.minLng);
    const maxX = projectX(bounds.maxLng);

    const minY = projectY(bounds.minLat);
    const maxY = projectY(bounds.maxLat);

    const geographicWidth = maxX - minX || 1;
    const geographicHeight = maxY - minY || 1;

    // Fit the entire three-state region while maximizing
    // the available map area.
    const scale = Math.min(
        availableWidth / geographicWidth,
        availableHeight / geographicHeight
    );

    const renderedWidth = geographicWidth * scale;
    const renderedHeight = geographicHeight * scale;

    const offsetX =
        (SVG_WIDTH - renderedWidth) / 2;

    const offsetY =
        (SVG_HEIGHT - renderedHeight) / 2;

    return ([lng, lat]: [number, number]): [number, number] => {
        const x =
            offsetX + (projectX(lng) - minX) * scale;

        const y =
            SVG_HEIGHT -
            offsetY -
            (projectY(lat) - minY) * scale;

        return [
            Number(x.toFixed(2)),
            Number(y.toFixed(2)),
        ];
    };
}

/* =========================================================
   GEOJSON RING -> SVG PATH

   Original geographical boundary vertices are preserved.
   No artificial smoothing or manually drawn state shapes.
========================================================= */

function ringToPath(
    ring: [number, number][],
    project: (point: [number, number]) => [number, number]
): string {
    if (ring.length < 3) return "";

    const points = ring.map(project);

    return (
        points
            .map(([x, y], index) => {
                return `${index === 0 ? "M" : "L"} ${x} ${y}`;
            })
            .join(" ") + " Z"
    );
}

function featureToPath(
    feature: GeoFeature,
    project: (point: [number, number]) => [number, number]
): string {
    const { type, coordinates } = feature.geometry;

    if (type === "Polygon") {
        return coordinates
            .map((ring: [number, number][]) =>
                ringToPath(ring, project)
            )
            .join(" ");
    }

    if (type === "MultiPolygon") {
        return coordinates
            .flatMap((polygon: [number, number][][]) =>
                polygon.map((ring) => ringToPath(ring, project))
            )
            .join(" ");
    }

    return "";
}

/* =========================================================
   STATE LABEL POSITION
========================================================= */

function getLabelPosition(
    state: StateName,
    project: (point: [number, number]) => [number, number]
) {
    return project(STATE_LABELS[state].coordinates);
}

/* =========================================================
   COMPONENT
========================================================= */

export function CenterLocator3D() {
    const [selectedState, setSelectedState] =
        useState<string>("Jharkhand");

    const [selectedDistrict, setSelectedDistrict] =
        useState<string>("All");

    const [activeCenterId, setActiveCenterId] =
        useState<string>("ranchi-hq");

    const [showAllCenters, setShowAllCenters] =
        useState(false);

    const [geoData, setGeoData] =
        useState<GeoJSONData | null>(null);

    const [geoError, setGeoError] =
        useState(false);

    /* =====================================================
       LOAD GEOJSON
    ===================================================== */

    useEffect(() => {
        let cancelled = false;

        async function loadGeoJSON() {
            try {
                const response = await fetch(GEOJSON_URL);

                if (!response.ok) {
                    throw new Error(
                        `GeoJSON loading failed: ${response.status}`
                    );
                }

                const data: GeoJSONData = await response.json();

                if (
                    data.type !== "FeatureCollection" ||
                    !Array.isArray(data.features)
                ) {
                    throw new Error("Invalid GeoJSON FeatureCollection");
                }

                if (!cancelled) {
                    setGeoData(data);
                    setGeoError(false);
                }
            } catch (error) {
                console.error("Center map loading error:", error);

                if (!cancelled) {
                    setGeoError(true);
                }
            }
        }

        loadGeoJSON();

        return () => {
            cancelled = true;
        };
    }, []);

    /* =====================================================
       FILTER GEOJSON
  
       CRITICAL:
       Only the three states are allowed.
  
       Neighbouring states are never rendered.
    ===================================================== */

    const mapFeatures = useMemo<MapFeature[]>(() => {
        if (!geoData) return [];

        return geoData.features
            .map((feature) => ({
                feature,
                state: getFeatureState(feature),
            }))
            .filter(
                (item): item is MapFeature =>
                    item.state !== null &&
                    ALLOWED_STATES.includes(item.state)
            );
    }, [geoData]);

    /* =====================================================
       MAP PROJECTION
    ===================================================== */

    const mapBounds = useMemo(
        () => calculateMapBounds(mapFeatures),
        [mapFeatures]
    );

    const project = useMemo(
        () => createProjection(mapBounds),
        [mapBounds]
    );

    /* =====================================================
       DISTRICT FILTER OPTIONS
    ===================================================== */

    const districtOptions = useMemo(() => {
        const pool =
            selectedState === "All States"
                ? RS_CENTERS
                : RS_CENTERS.filter(
                    (center) => center.state === selectedState
                );

        const unique = Array.from(
            new Set(pool.map((center) => center.district))
        );

        return ["All", ...unique];
    }, [selectedState]);

    /* =====================================================
       FILTER CENTRES
    ===================================================== */

    const filteredCenters = useMemo(() => {
        return RS_CENTERS.filter((center) => {
            const matchState =
                selectedState === "All States" ||
                center.state === selectedState;

            const matchDistrict =
                selectedDistrict === "All" ||
                center.district === selectedDistrict;

            return matchState && matchDistrict;
        });
    }, [selectedState, selectedDistrict]);

    const displayedCenters = showAllCenters
        ? filteredCenters
        : filteredCenters.slice(0, 5);

    /* =====================================================
       ACTIVE CENTRE
    ===================================================== */

    const activeCenter: RsCenter = useMemo(() => {
        return (
            filteredCenters.find(
                (center) => center.id === activeCenterId
            ) ??
            filteredCenters[0] ??
            RS_CENTERS[0]
        );
    }, [activeCenterId, filteredCenters]);

    /* =====================================================
       SELECT STATE
    ===================================================== */

    const handleStateChange = (nextState: string) => {
        setSelectedState(nextState);
        setSelectedDistrict("All");
        setShowAllCenters(false);

        const first =
            nextState === "All States"
                ? RS_CENTERS[0]
                : RS_CENTERS.find(
                    (center) => center.state === nextState
                );

        if (first) {
            setActiveCenterId(first.id);
        }
    };

    /* =====================================================
       SELECT DISTRICT
    ===================================================== */

    const handleDistrictChange = (nextDistrict: string) => {
        setSelectedDistrict(nextDistrict);
        setShowAllCenters(false);

        const first = RS_CENTERS.find(
            (center) =>
                (selectedState === "All States" ||
                    center.state === selectedState) &&
                (nextDistrict === "All" ||
                    center.district === nextDistrict)
        );

        if (first) {
            setActiveCenterId(first.id);
        }
    };

    /* =====================================================
       SELECT CENTRE
  
       Also synchronizes the filters.
    ===================================================== */

    const handleCenterChange = (center: RsCenter) => {
        setActiveCenterId(center.id);
        setSelectedState(center.state);
        setSelectedDistrict("All");
        setShowAllCenters(false);
    };

    /* =====================================================
       SELECT ALL CENTRES
    ===================================================== */

    const handleAllCenters = () => {
        setSelectedState("All States");
        setSelectedDistrict("All");
        setShowAllCenters(true);
        setActiveCenterId(RS_CENTERS[0].id);
    };

    /* =====================================================
       PIN POSITION
  
       Uses the actual centre longitude and latitude.
    ===================================================== */

    const getMarkerPosition = (center: RsCenter) => {
        const [x, y] = project([
            center.lng,
            center.lat,
        ]);

        return {
            left: `${(x / SVG_WIDTH) * 100}%`,
            top: `${(y / SVG_HEIGHT) * 100}%`,
        };
    };

    /* =====================================================
       ACTIVE POINTER
    ===================================================== */

    const [pinX, pinY] = project([
        activeCenter.lng,
        activeCenter.lat,
    ]);

    /* =====================================================
       RENDER
    ===================================================== */

    return (
        <section
            aria-label="Ranchi Security centre locations"
            className="w-full"
        >
            <div className="relative overflow-hidden rounded-[28px] border border-[#E7DDD6] bg-[#FCF9F6] p-5 shadow-[0_24px_60px_-24px_rgba(45,14,19,0.14)] sm:p-8 lg:rounded-[34px] lg:p-10">

                {/* BACKGROUND */}

                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(109,21,34,0.045),transparent_64%)]"
                />

                {/* TOP BAR */}

                <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">

                    <div className="inline-flex items-center rounded-full bg-gradient-to-r from-[#6D1522] to-[#4A0B14] px-5 py-2 text-xs font-semibold text-white shadow-sm">
                        Our Centers
                    </div>

                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#7A666A]">
                        {activeCenter.code} · {activeCenter.district},{" "}
                        {activeCenter.state}
                    </span>

                </div>

                {/* MAIN GRID */}

                <div className="relative z-10 mt-7 grid grid-cols-1 gap-8 lg:mt-9 lg:grid-cols-12 lg:items-center lg:gap-5">

                    {/* =================================================
              LEFT COLUMN
          ================================================= */}

                    <div className="flex flex-col justify-between lg:col-span-4">

                        <div>

                            <h2 className="font-serif text-3xl font-semibold leading-[1.12] tracking-tight text-[#241417] sm:text-[2.25rem]">
                                Find Our Nearest Center
                            </h2>

                            <p className="mt-2.5 text-xs leading-relaxed text-[#5E4B4F] sm:text-sm">
                                Select a state and district to locate the nearest
                                RSPL centre or training campus.
                            </p>

                            {/* STATE AND DISTRICT SELECTORS */}

                            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

                                <div className="relative">

                                    <label
                                        htmlFor="state-select"
                                        className="sr-only"
                                    >
                                        Select State
                                    </label>

                                    <select
                                        id="state-select"
                                        value={selectedState}
                                        onChange={(e) =>
                                            handleStateChange(e.target.value)
                                        }
                                        className="w-full appearance-none rounded-2xl border border-[#DFD4CC] bg-white px-4 py-3 pr-9 text-xs font-semibold text-[#241417] shadow-[0_2px_10px_rgba(36,20,23,0.03)] outline-none transition-colors focus:border-[#6D1522] sm:text-sm"
                                    >
                                        {STATES.map((state) => (
                                            <option key={state} value={state}>
                                                {state}
                                            </option>
                                        ))}
                                    </select>

                                    <span
                                        aria-hidden="true"
                                        className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-[#6D1522]"
                                    >
                                        ▾
                                    </span>

                                </div>

                                <div className="relative">

                                    <label
                                        htmlFor="district-select"
                                        className="sr-only"
                                    >
                                        Select District
                                    </label>

                                    <select
                                        id="district-select"
                                        value={selectedDistrict}
                                        onChange={(e) =>
                                            handleDistrictChange(e.target.value)
                                        }
                                        className="w-full appearance-none rounded-2xl border border-[#DFD4CC] bg-white px-4 py-3 pr-9 text-xs font-semibold text-[#241417] shadow-[0_2px_10px_rgba(36,20,23,0.03)] outline-none transition-colors focus:border-[#6D1522] sm:text-sm"
                                    >
                                        {districtOptions.map((district) => (
                                            <option key={district} value={district}>
                                                {district === "All"
                                                    ? "All Districts"
                                                    : district}
                                            </option>
                                        ))}
                                    </select>

                                    <span
                                        aria-hidden="true"
                                        className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-[#6D1522]"
                                    >
                                        ▾
                                    </span>

                                </div>

                            </div>

                            {/* FIND CENTRES */}

                            <div className="mt-4">

                                <button
                                    type="button"
                                    onClick={() => {
                                        if (filteredCenters[0]) {
                                            setActiveCenterId(filteredCenters[0].id);
                                        }
                                    }}
                                    className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#731725] to-[#4A0A14] px-6 py-3 text-xs font-semibold tracking-wide text-white shadow-[0_10px_24px_-8px_rgba(109,21,34,0.4)] transition-transform hover:scale-[1.02] active:scale-[0.99]"
                                >
                                    <span>Find Centers</span>
                                    <span className="font-mono text-sm">→</span>
                                </button>

                            </div>

                        </div>

                        {/* SELECTED CENTRE SUMMARY */}

                        <div className="mt-8 border-t border-[#E6DCD4] pt-5">

                            <div className="flex items-center justify-between gap-2">

                                <p className="text-xs font-semibold text-[#241417]">
                                    Selected Center
                                </p>

                                <a
                                    href={`tel:${activeCenter.phones[0].replace(
                                        /[^+\d]/g,
                                        ""
                                    )}`}
                                    className="font-mono text-[11px] font-medium text-[#6D1522] hover:underline"
                                >
                                    {activeCenter.phones[0]}
                                </a>

                            </div>

                            <p className="mt-1 text-xs leading-relaxed text-[#5E4B4F]">
                                {activeCenter.address},{" "}
                                {activeCenter.district} — {activeCenter.pincode}
                            </p>

                            <div className="mt-3.5 grid grid-cols-3 gap-2">

                                <button
                                    type="button"
                                    onClick={handleAllCenters}
                                    className="rounded-xl border border-[#E4D9D1] bg-white px-2 py-2 text-center text-[11px] font-medium text-[#3A282B] transition-colors hover:border-[#6D1522] hover:text-[#6D1522]"
                                >
                                    All Centers
                                </button>

                                <a
                                    href="#inquiry-form"
                                    className="rounded-xl border border-[#E4D9D1] bg-white px-2 py-2 text-center text-[11px] font-medium text-[#3A282B] transition-colors hover:border-[#6D1522] hover:text-[#6D1522]"
                                >
                                    Training Inquiry
                                </a>

                                <a
                                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                                        activeCenter.mapQuery
                                    )}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="rounded-xl border border-[#E4D9D1] bg-white px-2 py-2 text-center text-[11px] font-medium text-[#3A282B] transition-colors hover:border-[#6D1522] hover:text-[#6D1522]"
                                >
                                    Google Maps ↗
                                </a>

                            </div>

                        </div>

                    </div>

                    {/* =================================================
              CENTER COLUMN — ZOOMED 3D MAP
          ================================================= */}

                    <div className="relative flex min-w-0 flex-col items-center justify-center py-2 lg:col-span-4">

                        {/* FLOATING CALLOUT */}

                        <div className="relative z-30 mb-[-12px] ml-16 sm:ml-24">

                            <div className="rounded-2xl border border-[#E6DBD3] bg-white px-5 py-2.5 text-center shadow-[0_14px_30px_-10px_rgba(36,20,23,0.16)]">

                                <span className="block font-serif text-sm font-bold leading-tight text-[#5C111E] sm:text-base">
                                    {activeCenter.district}, {activeCenter.state}
                                </span>

                                <span className="mt-0.5 block text-[11px] font-medium text-[#5E4B4F]">
                                    {activeCenter.category}
                                </span>

                            </div>

                        </div>

                        {/* MAP STAGE */}

                        <div
                            className="relative flex h-[390px] w-full max-w-[440px] items-center justify-center sm:h-[450px] sm:max-w-[460px] lg:h-[490px]"
                            style={{ perspective: "1100px" }}
                        >

                            <div
                                className="relative h-full w-full transition-transform duration-500"
                                style={{
                                    transform:
                                        "rotateX(12deg) rotateZ(-2deg) translateZ(10px)",
                                    transformStyle: "preserve-3d",
                                }}
                            >

                                <svg
                                    viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
                                    preserveAspectRatio="xMidYMid meet"
                                    className="absolute inset-0 h-full w-full overflow-visible drop-shadow-[0_24px_26px_rgba(68,10,19,0.20)]"
                                    role="img"
                                    aria-label="Geographical map showing only Bihar, Jharkhand and Odisha"
                                >

                                    <defs>

                                        {/* BIHAR */}

                                        <linearGradient
                                            id="biharMaroonGrad"
                                            x1="0%"
                                            y1="0%"
                                            x2="100%"
                                            y2="100%"
                                        >
                                            <stop offset="0%" stopColor="#B35B6C" />
                                            <stop offset="100%" stopColor="#813044" />
                                        </linearGradient>

                                        {/* JHARKHAND */}

                                        <linearGradient
                                            id="jharkhandMaroonGrad"
                                            x1="0%"
                                            y1="0%"
                                            x2="100%"
                                            y2="100%"
                                        >
                                            <stop offset="0%" stopColor="#811D30" />
                                            <stop offset="100%" stopColor="#490B16" />
                                        </linearGradient>

                                        {/* ODISHA */}

                                        <linearGradient
                                            id="odishaMaroonGrad"
                                            x1="0%"
                                            y1="0%"
                                            x2="100%"
                                            y2="100%"
                                        >
                                            <stop offset="0%" stopColor="#C07887" />
                                            <stop offset="100%" stopColor="#914052" />
                                        </linearGradient>

                                        {/* DEPTH */}

                                        <linearGradient
                                            id="mapDepthGrad"
                                            x1="0%"
                                            y1="0%"
                                            x2="0%"
                                            y2="100%"
                                        >
                                            <stop offset="0%" stopColor="#C5A2A0" />
                                            <stop offset="100%" stopColor="#A17C7D" />
                                        </linearGradient>

                                    </defs>

                                    {/* =================================================
                      3D EXTRUDED DEPTH

                      Only filtered states / districts are used.
                      No neighbouring-state geometry is rendered.
                  ================================================= */}

                                    <g
                                        transform="translate(0 10)"
                                        opacity="0.62"
                                        fill="url(#mapDepthGrad)"
                                        stroke="#B99A98"
                                        strokeWidth="1.2"
                                        strokeLinejoin="round"
                                    >

                                        {mapFeatures.map(({ feature, state }, index) => (
                                            <path
                                                key={`depth-${state}-${index}`}
                                                d={featureToPath(feature, project)}
                                                fillRule="evenodd"
                                            />
                                        ))}

                                    </g>

                                    {/* =================================================
                      FRONT MAP

                      Fixed maroon shades for all three states.
                      District boundaries, when supplied by GeoJSON,
                      remain white and belong only to these states.
                  ================================================= */}

                                    <g
                                        stroke="#FFFFFF"
                                        strokeWidth="2.2"
                                        strokeLinejoin="round"
                                        strokeLinecap="round"
                                    >

                                        {mapFeatures.map(({ feature, state }, index) => (

                                            <path
                                                key={`state-${state}-${index}`}
                                                d={featureToPath(feature, project)}
                                                fill={STATE_GRADIENTS[state]}
                                                fillRule="evenodd"
                                                className="transition-colors duration-300"
                                            />

                                        ))}

                                    </g>

                                    {/* =================================================
                      STATE LABELS
                  ================================================= */}

                                    {ALLOWED_STATES.map((state) => {

                                        const [x, y] = getLabelPosition(
                                            state,
                                            project
                                        );

                                        return (

                                            <text
                                                key={`label-${state}`}
                                                x={x}
                                                y={y}
                                                textAnchor="middle"
                                                dominantBaseline="middle"
                                                fill="#FFFFFF"
                                                fontSize={
                                                    state === "Jharkhand" ? 10 : 10.5
                                                }
                                                fontWeight="700"
                                                letterSpacing="1.8"
                                                opacity="0.94"
                                                className="pointer-events-none select-none"
                                            >
                                                {STATE_LABELS[state].label}
                                            </text>

                                        );
                                    })}

                                    {/* =================================================
                      ACTIVE CENTRE CONNECTOR
                  ================================================= */}

                                    <path
                                        d={`M 305,25 Q 325,115 ${pinX},${pinY}`}
                                        fill="none"
                                        stroke="#5C111E"
                                        strokeWidth="1.6"
                                        strokeDasharray="4 4"
                                        opacity="0.85"
                                        pointerEvents="none"
                                    />

                                </svg>

                                {/* =================================================
                    CENTRE LOCATION MARKERS

                    All seven real geographical locations.
                ================================================= */}

                                {RS_CENTERS.map((center) => {

                                    const position = getMarkerPosition(center);

                                    const isSelected =
                                        center.id === activeCenter.id;

                                    return (

                                        <button
                                            key={center.id}
                                            type="button"
                                            onClick={() => handleCenterChange(center)}
                                            aria-label={`Select ${center.name}`}
                                            title={`${center.name} — ${center.district}`}
                                            style={{
                                                position: "absolute",
                                                ...position,
                                                transform: "translate(-50%, -50%)",
                                                zIndex: isSelected ? 20 : 10,
                                            }}
                                            className="group flex items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#681421]"
                                        >

                                            {/* OUTER TARGET */}

                                            <span
                                                className={`flex items-center justify-center rounded-full border-2 border-white shadow-[0_2px_8px_rgba(0,0,0,0.28)] transition-all duration-200 ${isSelected
                                                        ? "h-7 w-7 scale-110 bg-[#5C111E]"
                                                        : "h-5 w-5 bg-[#9A384B] group-hover:scale-125"
                                                    }`}
                                            >

                                                {/* INNER CIRCLE */}

                                                <span
                                                    className={`rounded-full border border-white/90 ${isSelected
                                                            ? "h-3 w-3"
                                                            : "h-2 w-2"
                                                        }`}
                                                />

                                            </span>

                                        </button>

                                    );
                                })}

                            </div>

                        </div>

                        {/* MAP ERROR / LOADING */}

                        {geoError && (
                            <p className="mt-2 text-center text-xs text-red-700">
                                Unable to load map boundaries. Check the GeoJSON
                                file at public/maps/india-states.geojson.
                            </p>
                        )}

                        {!geoData && !geoError && (
                            <p className="mt-2 text-center text-[10px] text-[#8B7779]">
                                Loading geographical map...
                            </p>
                        )}

                        {geoData && mapFeatures.length === 0 && (
                            <p className="mt-2 text-center text-xs text-red-700">
                                No matching state features found in the GeoJSON.
                                Check its state-name properties.
                            </p>
                        )}

                    </div>

                    {/* =================================================
              RIGHT COLUMN — OUR CENTRES
          ================================================= */}

                    <div className="min-w-0 lg:col-span-4">

                        <div className="flex items-center gap-3">

                            <h3 className="font-serif text-lg font-semibold text-[#241417] sm:text-xl">
                                Our Centres
                            </h3>

                            <span className="h-px flex-1 bg-[#6D1522]/25" />

                        </div>

                        {/* CENTRE LIST */}

                        <div className="mt-4 space-y-2.5">

                            {displayedCenters.map((center) => {

                                const isSelected =
                                    center.id === activeCenter.id;

                                return (

                                    <button
                                        key={center.id}
                                        type="button"
                                        onClick={() => handleCenterChange(center)}
                                        className={`group flex w-full items-center gap-3.5 rounded-2xl border p-2.5 text-left transition-all duration-200 ${isSelected
                                                ? "border-[#6D1522] bg-white shadow-[0_10px_25px_-12px_rgba(109,21,34,0.3)]"
                                                : "border-[#EAE0D8] bg-white/80 hover:border-[#6D1522]/40 hover:bg-white"
                                            }`}
                                    >

                                        {/* CENTRE IMAGE */}

                                        <div className="relative h-14 w-16 shrink-0 overflow-hidden rounded-xl border border-[#E5DAD2] bg-gradient-to-br from-[#F3ECE6] to-[#E2D6CD]">

                                            <img
                                                src="/logos/rsshortlogoBGTRANSPARENT.png"
                                                alt=""
                                                aria-hidden="true"
                                                className="h-full w-full object-contain p-2 opacity-80"
                                            />

                                            <span className="absolute inset-x-0 bottom-0 bg-[#6D1522]/90 py-0.5 text-center font-mono text-[8px] font-semibold uppercase tracking-wider text-white">
                                                {center.district}
                                            </span>

                                        </div>

                                        {/* CENTRE DETAILS */}

                                        <div className="min-w-0 flex-1">

                                            <p className="truncate font-serif text-sm font-semibold text-[#241417] sm:text-[15px]">
                                                {center.shortTitle}
                                            </p>

                                            <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-[#6A5559]">
                                                {center.subtitle}
                                            </p>

                                        </div>

                                        {/* SELECT INDICATOR */}

                                        <span
                                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs transition-colors ${isSelected
                                                    ? "bg-[#F6E4E7] font-bold text-[#6D1522]"
                                                    : "border border-[#E6DCD4] text-[#7A666A] group-hover:border-[#6D1522] group-hover:text-[#6D1522]"
                                                }`}
                                        >
                                            {isSelected ? "→" : "›"}
                                        </span>

                                    </button>

                                );
                            })}

                            {filteredCenters.length === 0 && (
                                <p className="py-6 text-center text-xs text-[#7A666A]">
                                    No centres found for this selection.
                                </p>
                            )}

                        </div>

                        {/* VIEW ALL / DIRECTIONS */}

                        <div className="mt-3.5 flex items-center justify-between gap-2">

                            <button
                                type="button"
                                onClick={() =>
                                    setShowAllCenters((previous) => !previous)
                                }
                                className="text-xs font-semibold text-[#6D1522] underline-offset-4 hover:underline"
                            >
                                {showAllCenters
                                    ? "Show Compact View ↑"
                                    : `View All Centers (${filteredCenters.length}) →`}
                            </button>

                            <a
                                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                                    activeCenter.mapQuery
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-mono text-[11px] text-[#6A5559] hover:text-[#6D1522]"
                            >
                                Directions ↗
                            </a>

                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
}
