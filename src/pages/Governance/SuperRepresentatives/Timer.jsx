import React, { useState, useEffect } from 'react';

// Timer component
const Timer = ({ nextMaintenanceTime }) => {
  const [timeRemaining, setTimeRemaining] = useState(null);

  useEffect(() => {
    if (!nextMaintenanceTime) return;

    // Function to calculate the remaining time
    const calculateTimeRemaining = () => {
      const now = new Date();
      const maintenanceTime = new Date(nextMaintenanceTime);
      const difference = maintenanceTime - now;

      if (difference <= 0) {
        setTimeRemaining(null); // Time's up
        return;
      }

      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / (1000 * 60)) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      setTimeRemaining({ hours, minutes, seconds });
    };

    // Initial calculation
    calculateTimeRemaining();

    // Update the time every second
    const timerId = setInterval(calculateTimeRemaining, 1000);

    return () => clearInterval(timerId); // Cleanup on unmount
  }, [nextMaintenanceTime]);

  if (!timeRemaining) {
    return (
      <p className="text-white font-medium">
        Maintenance Time Reached
      </p>
    );
  }

  const { hours, minutes, seconds } = timeRemaining;

  return (
    <p className="text-white font-medium">
      {`${hours.toString().padStart(2, '0')}:${minutes
        .toString()
        .padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`}
    </p>
  );
};

export default Timer;
