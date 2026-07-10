"use client";

import React, { useEffect, useRef } from "react";
import { load } from "@2gis/mapgl";

export default function MapGLWidget() {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let map: any;

    const initMap = async () => {
      if (!mapRef.current) return;
      
      try {
        const mapglAPI = await load();
        map = new mapglAPI.Map(mapRef.current, {
          center: [69.3833, 53.2833], // Кокшетау
          zoom: 13,
          key: "faaae485-b2a8-4c37-8fac-e72295e555c8",
          style: "c080bb6a-8134-4993-93a1-5b4d8c36a59b", // Light style
        });

        // Добавим маркеры (GastroBar, AquaClean)
        new mapglAPI.Marker(map, { coordinates: [69.38, 53.28] });
        new mapglAPI.Marker(map, { coordinates: [69.39, 53.29] });
      } catch (e) {
        console.error("MapGL load error:", e);
      }
    };

    initMap();

    return () => {
      if (map) {
        map.destroy();
      }
    };
  }, []);

  return <div ref={mapRef} className="absolute inset-0 w-full h-full rounded-[inherit] overflow-hidden bg-slate-100" />;
}
