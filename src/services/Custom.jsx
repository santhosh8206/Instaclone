
import { useEffect, useState } from "react";

function Custom(url) {
  const [data, setData] = useState(null); // null initially
  const [loading, setLoading] = useState(true); // add loading state
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true); // reset when URL changes

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data) => {
        setData(data);
      })
      .catch((err) => {
        setError(err);
      })
      .finally(() => {
        setLoading(false);
      });

  }, [url]);

  return [data, loading, error]; // return all 3 (important!)
}

export default Custom;
