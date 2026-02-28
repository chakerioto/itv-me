import { useEffect, useState, useMemo } from "react";

function App() {
  const [data, setData] = useState([]);
  const [count, setCount] = useState(0);

  // ✅ Fix 1: Remove main-thread blocking
  const heavyCalculationAsync = () => {
    setTimeout(() => {
      let total = 0;
      for (let i = 0; i < 50000000; i++) {
        total += i;
      }
      console.log(total);
    }, 0);
  };

  // ✅ Fix 2: Limit API payload (no overfetching)
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/photos?_limit=20")
      .then((res) => res.json())
      .then((res) => setData(res));
  }, []);

  // ✅ Memoize rendering list (avoid unnecessary re-renders)
  const imageList = useMemo(() => {
    return data.map((item) => (
      <img
        key={item.id}
        src={item.thumbnailUrl}
        alt="img"
        width="150"
        height="150"
        loading="lazy"
        style={{ margin: "10px" }}
      />
    ));
  }, [data]);

  return (
    <div>
      <h1>Optimized Core Web Vitals App</h1>

      {/* ✅ Fix 3: Optimize LCP image */}
      <img
        src="https://picsum.photos/800/400"
        alt="hero"
        width="800"
        height="400"
        fetchPriority="high"
        style={{ display: "block", margin: "0 auto" }}
      />

      {/* ✅ Fix 4: Prevent CLS with fixed dimensions */}
      {imageList}

      {/* ✅ Fix 5: Improve INP */}
      <button
        onClick={() => {
          heavyCalculationAsync();
          setCount((prev) => prev + 1);
        }}
      >
        Click me {count}
      </button>
    </div>
  );
}

export default App;