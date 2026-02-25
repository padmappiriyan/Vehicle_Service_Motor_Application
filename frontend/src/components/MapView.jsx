import { useEffect } from "react";

function MapView({ userLocation, garages }) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  useEffect(() => {
    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}`;
    script.async = true;
    script.onload = () => initMap();
    document.body.appendChild(script);

    function initMap() {
      const map = new window.google.maps.Map(document.getElementById("map"), {
        center: userLocation,
        zoom: 13,
      });

      new window.google.maps.Marker({
        position: userLocation,
        map,
        title: "You are here",
      });

      garages.forEach((garage) => {
        const loc = {
          lat: garage.geometry.location.lat,
          lng: garage.geometry.location.lng,
        };
        new window.google.maps.Marker({
          position: loc,
          map,
          title: garage.name,
        });
      });
    }
  }, [userLocation, garages]);

  return <div id="map" style={{ height: "400px", width: "100%", marginTop: "20px" }}></div>;
}

export default MapView;
