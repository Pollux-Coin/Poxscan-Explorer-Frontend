import { useState } from "react";
import Search from "../../components/Search";
import ContractsDeploymentImg from "../../assets/ContractsDeployment.svg";
import { toast } from "react-toastify";
import axios from "axios";
import { broadcastDataApi } from "../../apis/apiFunctions";
import Loader from "../../components/Loader";

const ContractsDeployment = () => {
  const [uploadedFile, setUploadedFile] = useState(null);
  const [fileContent, setFileContent] = useState("");
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [isCompiled, setIsCompiled] = useState(false);
  const [compilerVersion, setCompilerVersion] = useState("0.8.23");
  const [optimization, setOptimization] = useState("Yes");
  const [runs, setRuns] = useState("0");
  const [compiledContracts, setCompiledContracts] = useState([]);
  const [selectedContract, setSelectedContract] = useState("");
  const [value, setValue] = useState("");
  const [feeLimit, setFeeLimit] = useState("");
  const [showDeployModal, setShowDeployModal] = useState(false);
  const [isCompiledLoading, setIsCompiledLoading] = useState(false);
  const [isDeployLoading, setIsDeployLoading] = useState(false);
const MAINNET_POXSCAN_BASE_URL = import.meta.env.VITE_API_NODEURL || "";

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file && file.name.endsWith(".sol")) {
      setUploadedFile(file);
      setError("");

      const reader = new FileReader();
      reader.onload = (e) => {
        setFileContent(e.target.result);
      };
      reader.readAsText(file);
    } else {
      setUploadedFile(null);
      setFileContent("");
      setError("Only .sol files are allowed.");
    }
  };

  const handleCompile = async () => {
    if(isCompiledLoading){
      toast.warning("Contract is compiling. Please wait...");
      return;
    }
    try {
      setIsCompiledLoading(true);
      // Validation to ensure no fields are missing
      if (!compilerVersion || !optimization || !runs || !fileContent) {
        toast.error("Please fill all fields and upload a contract file before compiling.");
        return;
      }

      const formData = new FormData();
      formData.append("files", uploadedFile);
      const res = await axios.post(
        `${import.meta.env.VITE_API_POX_API_BASE_URL_TWO}/dev/compile`,
        formData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data; boundary=<calculated when request is sent>",
          },
        }
      );

      console.log("compileDataFromApi", res);
      if (res?.data?.status_code !== "1") {
        toast.error("Failed to compile contract. Please try again.");
        return;
      }

      // Set the compiled contracts and show the deploy modal
      setCompiledContracts(res?.data?.message || []);
      setShowDeployModal(true);
      toast.success("Contract compiled successfully!");
      setIsCompiled(true);
      setShowModal(false);
    } catch (error) {
      console.log(error);
    } finally{
      setIsCompiledLoading(false);
    }
  };

  const handleDeploy = async() => {
     if(isDeployLoading){
      toast.warning("Contract is deploying. Please wait...");
      return;
     }
     setIsDeployLoading(true);
    if (!fileContent) {
      alert("Please upload a file first.");
      return;
    }

    if (!compilerVersion || !optimization || !runs) {
      alert("Please compile the contract before deploying.");
      return;
    }

    if (!isCompiled) {
      toast.warn("Please compile the contract before deploying!");
      return;
    }

    // Fee limit validation
    if (parseInt(feeLimit) < 100) {
      toast.error("Minimum fee limit is 100 POX.");
      return;
    }

    // get the wallet address 
    const walletAddress = await window.pox.getDetails();

    const selectedContractData = compiledContracts.filter((contract)=>contract?.contractName===selectedContract);
    console.log("selectedContractData", selectedContractData,(walletAddress[1]?.data?.wallet_address))

    const options = {
       fee_limit: feeLimit*1000000,
      callValue: value*1000000,
      consume_user_resource_percent: 10,
      origin_energy_limit: 10,
      abi:JSON.stringify(selectedContractData[0]?.abi),
      bytecode: selectedContractData[0]?.bytecode,
      name:selectedContract,
      permissionId:1,
      visible:true,
      owner_address:(walletAddress[1]?.data?.wallet_address)
  };

  const DataForSign= await axios.post(`${MAINNET_POXSCAN_BASE_URL}/wallet/deploycontract`,options)
  console.log("DataForSign", DataForSign);

    // sign the data
    const DataForBroadcast = await window.pox.signdata(DataForSign.data);
    console.log("DataForBroadcast", DataForBroadcast);
    //broadcast the data
    const broadcastResult = await broadcastDataApi(JSON.parse(DataForBroadcast[1]));
    console.log("broadcastResult", broadcastResult);
    if(!broadcastResult.result){
      toast.error("Broadcast failed. Please try again.");
      return;
    }
    toast.success("Contract deployed successfully!");
    setShowDeployModal(false);
    setIsDeployLoading(false);
  };

  return (
    <div className="text-white px-4">
      {/* Search */}
      <div className="w-full flex items-center justify-center">
        <div className="w-full max-w-4xl">
          <Search />
        </div>
      </div>

      {/* Info Section */}
      <div
        className="rounded-3xl py-8 px-9 my-6 flex flex-col md:flex-row items-center md:space-x-16 space-y-6 md:space-y-0"
        style={{
          background:
            "linear-gradient(90deg, #090909 -13.43%, #124202 65.03%, #080808 112.34%)",
        }}
      >
        <img
          src={ContractsDeploymentImg}
          alt="Contract Deployment"
          className="w-16 md:w-[6%]"
        />
        <div>
          <p className="text-white/80 font-medium pb-4 text-lg">Contract Deployment</p>
          <p className="text-white/80 text-justify leading-relaxed">
            Contract deployment means publishing your smart contract code to a blockchain network. You can compile and deploy smart contracts on Polluxcoin by uploading smart contract files. Note that contract deployment consumes a certain amount of POX, please ensure that your account balance is sufficient.
          </p>
        </div>
      </div>

      {/* File Uploader or Code Viewer */}
      <div className="flex items-center justify-center w-full mb-6">
        {fileContent ? (
          <div>
            <div className="w-full bg-gray-800 p-4 rounded-lg h-[450px] overflow-y-auto">
              <h3 className="text-lg font-semibold text-green-400 mb-2">
                Uploaded Contract Code:
              </h3>
              <pre className="text-white text-sm whitespace-pre-wrap">{fileContent}</pre>
            </div>
            <div className="flex justify-center space-x-6 mt-4">
              <button
                className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg shadow-md transition duration-300"
                onClick={() => setShowModal(true)}
              >
                Compile
              </button>
              <button
                className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg shadow-md transition duration-300"
                onClick={handleDeploy}
              >
                Deploy
              </button>
            </div>
          </div>
        ) : (
          <label
            htmlFor="dropzone-file"
            className="flex flex-col items-center justify-center w-full h-96 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 dark:bg-gray-700 dark:hover:bg-gray-600 dark:border-gray-600 dark:hover:border-gray-500"
          >
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <svg
                className="w-12 h-12 mb-4 text-gray-500 dark:text-gray-400"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 20 16"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
                />
              </svg>
              <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">
                <span className="font-semibold">Click to upload</span> or drag and drop
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">Only .sol files are accepted</p>
            </div>
            <input
              id="dropzone-file"
              type="file"
              className="hidden"
              accept=".sol"
              onChange={handleFileUpload}
            />
          </label>
        )}
      </div>

      {/* Error Message */}
      {error && <p className="text-red-500 text-center mt-4">{error}</p>}

      {/* Compile Modal */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-gray-800 text-white p-6 rounded-lg w-[90%] max-w-md">
            <h2 className="text-lg font-semibold mb-4">Solidity Compiler Options</h2>
            <div className="mb-4">
              <label className="block mb-2">Compiler Version:</label>
              <select
                className="w-full p-2 rounded bg-gray-700"
                value={compilerVersion}
                onChange={(e) => setCompilerVersion(e.target.value)}
              >
                <option value="0.8.23">0.8.23</option>
              </select>
            </div>
            <div className="mb-4">
              <label className="block mb-2">Optimization:</label>
              <select
                className="w-full p-2 rounded bg-gray-700"
                value={optimization}
                onChange={(e) => setOptimization(e.target.value)}
              >
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>
            </div>
            <div className="mb-4">
              <label className="block mb-2">Runs:</label>
              <select
                className="w-full p-2 rounded bg-gray-700"
                value={runs}
                onChange={(e) => setRuns(e.target.value)}
              >
                <option value="0">0</option>
                <option value="200">200</option>
              </select>
            </div>
            <div className="flex justify-end space-x-4">
              <button
                className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded"
                onClick={() => setShowModal(false)}
              >
                Close
              </button>
              {
                isCompiledLoading ? <div 
              className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded"
                >
                  <Loader/>
                </div>  : 
              <button
              className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded"
              onClick={handleCompile}
              >
                Compile
              </button>
              }
            </div>
          </div>
        </div>
      )}

      {/* Deploy Modal */}
      {showDeployModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-gray-800 text-white p-6 rounded-lg w-[90%] max-w-md">
            <h2 className="text-lg font-semibold mb-4">Deploy Contract</h2>
            <div className="mb-4">
              <label className="block mb-2">Select Contract:</label>
              <select
                className="w-full p-2 rounded bg-gray-700"
                value={selectedContract}
                onChange={(e) => setSelectedContract(e.target.value)}
              >
                {compiledContracts.map((contract, index) => (
                  <option key={index} value={contract?.contractName}>
                    {contract?.contractName}
                  </option>
                ))}
              </select>
            </div>
            <div className="mb-4">
              <label className="block mb-2">Call Value:</label>
              <input
                type="number"
                className="w-full p-2 rounded bg-gray-700"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                min="1"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block mb-2">Fee Limit (POX):</label>
              <input
                type="number"
                className="w-full p-2 rounded bg-gray-700"
                value={feeLimit}
                onChange={(e) => setFeeLimit(e.target.value)}
                min="100"
                required
              />
            </div>
            <div className="flex justify-end space-x-4">
              <button
                className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded"
                onClick={() => setShowDeployModal(false)}
              >
                Close
              </button>
              <button
                className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded"
                onClick={handleDeploy}
              >
                {
                  isDeployLoading ? <Loader/> :"Deploy"
                }
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContractsDeployment;
