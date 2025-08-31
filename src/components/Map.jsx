
import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

const ClickHandler = ({ onMapClick }) => {
  const map = useMapEvents({
    click(e) {
      const { lat, lng } = e.latlng;
      onMapClick(lat.toFixed(6), lng.toFixed(6));
    },
  });
  return null;
};

const MapCenter = ({ position }) => {
  const map = useMap();
  useEffect(() => {
    if (position) map.setView(position, 15);
  }, [position, map]);
  return null;
};

const Map = ({ onMapClick, markerPosition }) => {
  return (
    <MapContainer
      center={markerPosition || [51.505, -0.09]}
      zoom={13}
      style={{ height: '300px', width: '100%' }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap contributors"
      />
      {markerPosition && (
        <>
          <Marker position={markerPosition}>
            <Popup>Last saved location</Popup>
          </Marker>
          <MapCenter position={markerPosition} />
        </>
      )}
      {onMapClick && <ClickHandler onMapClick={onMapClick} />}
    </MapContainer>
  );
};

export default Map;

