import { GoogleMap, Marker, useLoadScript } from "@react-google-maps/api";

export default function GoogleMapComponent() {
  const { isLoaded } = useLoadScript({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
  });

  if (!isLoaded) return <div>Loading map…</div>;

  return (
    <GoogleMap
      zoom={11}
      center={{ lat: 30.2672, lng: -97.7431 }}
      mapContainerStyle={{
        width: "100%",
        height: "350px",
        borderRadius: "14px",
      }}
    >
      <Marker position={{ lat: 30.2672, lng: -97.7431 }} />
    </GoogleMap>
  );
}
