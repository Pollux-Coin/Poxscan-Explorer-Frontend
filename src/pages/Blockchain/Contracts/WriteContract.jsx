  /* eslint-disable react/prop-types */

  import { useEffect, useState } from "react";
  import { toast } from "react-toastify";
import { polluxwebFullHostPrivateKeySolidityNode } from "../../../utils/Instances";
import { method, set } from "lodash";
import { broadcastDataApi } from "../../../apis/apiFunctions";

  const WriteContract = ({ data }) => {
    const [inputValues, setInputValues] = useState({});
    const [contractMethods, setContractMethods] = useState([]);
    const [expandedMethods, setExpandedMethods] = useState(new Set());
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (data?.abi) {
          const parsedAbi = JSON.parse(data.abi);
          const methods = parsedAbi
            .filter(
              (item) => item.type === "function" && item.stateMutability !== "view"
            ) // Filter view functions
            .map((item, index) => ({
              id: index + 1,
              title: item.name,
              viewTitle: item.inputs.length > 0 ? "Send" : "View",
              placeholder:
                item.inputs.length > 0
                  ? item.inputs
                      .map((input) => `${input.name || "input"} (${input.type})`)
                      .join(", ")
                  : "Enter",
              inputs: item.inputs,
            }));
          setContractMethods(methods);
        }
      }, [data]);

    const handleInputChange = (id, index, value) => {
      setInputValues((prev) => ({
        ...prev,
        [id]: {
          ...prev[id],
          [index]: value,
        },
      }));
    };

    const handleSend = async(id) => {
      if(isLoading){
        toast.error("Please wait!");
        return;
      }

      try {
        setIsLoading(true);
        const values = inputValues[id] || {};
      let allInputsFilled = true;
    
      const validateInput = async(value, type) => {
        if (type === "uint256") {
          return /^[0-9]+$/.test(value);
        }
        if (type === "address") {
          const isValidAddress = await polluxwebFullHostPrivateKeySolidityNode.isAddress(value);
          return isValidAddress;
        }
        if (type === "boolean") {
          return value === "true" || value === "false";
        }
        return true;
      };

      const input = contractMethods.find((method) => method.id === id).inputs

      // Check each input value for validity
      for(let i=0;i<input.length;i++){
        const isValid = await validateInput(values[i], input[i].type);
        allInputsFilled = allInputsFilled && isValid;
        if (!isValid) {
          toast.error(`Invalid input for ${input[i].name}`);
          return;
        }
      }

      const inputsForSmartContract = input.map((inputItem, index) => {
        return {
          type: inputItem.type, 
          value: values[index] || ""
        };
      });

      const functionName = contractMethods[id - 1]?.title || '';
const types = inputsForSmartContract
  ?.map(input => input?.type)
  .filter(Boolean) // remove undefined/null values
  .join(',');

const functionSignature = `${functionName}(${types || ''})`;

      const convertedAddressin37Format = await polluxwebFullHostPrivateKeySolidityNode.address.toHex(data?.contractAddress);
      console.log(convertedAddressin37Format,inputsForSmartContract, functionSignature);
    
      const triggeredSmartContractData = await window.pox.triggersmartContact(
        convertedAddressin37Format,
        inputsForSmartContract,
        functionSignature,
      );
    
      console.log({triggeredSmartContractData})

      if (!triggeredSmartContractData[0]) {
        toast.error(triggeredSmartContractData[1]?.message);
        return;
      };

      const senderTransaction = await window.pox.Sendtransaction(JSON.parse(triggeredSmartContractData[1].data));
      if (!senderTransaction[0]) {
        toast.error(senderTransaction[1]?.message);
        return;
      };
      console.log({senderTransaction})
      console.log({ss:senderTransaction[1]?.data?.signedTransaction})
          
       toast.success(`Data retrieved successfully!`);

      } catch (error) {
        console.error("Error in handleSend:", error);
        toast.error("An error occurred while processing your request.");
      } finally{
        setIsLoading(false);
      }
          };

    const handleToggle = (id) => {
      setExpandedMethods((prev) => {
        const newSet = new Set(prev);
        if (newSet.has(id)) {
          newSet.delete(id);
        } else {
          newSet.add(id);
        }
        return newSet;
      });
    };

    const handleExpandAll = () => {
      const allIds = new Set(contractMethods.map(method => method.id));
      setExpandedMethods(allIds);
    };
  
    const handleReset = () => {
      setExpandedMethods(new Set());
      setInputValues({});
    };   

    return (
      <div className="">
        <div className="flex flex-row justify-end space-x-1 md:space-x-2">
          <p className="font-medium cursor-pointer" onClick={handleExpandAll}>[Expand]</p>
          <p className="font-medium cursor-pointer" onClick={handleReset}>[Reset]</p>
        </div>

        {contractMethods.map((data) => {
          const isExpanded = expandedMethods.has(data.id);
        return (
          <div key={data.id}>
          <div className="border-mid-light-gray rounded-[23px] bg-green-gradient mt-6">
            <div className="flex flex-row justify-between p-4 bg-text-bg-gray border-b-2 border-[#676767] border-opacity-20">
              <p className="text-md text-white font-medium">
                {data.id}. {data.title}
              </p>
              <button
                onClick={() => handleToggle(data.id)}
                className="hover:bg-white/10 rounded-full p-1 transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d={
                      isExpanded
                        ? "m19.5 8.25-7.5 7.5-7.5-7.5"
                        : "m4.5 15.75 7.5-7.5 7.5 7.5"
                    }
                  />
                </svg>
              </button>
            </div>

            <div className="flex justify-end space-x-2 md:space-x-5 p-3">
            {isExpanded && (
              <div className="pb-1 w-[97%]">
                <div className="flex flex-col space-y-4 ml-5 mb-6">
                  {/* Render multiple input fields if there are multiple inputs */}
                  {data.inputs.map((input, index) => (
                    <div key={input.name || index}>
                      <input
                        type="text"
                        className="border-[1px] border-[#434343] rounded-xl py-2 px-4 bg-[#D9D9D9] bg-opacity-15 placeholder:text-white placeholder:font-normal text-[16px]"
                        placeholder={input.name || data.placeholder}
                        value={inputValues[data.id]?.[index] || ""}
                        onChange={(e) =>
                          handleInputChange(data.id, index, e.target.value)
                        }
                      />
                    </div>
                  ))}

                  {/* Send Button */}
                  <p
                    className="border-[1px] border-light-gray rounded-md px-0 py-1 w-[70px] bg-white text-black text-md font-medium text-center"
                    onClick={() => handleSend(data.id)}
                    style={{ cursor: "pointer" }}
                  >
                    {data.viewTitle}
                  </p>
                </div>
              </div>
            )}
              <p
                className="text-xl w-[3%]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="#37DD00"
                  className="size-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H9.75"
                  />
                </svg>
              </p>
            </div>
          </div>
        </div>
        )
  })}
      </div>
    );
  };

  export default WriteContract;
