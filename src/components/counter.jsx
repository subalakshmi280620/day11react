import React, { useEffect, useState } from "react";

function AutoCounter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount(prev => prev + 1);
    }, 1000);

    return () => clearInterval(timer); // cleanup when component unmounts
  }, []);

  return (
    <div>
      <h2>Auto Counter: {count}</h2>
    </div>
  );
}

export default AutoCounter;
