/* eslint-disable react/prop-types */

import CodeEditor from "./CodeEditor";
import {polluxwebOnlyFullHost} from "../../../utils/Instances";
import { copyToClipboard } from "../../../utils/CopyFunction";
import { toast } from "react-toastify";

const Code = ({data}) => {
  if(data?.contractCode === undefined){
    toast.error("Contract Code is not present!")
    return null;
  }

  function normalizeContractCodeHex(contractCode) {
  let h = String(contractCode ?? "")
    .trim()
    .replace(/^0x/i, "")
    .replace(/\s+/g, "");
  if (!h) return "";
  if (h.length % 2 === 1) h = `0${h}`;
  return `0x${h}`;
} 
  const contractCodeData =  JSON.parse(polluxwebOnlyFullHost?.toUtf8(normalizeContractCodeHex(data?.contractCode)));
  console.log({contractCodeData})

  return (
    <div>
      <p className="text-lg font-semibold">
        Contract Source Code Verified (Perfect match){" "}
      </p>
      <div className="flex flex-col md:flex-row justify-between space-x-0 md:space-x-8 lg:space-x-32 w-full mt-8 pr-0 md:pr-4"> 
        <div className="w-full md:w-[50%] space-y-3">
          <div className="flex flex-row item-center justify-between ">
            <p className="text-lightestGray font-medium text-[15px] lg:text-[17px]">
              Contract Name
            </p>
            <p className="font-medium text-[15px] lg:text-[17px] text-end ">{data?.contractName}</p>
          </div>

          <div className="flex flex-row item-center justify-between ">
            <p className="text-lightestGray font-medium text-[15px] lg:text-[17px]">
              Optimization
            </p>
            <p className="font-medium text-[15px] lg:text-[17px]">{data?.optimization}</p>
          </div>

          <div className="flex flex-row item-center justify-between ">
            <p className="text-lightestGray font-medium text-[15px] lg:text-[17px]">
              Audit Report
            </p>
            <p className="block font-medium text-[15px] lg:text-[17px]">
              No audit report submitted
            </p>
          </div>
        </div>

        <div className="w-full md:w-[50%] space-y-3 mt-3 md:mt-0">
          <div className="flex flex-row item-center justify-between">
            <p className="text-lightestGray font-medium text-[15px] lg:text-[17px]">
              Compiler Version
            </p>
            <p className="block font-medium text-[15px] lg:text-[17px] text-end">
             {data?.compiler}{" "}
            </p>
          </div>

          <div className="flex flex-row item-center justify-between ">
            <p className="text-lightestGray font-medium text-[15px] lg:text-[17px]">License</p>
            <p className="font-medium text-[15px] lg:text-[17px]">{data?.license}</p>
          </div>
        </div>
      </div>

      {/* code editor */}
      <div className="bg-lightMidGray mt-6 rounded-2xl p-3 md:p-5 space-y-2">
        <p className="text-lg font-semibold">Contract Code</p>
       
        <div className="flex flex-row space-x-4 items-center justify-between pb-2">
        <p className="text-lg font-semibold">
          {data?.contractName}
        </p>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2.0}
            stroke="#37DD00"
            className="size-6 cursor-pointer"
            onClick={() => copyToClipboard(contractCodeData, "Contract code copied!")}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H9.75"
            />
          </svg>
        </div>
        
        {/* CODE SNIPPETS */}
        <div>
            <CodeEditor codeData={contractCodeData}/>
        </div>
      </div>
    </div>
  );
};

export default Code;
