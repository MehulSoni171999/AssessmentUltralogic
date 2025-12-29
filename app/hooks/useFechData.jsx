import React, { useEffect, useState } from "react";

const useFechData = (url) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      const res = await fetch(url);
      
      const result = await res.json();
      console.log(result)
      setData(result);
    } catch (error) {
      console.log(error.message);
      setError(error.message || "somthing went wrong");
    }
    finally{
      setLoading(false)
    }
  };

  useEffect(() => {
    fetchData();
  }, [url]);

  return { data, error, loading };
};

export default useFechData;
