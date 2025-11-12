import MapComponent from "../Components/MapComponent";
//import { locations } from "../Utils/MockData";
import { useEffect, useState } from "react";
import { fetchKivreiTzadikim } from "../Utils/Api";

const MapScreen = () => {
  const [locations, setLocations] = useState([]);

  useEffect(() => {
    const fetchLocations = async () => {
      const data = await fetchKivreiTzadikim();
      // Map API data to expected format if needed
      const mappedLocations = data.map((item) => ({
        id: item.tombId,
        name: item.tombName,
        desc: item.tombDesc,
        status: item.tombStatus,
        location: item.location,
      }));
      setLocations(mappedLocations);
    };
    fetchLocations();
  }, []);

  return <MapComponent locations={locations} />;
};

export default MapScreen;
