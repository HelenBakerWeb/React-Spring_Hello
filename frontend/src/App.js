import { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    fetch("/api/hello")
      .then(res => res.text())
      .then(data => setMessage(data))
      .catch(() => setMessage("Error loading message"));
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "2rem" }}>
      <h1>{message}</h1>
    </div>
  );
}

export default App;
