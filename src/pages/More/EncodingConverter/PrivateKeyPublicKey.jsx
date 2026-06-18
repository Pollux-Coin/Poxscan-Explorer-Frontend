import { useState } from "react";
import { toast } from "react-toastify";
import { polluxwebOnlyFullHost } from "../../../utils/Instances";
import { copyToClipboard } from "../../../utils/CopyFunction";
import { ec as EC } from "elliptic";

const ec = new EC("secp256k1");

const PrivateKeyPublicKey = () => {
  const [privateKey, setPrivateKey] = useState("");
  const [evmAddress, setEvmAddress] = useState({
    publicKey : "",
    Base58 : "",
    Evm: "",
    Hex : "",
  });
  const [selectedFormat, setSelectedFormat] = useState("Base58Check");

  const handleConvert = async () => {
    if (!privateKey) {
      toast.error("Please enter a private key to convert!");
      return;
    }
    try {

      console.log( await polluxwebOnlyFullHost)
      const addr = await polluxwebOnlyFullHost.address.fromPrivateKey(privateKey);
      console.log({addr})
      let evmAddr = polluxwebOnlyFullHost.address.toHex(addr)
      const hexAddr = evmAddr;
      evmAddr=evmAddr.slice(2);
      evmAddr='0x'+evmAddr;

      const keyPair = ec.keyFromPrivate(privateKey);
      const publicKey = keyPair.getPublic().encode("hex");
      console.log({publicKey});

      setEvmAddress((prevState) => ({
        ...prevState,
        publicKey: publicKey,
        Base58: addr,
        Evm: evmAddr,
        Hex: hexAddr,
      }));
      toast.success("Converted successfully!");
    } catch (error) {
      toast.error("Failed to convert private key!");
    }
  };

  const handleReset = () => {
    setPrivateKey("");
    setEvmAddress({
      publicKey: "",
      Base58: "",
      Evm: "",
      Hex: "",
    });
    setSelectedFormat("Base58Check");
    toast.info("Fields reset!");
  };

  const handleFormatChange = (format) => {
    setSelectedFormat(format);
  };

  const getSelectedAddress = () => {
    switch (selectedFormat) {
      case "Base58Check":
        return evmAddress?.Base58;
      case "EVM":
        return evmAddress?.Evm;
      case "Hex":
        return evmAddress?.Hex;
      default:
        return "";
    }
  };

  return (
    <div className="bg-[#151515] border border-[#434343] rounded-3xl px-8 py-6 flex flex-col lg:flex-row items-center justify-evenly gap-8 mt-2 mb-8">
      {/* Left Section */}
      <div className="flex-1 relative w-full">
        <p className="text-white/80 mb-2 font-semibold text-lg">Private Key</p>
        <textarea
          value={privateKey}
          onChange={(e) => setPrivateKey(e.target.value)}
          rows={16}
          className="w-full resize-none bg-[#151515] outline-none text-white border border-[#434343] rounded-xl px-6 py-4"
          placeholder="Enter one or more hexadecimal strings with each string on a separate line."
        ></textarea>
        <button
          onClick={() => copyToClipboard(privateKey, "Private Key is copied!")}
          className="absolute bottom-4 right-4 bg-transparent text-white/50 rounded-lg px-4 py-1 font-semibold"
        >
          Copy
        </button>
      </div>

      {/* Buttons Section */}
      <div className="flex flex-col items-center space-y-4">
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
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3"
            />
          </svg>
        </div>
        <button
          onClick={handleReset}
          className="bg-[#D4FFBF] text-black rounded-xl px-12 py-2 font-semibold hover:scale-105 transition-transform duration-300 ease-in-out"
        >
          Reset
        </button>
      </div>

      {/* Right Section */}
      <div className="flex-1 relative w-full">
        <div className="relative">
        <p className="text-white/80 mb-2 font-semibold text-lg">
        Public Key
        </p>
        <textarea
          value={evmAddress?.publicKey}
          rows={6}
          className="w-full resize-none bg-[#151515] outline-none text-white border border-[#434343] rounded-xl px-6 py-4"
          placeholder="Enter one or more POLLUX addresses with each address on a separate line, starting with the letter 'P'"
        ></textarea>
        <button
          onClick={() => copyToClipboard(evmAddress?.publicKey, "Public Key is copied!")}
          className="absolute bottom-4 right-4 bg-transparent text-white/50 rounded-lg px-4 py-1 font-semibold"
        >
          Copy
        </button>
        </div>
        <div className="flex flex-row items-center space-x-4 py-2">
          <button
            onClick={() => handleFormatChange("Base58Check")}
            className={`${
              selectedFormat === "Base58Check" ? "bg-[#36D900]" : "bg-white/80"
            } text-black font-semibold px-4 py-2 rounded-xl`}
          >
            Address (BASE58)
          </button>
          <button
            onClick={() => handleFormatChange("EVM")}
            className={`${
              selectedFormat === "EVM" ? "bg-[#36D900]" : "bg-white/80"
            } text-black font-semibold px-4 py-2 rounded-xl`}
          >
            Address (EVM)
          </button>
          <button
            onClick={() => handleFormatChange("Hex")}
            className={`${
              selectedFormat === "Hex" ? "bg-[#36D900]" : "bg-white/80"
            } text-black font-semibold px-4 py-2 rounded-xl`}
          >
            Address (HEX)
          </button>
        </div>
        <textarea
          value={getSelectedAddress()}
          rows={6}
          className="w-full resize-none bg-[#151515] outline-none text-white border border-[#434343] rounded-xl px-6 py-4 my-1"
          placeholder="Default encoding format of POX addresses."
        ></textarea>
        <button
          onClick={() => copyToClipboard(getSelectedAddress(), `${selectedFormat} address is copied!`)}
          className="absolute bottom-4 right-4 bg-transparent text-white/50 rounded-lg px-4 py-1 font-semibold"
        >
          Copy
        </button>
      </div>
    </div>
  );
};

export default PrivateKeyPublicKey;
