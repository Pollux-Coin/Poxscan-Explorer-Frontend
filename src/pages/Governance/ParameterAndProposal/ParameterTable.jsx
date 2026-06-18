import { useQuery } from "@tanstack/react-query";
import { networkParameterGovernanceDataApi } from "../../../apis/apiFunctions";
import { formatNumberWithCommas } from "../../../utils/formatNumberWithCommas";

const ParameterTable = () => {
  const {data, isLoading} = useQuery({
    queryKey  : ["networkParameter"],
    queryFn : networkParameterGovernanceDataApi,
  })

  console.log("netwrok", data)
  return (
    <div className="mb-6 text-white min-w-[1200px]">
        <div className="bg-[#151515] border-[1px] border-[#434343] rounded-3xl px-6 py-5 my-3 shadow-lg">
           {/* Table Header */}
           <div className="grid grid-cols-[8%_70%_20%] gap-4 font-semibold text-[#A3A3A3] bg-[#222222] rounded-xl px-4 py-3">
    <p className="text-left">Number</p>
    <p className="text-left">Parameter</p>
  <p className="text-right">Current Value</p>
</div>

<div className="mt-4 space-y-3">
  {
    data?.message?.length>0 ? 
    (data?.message?.map((network, idx)=>(
      <>
      <div className={`grid grid-cols-[8%_70%_20%] gap-4 font-normal border-b-[1px] text-white/80 px-4 py-1 rounded-xl
        ${
          idx === data?.message?.length - 1
            ? "border-none pb-0"
            : "border-[#37dd0027]"
        }`} key={network?.key}>
      <p className="text-left">{idx+1}</p>
      <p className="text-left">{network?.description}</p>
    <p className="text-right">{formatNumberWithCommas(network?.value, false)}</p>
  </div>
  </>
    )))
    : 
<p className="font-medium text-center text-xl text-white">No Data Found!</p>
  }

  </div>

        </div>
    </div>
  )
}

export default ParameterTable