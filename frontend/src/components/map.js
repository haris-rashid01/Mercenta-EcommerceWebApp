import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// --- This is a standard fix for a common bug in React-Leaflet ---
// It ensures the default marker icons load correctly.
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;  

L.Icon.Default.mergeOptions({
    iconUrl: markerIcon,
    iconRetinaUrl: markerIcon2x,
    shadowUrl: markerShadow,
});
// --- End of icon fix ---

// Mock data for your shop locations in Lahore
const shopLocations = [
    { id: 1, name: "Main Branch - Anarkali", position: [31.5204, 74.3587] },
    { id: 2, name: "Gulberg Galleria Store", position: [31.5041, 74.3435] },
    { id: 3, name: "DHA Phase 5 Branch", position: [31.4703, 74.3917] },
    { id: 4, name: "Emporium Mall Kiosk", position: [31.4583, 74.2931] },
];

export default function MyMap() {
  return (
    // Modern container with a title and consistent spacing
    <div className="w-full my-12">
        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-6">
            Find a Store Near You
        </h2>
        {/* Container with shadow and rounded corners for a modern look */}
        <div className="rounded-lg shadow-xl overflow-hidden">
            <MapContainer 
                center={[31.4886, 74.3587]} // Centered to show all markers
                zoom={12} 
                style={{ height: "500px", width: "100%" }}
            >
                {/* Using a modern, clean map theme from CartoDB */}
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                    url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
                />
                
                {/* Looping over your shop locations to create a marker for each */}
                {shopLocations.map(shop => (
                    <Marker key={shop.id} position={shop.position}>
                        <Popup>
                            <span className="font-bold text-base">{shop.name}</span>
                            <br />
                            We're open 10am - 9pm!
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    </div>
  );
}