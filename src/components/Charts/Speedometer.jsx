import { useState, useEffect } from "react";

const Speedometer = ({ percent}) => {
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    // Ensure the percentage stays between 0 and 100
    const clampedPercent = Math.min(100, Math.max(0, percent));
    // Calculate rotation (e.g., -90° for 0%, 90° for 100%)
    const calculatedRotation = (clampedPercent / 100) * 180 - 90;
    setRotation(calculatedRotation);
  }, [percent]);

  return (
    <div className="flex flex-col items-center">
      <div className="speedometer-container">
        <div
          className="speedometer-needle"
          style={{ transform: `rotate(${rotation}deg)` }}
        ></div>
      </div>
      <div className="mt-2 text-lg font-semibold">{percent}%</div>
    </div>
  );
};

export default Speedometer;
