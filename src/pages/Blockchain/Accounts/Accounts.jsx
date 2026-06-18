import Search from "../../../components/Search"
import ActiveAccountsImg from "../../../assets/ActiveAccounts.svg";
import NumberOfAccountsImg from "../../../assets/NumberOfAccounts.svg";
import PoxHolderImg from "../../../assets/PoxHolder.svg";
import { formatNumberWithCommas } from "../../../utils/formatNumberWithCommas";
import AccountsTable from "./AccountsTable";
import { useQuery } from "@tanstack/react-query";
import { blockchainAccountDataApi } from "../../../apis/apiFunctions";
import Skeleton2 from "../../../components/ShimmerEffect/Skeleton2";

const Accounts = () => {
  const {data, isLoading} = useQuery({
    queryKey: ["blockchainAccountData"],
    queryFn: blockchainAccountDataApi,
  })

  return (
    <div className="mt-10 px-4">
    {/* Search */}
      <div className="w-full flex items-center justify-center">
    <div className="w-full max-w-4xl ">
    <Search/>
    </div>
    </div>

    {/* Blocks */}

    {
      isLoading ? <Skeleton2/> :  <div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-6 mt-10 mb-6">
      <div className="reusable-box px-6 py-4 ">
       <p className="text-white text-opacity-50 font-medium text-sm pb-3">POX Holder</p>
       <div className="flex flex-row items-center justify-between">
        <div className="flex flex-row items-center space-x-4">
          <img src={PoxHolderImg} alt="number-of-blocks-img" />
          <div className="">
            <p className="text-white text-opacity-50 text-sm pb-1">Holders</p>
            <p className="text-white font-medium">{formatNumberWithCommas(data?.message?.poxHolders, false)}</p>
          </div>
        </div>
        <div>
        <p className="text-white text-opacity-50 text-sm pb-1 text-right">Pecentage</p>
        <p className="text-white font-medium text-right">{data?.message?.holderpercent ? data?.message?.holderpercent : 0}</p>
        </div>
       </div>
      </div>

      <div className="reusable-box px-6 py-4 ">
       <p className="text-white text-opacity-50 font-medium text-sm pb-3">Number of Accounts</p>
       <div className="flex flex-row items-center justify-between">
        <div className="flex flex-row items-center space-x-4">
          <img src={NumberOfAccountsImg} alt="number-of-blocks-img" />
          <div className="">
            <p className="text-white text-opacity-50 text-sm pb-1">Total</p>
            <p className="text-white font-medium ">{formatNumberWithCommas(data?.message?.totalAccounts, false)}</p>
          </div>
        </div>
        <div>
        <p className="text-white text-opacity-50 text-sm pb-1 text-right">Last 24hr</p>
        <p className="text-white font-medium text-right">{formatNumberWithCommas(data?.message?.last24Acc)}</p>
        </div>
       </div>
      </div>

      <div className="reusable-box px-6 py-4 ">
       <p className="text-white text-opacity-50 font-medium text-sm pb-3">Active Accounts</p>
       <div className="flex flex-row items-center justify-between">
        <div className="flex flex-row items-center space-x-4">
          <img src={ActiveAccountsImg} alt="number-of-blocks-img" />
          <div className="">
            <p className="text-white text-opacity-50 text-sm pb-1">Daily Active Accounts</p>
            <p className="text-white font-medium ">{formatNumberWithCommas(data?.message?.dailyActive)}</p>
          </div>
        </div>
        <div>
        <p className="text-white text-opacity-50 text-sm pb-1 text-right">Last 24hr</p>
        <p className="text-white font-medium text-right">{data?.message?.change24 ? data?.message?.change24 : 0}</p>
        </div>
       </div>
      </div>
  </div>
    }
   

    {/* Tranasctions */}
    <div className="overflow-x-auto pb-6">
       {/* Header Section */}
    <div className="flex flex-row items-center justify-start space-x-5 px-0 md:px-6 md:justify-between md:space-x-0 py-4 min-w-[600px]">
    </div>
      <AccountsTable />
      </div>
      </div>
  )
}

export default Accounts;