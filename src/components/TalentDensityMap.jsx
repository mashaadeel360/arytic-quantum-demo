import { GoogleMap, Marker, useJsApiLoader } from '@react-google-maps/api';
import { distanceKm } from '../utils/geoMatch.js';

const containerStyle = {
  width: '100%',
  height: '360px',
  borderRadius: '0.75rem',
};

export default function TalentDensityMap({ candidates }) {
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script-talent',
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
  });

  const validCandidates = candidates.filter(
    (c) => c.location && typeof c.location.lat === 'number' && typeof c.location.lng === 'number',
  );

  if (!validCandidates.length) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3 text-xs text-slate-400">
        No candidate locations available yet.
      </div>
    );
  }

  const center = validCandidates[0].location;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs">
        <p className="font-semibold text-slate-200">Talent density map</p>
        <p className="text-slate-400">Where your strongest candidates are located</p>
      </div>

      {isLoaded && (
        <GoogleMap
          mapContainerStyle={containerStyle}
          center={center}
          zoom={10}
          options={{
            disableDefaultUI: true,
          }}
        >
          {validCandidates.map((c) => (
            <Marker
              key={c.id}
              position={c.location}
              label={{
                text: c.name.split(' ')[0],
                color: '#ffffff',
                fontSize: '9px',
              }}
            />
          ))}
        </GoogleMap>
      )}
    </div>
  );
}