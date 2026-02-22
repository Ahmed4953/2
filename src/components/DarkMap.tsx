import { useMemo } from "react";
import {
  useJsApiLoader,
  GoogleMap,
  Marker,
} from "@react-google-maps/api";

const MAP_CENTER = { lat: 52.51106, lng: 13.379007 };

/* Brighter dark theme for better visibility */
const DARK_MAP_STYLES: google.maps.MapTypeStyle[] = [
  { elementType: "geometry", stylers: [{ color: "#1e1e1e" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#d0d0d0" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#1e1e1e" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#3d3d3d" }] },
  { featureType: "road", elementType: "geometry.stroke", stylers: [{ color: "#2a2a2a" }] },
  { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#4a4a4a" }] },
  { featureType: "road.highway", elementType: "geometry.stroke", stylers: [{ color: "#353535" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#1a2535" }] },
  { featureType: "water", elementType: "labels.text.fill", stylers: [{ color: "#5a5a5a" }] },
  { featureType: "poi", elementType: "labels.text.fill", stylers: [{ color: "#e8e8e8" }] },
  { featureType: "poi.park", elementType: "geometry", stylers: [{ color: "#2a352a" }] },
  { featureType: "poi.park", elementType: "labels.text.fill", stylers: [{ color: "#7a8a7a" }] },
  { featureType: "transit", elementType: "geometry", stylers: [{ color: "#3d3d3d" }] },
  { featureType: "administrative", elementType: "labels.text.fill", stylers: [{ color: "#b0b0b0" }] },
  { featureType: "administrative.locality", elementType: "labels.text.fill", stylers: [{ color: "#f0f0f0" }] },
];

type DarkMapProps = {
  fallback: React.ReactNode;
};

export function DarkMap({ fallback }: DarkMapProps) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: apiKey || "",
  });

  const mapOptions = useMemo<google.maps.MapOptions>(
    () => ({
      center: MAP_CENTER,
      zoom: 17,
      disableDefaultUI: false,
      zoomControl: true,
      mapTypeControl: true,
      scaleControl: false,
      streetViewControl: true,
      rotateControl: false,
      fullscreenControl: true,
      styles: DARK_MAP_STYLES,
      backgroundColor: "#1e1e1e",
    }),
    []
  );

  if (!apiKey || loadError || !isLoaded) {
    return <>{fallback}</>;
  }

  return (
    <GoogleMap
      mapContainerStyle={{ width: "100%", height: "100%" }}
      options={mapOptions}
      center={MAP_CENTER}
      zoom={17}
    >
      <Marker position={MAP_CENTER} title="F1RST-WASH - Mall of Berlin" />
    </GoogleMap>
  );
}
