import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useEffect } from 'react';

// Fix for default Leaflet icon issue in Vite/Webpack
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom Icons for VayGo
const createCustomIcon = (color) => new L.DivIcon({
  html: `<div style="background-color: ${color}; width: 12px; height: 12px; border-radius: 50%; border: 3px solid white; box-shadow: 0 0 10px rgba(0,0,0,0.3);"></div>`,
  className: 'custom-div-icon',
  iconSize: [12, 12],
  iconAnchor: [6, 6]
});

const icons = {
  pickup: createCustomIcon('#FFD700'), // Yellow
  office: createCustomIcon('#051A3E'), // Navy
  vehicle: createCustomIcon('#10B981'), // Green
};

// Component to handle map centering/zooms on prop change
function MapController({ center, zoom }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.setView(center, zoom || 13, { animate: true });
    }
  }, [center, zoom, map]);
  return null;
}

const MapComponent = ({ 
  center = [17.4447, 78.3483], // Default: Hyderabad Financial District
  zoom = 13,
  markers = [],
  polyline = null,
  height = "400px",
  className = ""
}) => {
  return (
    <div style={{ height }} className={`relative w-full rounded-3xl overflow-hidden shadow-inner border border-slate-100 ${className}`}>
      <MapContainer 
        center={center} 
        zoom={zoom} 
        scrollWheelZoom={false}
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          // Light style override if available or just default
        />
        
        <MapController center={center} zoom={zoom} />

        {markers.map((marker, idx) => (
          <Marker 
            key={idx} 
            position={marker.position} 
            icon={marker.type ? icons[marker.type] : icons.pickup}
          >
            {marker.label && (
              <Popup>
                <div className="font-bold text-primary">{marker.label}</div>
                {marker.sublabel && <div className="text-xs text-slate-500 mt-1">{marker.sublabel}</div>}
              </Popup>
            )}
          </Marker>
        ))}

        {polyline && (
          <Polyline 
            positions={polyline} 
            color="#051A3E" 
            weight={4} 
            opacity={0.6} 
            dashArray="10, 10" 
          />
        )}
      </MapContainer>
      
      {/* Branding Overlay */}
      <div className="absolute bottom-4 left-4 z-[1000] bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-2">
        <div className="w-2 h-2 bg-secondary rounded-full animate-pulse"></div>
        <span className="text-[10px] font-extrabold uppercase tracking-widest text-primary">VayGo Live Tracking</span>
      </div>
    </div>
  );
};

export default MapComponent;
