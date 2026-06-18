import { useState } from "react";
import { toast } from "react-toastify";
import { copyToClipboard } from "../../../utils/CopyFunction";
import { polluxwebOnlyFullHost } from "../../../utils/Instances";

const PolluxEvmAddress = () => {
  const [poxAddress, setPoxAddress] = useState("");
  const [evmAddress, setEvmAddress] = useState("");

  const handleConversionFromPoxAddresstoEVMAddress = async()=>{
    if (!poxAddress.trim()) {
      toast.error("Please enter a valid Pox Address!");
      return;
    }

    // LOGIC
    try {
      if (!poxAddress.toLowerCase().startsWith("p")) {
        toast.error("Only POX address is allowed");
        throw new Error("Only POX address is allowed");
      }
      let hexString = await polluxwebOnlyFullHost.address.toHex(poxAddress);
      let evmCompatibleAddress = hexString;
      if (!evmCompatibleAddress.startsWith("0x")) {
        evmCompatibleAddress = "0x" + evmCompatibleAddress.slice(-40);
        setEvmAddress(evmCompatibleAddress);
        toast.success("Converted to EVM Address!");
      }
    } catch (error) {
      console.log("error", error);
      toast.error("POX address provided is invalid!");
    }
  }

  const handleConversionFromEVMAddressToPoxAddress = async()=>{
    if (!evmAddress.trim()) {
      toast.error("Please enter a valid EVM Address!");
      return;
    }

    // LOGIC
    try {
      if (evmAddress.length != 42) {
        toast.error("Invalid length");
        throw new Error("Invalid length");
      };
      let poxaddr = "37" + evmAddress.slice(2);
      const data = await polluxwebOnlyFullHost.address.fromHex(poxaddr);
      setPoxAddress(data);
      toast.success("Converted to POX Address!");
    } catch (error) {
      console.log(error);
      toast.error("EVM address provided is invalid!");
    }
  }

  // Reset all inputs
  const handleReset = () => {
    setPoxAddress("");
    setEvmAddress("");
    toast.info("Inputs reset!");
  };

  return (
    <div className="bg-[#151515] border border-[#434343] rounded-3xl px-8 py-6 flex flex-col lg:flex-row items-center justify-evenly gap-8 mt-2 mb-8">
      {/* Left Section */}
      <div className="flex-1 relative w-full">
        <p className="text-white/80 mb-2 font-semibold text-lg">Pox Address</p>
        <textarea
          name="polluxevmaddress"
          id="polluxevmaddress1"
          rows={10}
          className="w-full resize-none bg-[#151515] outline-none text-white border border-[#434343] rounded-xl px-6 py-4"
          placeholder="Enter one or more POLLUX addresses with each address on a separate line, starting with the letter 'P'"
          value={poxAddress}
          onChange={(e) => setPoxAddress(e.target.value)}
        />
        <button
          onClick={() => copyToClipboard(poxAddress, "Pox Address Copied!")}
          className="absolute bottom-4 right-4 bg-transparent text-white/50 rounded-lg px-4 py-1 font-semibold"
        >
          Copy
        </button>
      </div>

      {/* Buttons Section */}
      <div className="flex flex-col items-center space-y-4">
        {/* Convert Button - Forward */}
        <div 
        onClick={handleConversionFromPoxAddresstoEVMAddress}
        className="inline-flex items-center space-x-2 bg-[#CDCFCC] rounded-xl px-6 py-2 font-semibold hover:scale-105 transition-transform duration-300 ease-in-out">
          <button className="text-black">Convert</button>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="black"
            className="w-6 h-6"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3" />
          </svg>
        </div>

        {/* Convert Button - Backward */}
        <div 
         onClick={handleConversionFromEVMAddressToPoxAddress}
        className="inline-flex items-center space-x-2 bg-[#CDCFCC] rounded-xl px-6 py-2 font-semibold hover:scale-105 transition-transform duration-300 ease-in-out">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="black"
            className="w-6 h-6"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 15.75 3 12m0 0 3.75-3.75M3 12h18" />
          </svg>
          <button className="text-black">Convert</button>
        </div>

        {/* Reset Button */}
        <button
          onClick={handleReset}
         className="bg-[#D4FFBF] text-black rounded-xl px-12 py-2 font-semibold hover:scale-105 transition-transform duration-300 ease-in-out">
          Reset
        </button>
      </div>

      {/* Right Section */}
      <div className="flex-1 relative w-full">
        <p className="text-white/80 mb-2 font-semibold text-lg">Ethereum Virtual Machine (EVM) Address</p>
        <textarea
          name="polluxevmaddress"
          id="polluxevmaddress2"
          rows={10}
          className="w-full resize-none bg-[#151515] outline-none text-white border border-[#434343] rounded-xl px-6 py-4"
          placeholder="Enter one or more POLLUX addresses with each address on a separate line, starting with the letter 'P'"
          value={evmAddress}
          onChange={(e) => setEvmAddress(e.target.value)}
        />
        <button
          onClick={() => copyToClipboard(evmAddress, "EVM Address copied!")}
          className="absolute bottom-4 right-4 bg-transparent text-white/50 rounded-lg px-4 py-1 font-semibold"
        >
          Copy
        </button>
      </div>
    </div>
  );
};

export default PolluxEvmAddress;
