import { toast } from "react-toastify";
import { copyToClipboard } from "../../../utils/CopyFunction";
import { useState } from "react";
import { polluxwebOnlyFullHost } from "../../../utils/Instances";
import { keccak256 } from "js-sha3";
import bs58check from 'bs58check';
import { Buffer } from 'buffer';

const PublickeyAddress = () => {
  const [publicKey, setPublicKey] = useState("");
  const [conversionAddress, setConversionAddress] = useState({
    BASE58: "",
    EVM: "",
    HEX: "",
  });
  const [activeFormat, setActiveFormat] = useState("BASE58");

  async function publicKeytoAddress(publicKeyHex) {
    try {
      if (publicKeyHex.startsWith("04")) {
        publicKeyHex = publicKeyHex.substring(2);
      }
  
      const hashHex = keccak256(Buffer.from(publicKeyHex, "hex"));
      const hash = Buffer.from(hashHex, "hex");
      const addressBytes = hash.slice(-20);
      const tronAddressBytes = Buffer.concat([
        Buffer.from([0x41]),
        addressBytes,
      ]);
  
      const tronAddress = bs58check.encode(tronAddressBytes);
      console.log({tronAddress});
      let hexAddr=polluxwebOnlyFullHost.address.toHex(tronAddress)
      hexAddr = '37'+hexAddr.slice(2);
      const base58Addr = polluxwebOnlyFullHost.address.fromHex(hexAddr)
      const evmAddr = '0x'+hexAddr.slice(2);
      return {
        poxAddress: base58Addr,
        EVMaddress: evmAddr,
        hexString: hexAddr,
      };
    } catch (error) {
      console.log(error);
      return error;
    }
  }

  // Function to handle conversions
  const handleConvert = async() => {
    if (!publicKey) {
      toast.error("Please enter a valid public key!");
      return;
    }

  //  LOGIC
    try {
      const addr = await publicKeytoAddress(publicKey);
      setConversionAddress({
      BASE58: addr?.poxAddress,
      EVM:addr?.EVMaddress,
      HEX: addr?.hexString,
    });
    toast.success("Public key converted successfully!");
    } catch (error) {
      toast.error("Public key provided is invalid");
    };
  };

  // Function to handle reset
  const handleReset = () => {
    setPublicKey("");
    setConversionAddress({ BASE58: "", EVM: "", HEX: "" });
    toast.info("Fields reset successfully!");
  };

  return (
    <div className="bg-[#151515] border border-[#434343] rounded-3xl px-8 py-6 flex flex-col lg:flex-row items-center justify-evenly gap-8 mt-2 mb-8">
      {/* Left Section */}
      <div className="flex-1 relative w-full">
        <p className="text-white/80 mb-2 font-semibold text-lg pb-4">Public Key</p>
        <textarea
          name="publicKeyInput"
          id="publicKeyInput"
          rows={10}
          value={publicKey}
          onChange={(e) => setPublicKey(e.target.value)}
          className="w-full resize-none bg-[#151515] outline-none text-white border border-[#434343] rounded-xl px-6 py-4"
          placeholder="Enter one or more hexadecimal strings with each string on a separate line."
        />
        <button
          onClick={() => copyToClipboard(publicKey, "Public key copied!", "Failed to copy public key.")}
          className="absolute bottom-4 right-4 bg-transparent text-white/50 rounded-lg px-4 py-1 font-semibold"
        >
          Copy
        </button>
      </div>

      {/* Buttons Section */}
      <div className="flex flex-col items-center space-y-4">
        {/* Convert Button */}
        <div
          onClick={handleConvert}
          className="inline-flex items-center space-x-2 bg-[#CDCFCC] rounded-xl px-6 py-2 font-semibold hover:scale-105 transition-transform duration-300 ease-in-out cursor-pointer"
        >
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

        {/* Reset Button */}
        <button
          onClick={handleReset}
          className="bg-[#D4FFBF] text-black rounded-xl px-12 py-2 font-semibold hover:scale-105 transition-transform duration-300 ease-in-out"
        >
          Reset
        </button>
      </div>

      {/* Right Section */}
      <div className="flex-1 relative w-full">
        <div className="flex flex-row items-center space-x-4 pb-4">
          {["BASE58", "EVM", "HEX"].map((format) => (
            <button
              key={format}
              onClick={() => setActiveFormat(format)}
              className={`${
                activeFormat === format ? "bg-[#36D900]" : "bg-white/80"
              } text-black font-semibold px-4 py-2 rounded-xl`}
            >
              Address ({format})
            </button>
          ))}
        </div>
        <textarea
          name="convertedAddress"
          id="convertedAddress"
          rows={10}
          value={conversionAddress[activeFormat]}
          readOnly
          className="w-full resize-none bg-[#151515] outline-none text-white border border-[#434343] rounded-xl px-6 py-4"
          placeholder="Converted address will appear here."
        />
        <button
          onClick={() =>
            copyToClipboard(
              conversionAddress[activeFormat],
              `${activeFormat} address copied!`,
              `Failed to copy ${activeFormat} address.`
            )
          }
          className="absolute bottom-4 right-4 bg-transparent text-white/50 rounded-lg px-4 py-1 font-semibold"
        >
          Copy
        </button>
      </div>
    </div>
  );
};

export default PublickeyAddress;
