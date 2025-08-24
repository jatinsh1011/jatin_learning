import axios from "axios";
import { useState } from "react";

function GetUser() {
  const [data, setData] = useState({
    names: "",
    ages: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await axios.get("http://localhost:8080/");
      console.log("Response data:", response.data);  // Log the response data

      if (response.data && response.data.length > 0) {
        const names = response.data.map(user => user.name).join(", ");
        const ages = response.data.map(user => user.age).join(", ");
        setData({ names, ages });
      } else {
        setError("No user data found.");
      }
    } catch (error) {
      setError("Failed to fetch data.");
      console.error("Fetch error:", error);  // Log the error
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>User Info</h1>
      <button onClick={fetchData}>Fetch User Data</button>
      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p style={{ color: "red" }}>{error}</p>
      ) : (
        <>
          <p>Names: {data.names}</p>
          <p>Ages: {data.ages}</p>
        </>
      )}
    </div>
  );
}

export default GetUser;
