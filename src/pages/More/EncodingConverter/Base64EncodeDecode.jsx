import { useState } from "react";
import { toast } from "react-toastify";
import { copyToClipboard } from "../../../utils/CopyFunction";
import { polluxwebOnlyFullHost } from "../../../utils/Instances";

const Base64EncodeDecode = () => {
const [hexAddress, setHexAddress] = useState("");
const [base64Address, setBase64Address] = useState("");

const handleConversionFromHexAddresstoBase64Address = async()=>{
  if (!hexAddress.trim()) {
    toast.error("Please enter a valid Hex Address!");
    return;
  }

  // LOGIC
  try {
    let hexString = await polluxwebOnlyFullHost.address.HextoBase64(hexAddress);
      setBase64Address(hexString);
      toast.success("Converted to Base64 Address!");
  } catch (error) {
    console.log("error", error);
    toast.error("HEX address provided is invalid!");
  }
}

const handleConversionFromBase64AddressToHexAddress = async()=>{
  if (!base64Address.trim()) {
    toast.error("Please enter a valid Base64 Address!");
    return;
  }

  // LOGIC
  try {
    const data = await polluxwebOnlyFullHost.address.Base64toHex(base64Address);
    setHexAddress(data);
    toast.success("Converted to Hex Address!");
  } catch (error) {
    console.log(error);
    toast.error("Base64 address provided is invalid!");
}
  }
 
// Reset all inputs
const handleReset = () => {
  setBase64Address("");
  setHexAddress("");
  toast.info("Inputs reset!");
};

  return (
    <div className="bg-[#151515] border border-[#434343] rounded-3xl px-8 py-6 flex flex-col lg:flex-row items-center justify-evenly gap-8 mt-2 mb-8">
      {/* Left Section */}
      <div className="flex-1 relative w-full">
        <p className="text-white/80 mb-2 font-semibold text-lg">Hex String</p>
        <textarea
          name="polluxevmaddress"
          id="polluxevmaddress1"
          rows={10}
          className="w-full resize-none bg-[#151515] outline-none text-white border border-[#434343] rounded-xl px-6 py-4"
          placeholder="Enter one or more hexadecimal strings with each string on a separate line."
          value={hexAddress}
          onChange={(e) => setHexAddress(e.target.value)}
        />
        <button
           onClick={() => copyToClipboard(hexAddress, "Hex Address Copied!")}
          className="absolute bottom-4 right-4 bg-transparent text-white/50 rounded-lg px-4 py-1 font-semibold"
        >
          Copy
        </button>
      </div>

      {/* Buttons Section */}
      <div className="flex flex-col items-center space-y-4">
        {/* Convert Button - Forward */}
        <div
          onClick={handleConversionFromHexAddresstoBase64Address}
         className="inline-flex items-center space-x-2 bg-[#CDCFCC] rounded-xl px-6 py-2 font-semibold hover:scale-105 transition-transform duration-300 ease-in-out">
          <button className="text-black">Encode</button>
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
         onClick={handleConversionFromBase64AddressToHexAddress}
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
          <button className="text-black">Decode</button>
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
        <p className="text-white/80 mb-2 font-semibold text-lg">Base64</p>
        <textarea
          name="polluxevmaddress"
          id="polluxevmaddress2"
          rows={10}
          className="w-full resize-none bg-[#151515] outline-none text-white border border-[#434343] rounded-xl px-6 py-4"
          placeholder="Enter one or more Base64 strings with each string on a separate line."
          value={base64Address}
          onChange={(e) => setBase64Address(e.target.value)}
        />
        <button
         onClick={() => copyToClipboard(base64Address, "Base64 Address copied!")}
          className="absolute bottom-4 right-4 bg-transparent text-white/50 rounded-lg px-4 py-1 font-semibold"
        >
          Copy
        </button>
      </div>
    </div>
  );
};

export default Base64EncodeDecode;
