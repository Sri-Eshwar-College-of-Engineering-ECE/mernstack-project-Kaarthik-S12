import React, { useEffect } from "react";
import { MapContainer, TileLayer, GeoJSON, useMap, CircleMarker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet.heat";
import indiaGeoJson from './assets/in.json'; // Full India GeoJSON

// Extract only Kerala
const keralaGeoJson = {
  type: "FeatureCollection",
  features: indiaGeoJson.features.filter(f => f.properties.name === "Kerala"),
};

// Heatmap layer component
const Heatmap = ({ points }) => {
  const map = useMap();

  useEffect(() => {
    if (!points || points.length === 0) return;

    const heatLayer = L.heatLayer(points, {
      radius: 30,
      blur: 25,
      maxZoom: 17,
      gradient: { 0.1: 'blue', 0.4: 'lime', 0.7: 'orange', 1.0: 'red' }
    }).addTo(map);

    return () => map.removeLayer(heatLayer);
  }, [map, points]);

  return null;
};

// Component to fit map to Kerala
const FitKeralaBounds = ({ geoJson }) => {
  const map = useMap();

  useEffect(() => {
    if (!geoJson?.features?.length) return;

    const layer = L.geoJSON(geoJson);
    const bounds = layer.getBounds();

    if (bounds.isValid()) map.fitBounds(bounds, { padding: [20, 20] });
    else map.setView([10.8505, 76.2711], 7);
  }, [map, geoJson]);

  return null;
};

const KeralaMap = ({ people }) => {
  const points = people.map(p => [p.lat, p.lng, 1]); // each person counts as 1

  // Count people per district
  const [districtCounts, setDistrictCounts] = React.useState({});

  useEffect(() => {
    const counts = {};

    if (!keralaGeoJson.features.length) return;

    const keralaLayer = L.geoJSON(keralaGeoJson);

    people.forEach(p => {
      keralaLayer.eachLayer(layer => {
        if (layer.feature.geometry) {
          const polygon = L.polygon(layer.feature.geometry.coordinates);
          if (polygon.getBounds().contains([p.lat, p.lng])) {
            const district = layer.feature.properties.name || "Unknown";
            counts[district] = (counts[district] || 0) + 1;
          }
        }
      });
    });

    setDistrictCounts(counts);
  }, [people]);

  // Only Kerala is highlighted, rest is slightly greyed out
  const stateStyle = feature => {
    if (feature.properties.name === "Kerala") {
      return { color: "#000000ff", weight: 2, fillColor: "#ffffffff", fillOpacity: 0.2 };
    } else {
      return { color: "#fdf507ff", weight: 1, fillColor: "#000000ff", fillOpacity: 0.1 };
    }
  };

  // District style based on population
  const districtStyle = feature => {
    const count = districtCounts[feature.properties.name] || 0;
    let fillColor = "#f5f5f5"; // default
    if (count >= 3) fillColor = "red";
    else if (count === 2) fillColor = "orange";
    else if (count === 1) fillColor = "yellow";

    return {
      fillColor,
      color: "#444",
      weight: 2,
      fillOpacity: 0.6,
    };
  };

  // Show district name + population on hover
  const onEachDistrict = (feature, layer) => {
    const count = districtCounts[feature.properties.name] || 0;
    layer.bindTooltip(`${feature.properties.name} - Population: ${count}`, { sticky: true });
  };

  // Function to find district by lat/lng
  const getDistrictByLatLng = (lat, lng) => {
    let districtName = "Unknown";

    L.geoJSON(keralaGeoJson).eachLayer(layer => {
      if (layer.feature.geometry) {
        const polygon = L.polygon(layer.feature.geometry.coordinates);
        if (polygon.getBounds().contains([lat, lng])) {
          districtName = layer.feature.properties.name;
        }
      }
    });

    return districtName;
  };

  // Get count of people at exact lat/lng
  const getCountByLatLng = (lat, lng) => {
    return people.filter(p => p.lat === lat && p.lng === lng).length;
  };

  return (
    <MapContainer style={{ height: "100vh", width: "100%" }} zoom={7} center={[10.8505, 76.2711]} scrollWheelZoom={true}>
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; OpenStreetMap contributors'
      />

      {/* Automatically fit map to Kerala */}
      <FitKeralaBounds geoJson={keralaGeoJson} />

      {/* India GeoJSON with Kerala highlighted */}
      <GeoJSON data={indiaGeoJson} style={stateStyle} />

      {/* District zones inside Kerala */}
      <GeoJSON data={keralaGeoJson} style={districtStyle} onEachFeature={onEachDistrict} />

      {/* Heatmap of people */}
      <Heatmap points={points} />

      {/* Circle markers for individual people */}
      {people.map((p, idx) => {
        const count = getCountByLatLng(p.lat, p.lng);
        let markerColor = "blue";
        if (count === 2) markerColor = "orange";
        else if (count >= 3) markerColor = "red";

        return (
          <CircleMarker
            key={idx}
            center={[p.lat, p.lng]}
            radius={6 + count} // radius grows with count
            color={markerColor}
            fillColor={markerColor}
            fillOpacity={0.7}
          >
            <Popup>
              <div style={{ maxWidth: "250px" }}>
                <h3 style={{ margin: "5px 0" }}>{p.name}</h3>
                <p><b>Health ID:</b> {p.healthId}</p>
                <p><b>Age:</b> {p.age}, {p.gender}</p>
                <p><b>Address:</b> {p.localAddress}, {p.district}</p>
                <p><b>Last Checkup:</b> {p.lastCheckupDate}</p>

                <h4>Vaccination</h4>
                <ul>
                  {p.vaccinationStatus &&
                    Object.entries(p.vaccinationStatus).map(([vaccine, status], i) => (
                      <li key={i}>{vaccine}: {status}</li>
                    ))}
                </ul>

                <h4>Symptoms</h4>
                <ul>
                  {p.symptoms && p.symptoms.map((s, i) => (
                    <li key={i}>
                      {s.date} - {s.symptom} ({s.severity}) [{s.notes}]
                    </li>
                  ))}
                </ul>

                <p><b>Doctor Notes:</b> {p.doctorNotes}</p>
              </div>
            </Popup>
          </CircleMarker>
        );
      })}
    </MapContainer>
  );
};

export default KeralaMap;
