import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { Grievance } from "@/lib/mock-data";

// Fix leaflet default icon issue
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

interface Props {
  grievances: Grievance[];
}

const priorityColor: Record<string, string> = {
  HIGH: "#e74c3c",
  MEDIUM: "#f39c12",
  LOW: "#2ecc71",
};

const GrievanceMap = ({ grievances }: Props) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const map = L.map(mapRef.current).setView([22.5, 78.5], 5);
    mapInstanceRef.current = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap",
    }).addTo(map);

    grievances.forEach(g => {
      const color = priorityColor[g.priority] || "#3498db";
      const circle = L.circleMarker([g.location.lat, g.location.lng], {
        radius: 8,
        fillColor: color,
        color: color,
        weight: 2,
        opacity: 0.8,
        fillOpacity: 0.5,
      }).addTo(map);

      circle.bindPopup(`
        <strong>${g.title}</strong><br/>
        <small>${g.category} • ${g.priority} Priority</small><br/>
        <small>${g.location.address}</small>
      `);
    });

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, [grievances]);

  return <div ref={mapRef} className="w-full h-full" />;
};

export default GrievanceMap;
