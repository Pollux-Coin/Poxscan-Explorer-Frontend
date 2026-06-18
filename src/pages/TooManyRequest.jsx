import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const TooManyRequest = () => {
  const [countdown, setCountdown] = useState(5);
  const [isButtonEnabled, setIsButtonEnabled] = useState(false);
  const navigate = useNavigate(); // Initialize useNavigate

  useEffect(() => {
    if (countdown === 0) {
      setIsButtonEnabled(true); // Enable the button when countdown reaches 0
      return;
    }

    const timer = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [countdown]); // Run effect when countdown changes

  return (
    <div className="w-full max-w-2xl min-h-screen flex items-start pt-24 md:pt-52 justify-center mx-auto bg-black text-white text-center px-4">
      <div className="p-8 border border-[#37dd005d] rounded-xl shadow-lg shadow-[#37dd0000]">
        <h1 className="text-4xl font-bold text-[#e4e4e4]">Too Many Requests</h1>
        <p className="text-lg mt-3 text-gray-400">
          Please wait and try again later.
        </p>
        <div className="mt-4 text-[#37DD00] text-xl font-semibold">
          {countdown > 0 ? `Refreshing in ${countdown}s...` : "You can proceed now!"}
        </div>
        <button
          onClick={() => navigate("/")}
          disabled={!isButtonEnabled} // Button is disabled until countdown reaches 0
          className={`mt-4 px-5 py-2 border-[#d3ffc588] border-2 text-white font-semibold rounded-md transition-all ${
            isButtonEnabled ? "hover:bg-[#2abf00]" : "opacity-50 cursor-not-allowed"
          }`}
        >
          Go to Home
        </button>
      </div>
    </div>
  );
};

export default TooManyRequest;
