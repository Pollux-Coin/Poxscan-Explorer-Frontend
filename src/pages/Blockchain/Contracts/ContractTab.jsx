import { useState } from "react";
import Code from "./Code";
import ReadContract from "./ReadContract";
import WriteContract from "./WriteContract";
import SearchByToken from "../../../components/SearchByToken";

const Contract = ({data}) => {
  const [activeTab, setActiveTab] = useState("Code"); // State to track the active tab

  const renderActiveComponent = () => {
    switch (activeTab) {
      case "Code":
        return <Code data={data} />;
      case "Read Contract":
        return <ReadContract data={data} />;
      case "Write Contract":
        return <WriteContract data={data} />;
      default:
        return null;
    }
  };
  return (
    <div className="mt-6 mb-6 border-[1px] border-[#434343] rounded-2xl p-3 md:p-5 bg-lightestGreen "
    style={{
      background: "radial-gradient(at center, #0F180F, #0F0F0F)", // Radial gradient from the center
    }}>
    <div className="flex flex-col lg:flex-row justify-between items-center md:items-start lg:items-center"
   >
        <div className="flex flex-row items-center pb-2 flex-wrap gap-x-4 gap-y-4 md:gap-x-4 md:flex-nowrap">
          <button
            onClick={() => setActiveTab("Code")}
            className={`text-md font-semibold px-10 md:px-11 py-[7px] rounded-lg ${
              activeTab === "Code"
                ? "text-black bg-white"
                : "text-lightestGray text-opacity-40 bg-lightGray"
            }`}
          >
            Code
          </button>

          <button
            onClick={() => setActiveTab("Read Contract")}
            className={`text-md font-semibold px-3 md:px-6 py-[7px] rounded-lg text-nowrap ${
              activeTab === "Read Contract"
                ? "text-black bg-white"
                : "text-lightestGray text-opacity-40 bg-lightGray"
            }`}
          >
            Read Contract
          </button>

          <button
            onClick={() => setActiveTab("Write Contract")}
            className={`text-md font-semibold px-2 md:px-6 py-[7px] rounded-lg text-nowrap ${
              activeTab === "Write Contract"
                ? "text-black bg-white"
                : "text-lightestGray text-opacity-40 bg-lightGray"
            }`}
          >
            Write Contract
          </button>
        </div>
      
    </div>
     {/* Active Component */}
     <div className="mt-4">{renderActiveComponent()}</div>
    </div>
  );
};

export default Contract;
