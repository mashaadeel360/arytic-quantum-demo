import { GoogleMap, Marker, useJsApiLoader } from '@react-google-maps/api';
import { COMPANY_LOCATIONS } from '../utils/companyLocations.js';
import { distanceKm, geoMatchScore } from '../utils/geoMatch.js';

const containerStyle = {
  width: '100%',
  height: '320px',
  borderRadius: '0.75rem',
};

export default function CompanyMap({ candidate, baseMatchScore = 80 }) {
  const { lat, lng } = candidate.location || {};
  const hasLocation = typeof lat === 'number' && typeof lng === 'number';

  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
  });

  if (!hasLocation) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3 text-xs text-slate-400">
        Add your location to see nearby companies and geo‑aware match scores.
      </div>
    );
  }

  const center = { lat, lng };

  const companiesWithGeo = COMPANY_LOCATIONS.map((c) => {
    const d = distanceKm(lat, lng, c.lat, c.lng);
    const score = geoMatchScore(baseMatchScore, d);
    return { ...c, distanceKm: d, geoScore: score };
  });

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs">
        <p className="font-semibold text-slate-200">Nearby companies</p>
        <p className="text-slate-400">Location‑aware match preview</p>
      </div>

      {isLoaded && (
        <GoogleMap
          mapContainerStyle={containerStyle}
          center={center}
          zoom={11}
          options={{
            disableDefaultUI: true,
            styles: [],
          }}
        >
          {/* Candidate marker */}
          <Marker
            position={center}
            label={{ text: 'You', color: '#ffffff', fontSize: '10px' }}
          />

          {/* Company markers */}
          {companiesWithGeo.map((c) => (
            <Marker
              key={c.id}
              position={{ lat: c.lat, lng: c.lng }}
              label={{
                text: `${c.geoScore}%`,
                color: '#ffffff',
                fontSize: '10px',
              }}
            />
          ))}
        </GoogleMap>
      )}

      <div className="text-[11px] text-slate-300 space-y-1">
        {companiesWithGeo
          .sort((a, b) => b.geoScore - a.geoScore)
          .slice(0, 3)
          .map((c) => (
            <div
              key={c.id}
              className="flex items-center justify-between rounded-md bg-slate-900/80 border border-slate-800 px-2 py-1"
            >
              <div>
                <p className="font-semibold">{c.name}</p>
                <p className="text-slate-400">
                  {c.distanceKm.toFixed(1)} km • {c.culture} • {c.workEnv}
                </p>
              </div>
              <p className="text-indigo-400 font-semibold">{c.geoScore}%</p>
            </div>
          ))}
      </div>
    </div>
  );
}