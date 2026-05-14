// Haversine distance in km
export function distanceKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// Simple geo‑aware match score
export function geoMatchScore(baseMatch, distanceKmValue) {
  const distancePenalty = Math.min(30, distanceKmValue * 2); // 2 pts per km, capped
  const finalScore = Math.max(0, baseMatch - distancePenalty);
  return Math.floor(finalScore);
}