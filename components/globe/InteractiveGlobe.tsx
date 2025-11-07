"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";

// Dynamically import Globe to avoid SSR issues
const Globe = dynamic(() => import("react-globe.gl"), { ssr: false });

interface GlobeLocation {
  lat: number;
  lng: number;
  label: string;
  vendors: number;
  amount: number;
  color: string;
}

interface GlobeLabel {
  lat: number;
  lng: number;
  text: string;
  size: number;
  color: string;
}

const locations: GlobeLocation[] = [
  { lat: 40.7128, lng: -74.006, label: "New York, US", vendors: 89, amount: 45000000, color: "#0ea5e9" },
  { lat: 51.5074, lng: -0.1278, label: "London, UK", vendors: 67, amount: 38000000, color: "#d946ef" },
  { lat: 22.3193, lng: 114.1694, label: "Hong Kong", vendors: 54, amount: 28000000, color: "#22c55e" },
  { lat: 50.1109, lng: 8.6821, label: "Frankfurt, DE", vendors: 43, amount: 24000000, color: "#f59e0b" },
  { lat: 35.6762, lng: 139.6503, label: "Tokyo, JP", vendors: 39, amount: 21000000, color: "#ef4444" },
  { lat: 1.3521, lng: 103.8198, label: "Singapore", vendors: 35, amount: 18000000, color: "#8b5cf6" },
  { lat: 43.6532, lng: -79.3832, label: "Toronto, CA", vendors: 28, amount: 15000000, color: "#06b6d4" },
  { lat: -33.8688, lng: 151.2093, label: "Sydney, AU", vendors: 24, amount: 12000000, color: "#ec4899" },
  { lat: -23.5505, lng: -46.6333, label: "São Paulo, BR", vendors: 21, amount: 10000000, color: "#10b981" },
  { lat: 19.076, lng: 72.8777, label: "Mumbai, IN", vendors: 18, amount: 8000000, color: "#f97316" },
];

// Labels for major regions/countries
const regionLabels: GlobeLabel[] = [
  { lat: 39.0, lng: -95.0, text: "USA", size: 1.5, color: "#ffffff" },
  { lat: 52.0, lng: 10.0, text: "EUROPE", size: 1.2, color: "#ffffff" },
  { lat: 35.0, lng: 105.0, text: "CHINA", size: 1.3, color: "#ffffff" },
  { lat: -25.0, lng: 135.0, text: "AUSTRALIA", size: 1.0, color: "#ffffff" },
  { lat: -10.0, lng: -55.0, text: "BRAZIL", size: 1.0, color: "#ffffff" },
  { lat: 20.0, lng: 78.0, text: "INDIA", size: 1.2, color: "#ffffff" },
  { lat: 56.0, lng: -106.0, text: "CANADA", size: 1.0, color: "#ffffff" },
  { lat: 36.0, lng: 138.0, text: "JAPAN", size: 0.8, color: "#ffffff" },
];

// City labels for vendor locations
const cityLabels: GlobeLabel[] = [
  { lat: 40.7128, lng: -74.006, text: "New York", size: 0.6, color: "#0ea5e9" },
  { lat: 51.5074, lng: -0.1278, text: "London", size: 0.6, color: "#d946ef" },
  { lat: 22.3193, lng: 114.1694, text: "Hong Kong", size: 0.6, color: "#22c55e" },
  { lat: 50.1109, lng: 8.6821, text: "Frankfurt", size: 0.5, color: "#f59e0b" },
  { lat: 35.6762, lng: 139.6503, text: "Tokyo", size: 0.6, color: "#ef4444" },
  { lat: 1.3521, lng: 103.8198, text: "Singapore", size: 0.5, color: "#8b5cf6" },
  { lat: 43.6532, lng: -79.3832, text: "Toronto", size: 0.5, color: "#06b6d4" },
  { lat: -33.8688, lng: 151.2093, text: "Sydney", size: 0.5, color: "#ec4899" },
  { lat: -23.5505, lng: -46.6333, text: "São Paulo", size: 0.5, color: "#10b981" },
  { lat: 19.076, lng: 72.8777, text: "Mumbai", size: 0.5, color: "#f97316" },
];

export default function InteractiveGlobe() {
  const globeEl = useRef<any>();

  useEffect(() => {
    if (globeEl.current) {
      // Auto-rotate the globe
      globeEl.current.controls().autoRotate = true;
      globeEl.current.controls().autoRotateSpeed = 0.5;
    }
  }, []);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="relative w-full bg-slate-950 rounded-lg overflow-hidden flex items-center justify-center" style={{ height: "600px" }}>
      <Globe
        ref={globeEl}
        globeImageUrl="//unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
        bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
        backgroundImageUrl="//unpkg.com/three-globe/example/img/night-sky.png"
        
        // Points for vendor locations
        pointsData={locations}
        pointLat="lat"
        pointLng="lng"
        pointColor="color"
        pointAltitude={0.01}
        pointRadius={0.8}
        pointLabel={(d: any) => `
          <div style="background: rgba(0,0,0,0.9); padding: 12px; border-radius: 8px; color: white; font-family: sans-serif;">
            <div style="font-weight: bold; font-size: 14px; margin-bottom: 4px;">${d.label}</div>
            <div style="font-size: 12px; color: #94a3b8;">Vendors: ${d.vendors}</div>
            <div style="font-size: 12px; color: #94a3b8;">Amount: ${formatCurrency(d.amount)}</div>
          </div>
        `}
        
        // Rings animation for emphasis
        ringsData={locations}
        ringLat="lat"
        ringLng="lng"
        ringColor={() => "rgba(255, 255, 255, 0.5)"}
        ringMaxRadius={3}
        ringPropagationSpeed={2}
        ringRepeatPeriod={1500}
        
        // Arcs connecting locations (optional - showing connections)
        arcsData={[
          { startLat: 40.7128, startLng: -74.006, endLat: 51.5074, endLng: -0.1278 },
          { startLat: 51.5074, startLng: -0.1278, endLat: 22.3193, endLng: 114.1694 },
          { startLat: 22.3193, startLng: 114.1694, endLat: 35.6762, endLng: 139.6503 },
          { startLat: 35.6762, startLng: 139.6503, endLat: 1.3521, endLng: 103.8198 },
          { startLat: 1.3521, startLng: 103.8198, endLat: -33.8688, endLng: 151.2093 },
        ]}
        arcColor={() => "rgba(100, 181, 246, 0.4)"}
        arcDashLength={0.4}
        arcDashGap={0.2}
        arcDashAnimateTime={3000}
        arcStroke={0.5}
        
        // Labels for countries/regions and cities
        labelsData={[...regionLabels, ...cityLabels]}
        labelLat="lat"
        labelLng="lng"
        labelText="text"
        labelSize="size"
        labelColor="color"
        labelDotRadius={0.4}
        labelAltitude={0.01}
        labelResolution={2}
        
        // Globe appearance
        atmosphereColor="lightskyblue"
        atmosphereAltitude={0.15}
      />
    </div>
  );
}
