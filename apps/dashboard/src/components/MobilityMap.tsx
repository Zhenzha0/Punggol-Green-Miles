/* eslint-disable @next/next/no-img-element */
"use client";

import { useMemo } from "react";
import Map, { Layer, Source, type LayerProps } from "react-map-gl";
import type { ComponentType } from "react";
import "mapbox-gl/dist/mapbox-gl.css";

import type { RouteUsage } from "../data/mockAnalytics";

type Props = {
  mapboxToken?: string;
  routes: RouteUsage[];
};

const PUNGGOL_CENTER = {
  longitude: 103.9065,
  latitude: 1.4103,
  zoom: 13.4,
};

const boundaryLayer: LayerProps = {
  id: "punggol-boundary",
  type: "line",
  paint: {
    "line-color": "#1C5F3A",
    "line-width": 2,
  },
};

const boundaryFeature = {
  type: "FeatureCollection" as const,
  features: [
    {
      type: "Feature" as const,
      properties: {},
      geometry: {
        type: "Polygon" as const,
        coordinates: [
          [
            [103.889, 1.395],
            [103.924, 1.395],
            [103.924, 1.428],
            [103.889, 1.428],
            [103.889, 1.395],
          ],
        ],
      },
    },
  ],
};

const buildRouteGeoJson = (routes: Props["routes"]) => ({
  type: "FeatureCollection" as const,
  features: routes
    .filter((route) => route.coordinates.length > 1)
    .map((route) => ({
      type: "Feature" as const,
      id: route.id,
      properties: {
        intensity: route.intensity,
      },
      geometry: {
        type: "LineString" as const,
        coordinates: route.coordinates,
      },
    })),
});

const routeLayer = (min: number, max: number): LayerProps => ({
  id: "route-usage",
  type: "line",
  paint: {
    "line-color": [
      "interpolate",
      ["linear"],
      ["get", "intensity"],
      min,
      "#CDE9D7",
      (min + max) / 2,
      "#4F9F5F",
      max,
      "#1C5F3A",
    ],
    "line-width": ["interpolate", ["linear"], ["zoom"], 12, 3, 15, 8],
    "line-opacity": 0.9,
  },
});

export const MobilityMap = ({ mapboxToken, routes }: Props) => {
  const token = useMemo(() => mapboxToken ?? process.env.NEXT_PUBLIC_MAPBOX_TOKEN, [mapboxToken]);
  const Mapbox = Map as unknown as ComponentType<any>;
  const routeCollection = useMemo(() => buildRouteGeoJson(routes), [routes]);
  const intensityValues = routes.map((route) => route.intensity);
  const baseMin = intensityValues.length ? Math.min(...intensityValues) : 0.1;
  const baseMax = intensityValues.length ? Math.max(...intensityValues) : 1;
  const minIntensity = Math.max(baseMin, 0.05);
  const maxIntensity = Math.max(baseMax, minIntensity + 0.05);

  if (!token) {
    return (
      <div className="flex h-[28rem] w-full items-center justify-center rounded-2xl border border-emerald-900/10 bg-white/60 p-6 text-center text-emerald-900/70 shadow-emerald-900/5">
        Provide a Mapbox access token to render the mobility heatmap.
      </div>
    );
  }

  return (
    <div className="h-[28rem] w-full overflow-hidden rounded-3xl border border-emerald-900/10 shadow-lg shadow-emerald-950/10">
      <Mapbox
        mapboxAccessToken={token}
        initialViewState={PUNGGOL_CENTER}
        mapStyle="mapbox://styles/mapbox/light-v11"
        reuseMaps
      >
        {routeCollection.features.length > 0 && (
          <Source id="punggol-routes" type="geojson" data={routeCollection}>
            <Layer {...routeLayer(minIntensity, maxIntensity)} />
          </Source>
        )}
        <Source id="punggol-boundary" type="geojson" data={boundaryFeature}>
          <Layer {...boundaryLayer} />
        </Source>
      </Mapbox>
    </div>
  );
};
