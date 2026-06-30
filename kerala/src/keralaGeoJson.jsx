import indiaGeoJson from './assets/in.json';

// Filter only Kerala from the India GeoJSON
const keralaGeoJson = {
  type: "FeatureCollection",
  features: indiaGeoJson.features.filter(feature => {
    const name = feature.properties.st_nm || feature.properties.NAME_1;
    return name === "Kerala";
  }),
};

export default keralaGeoJson;
