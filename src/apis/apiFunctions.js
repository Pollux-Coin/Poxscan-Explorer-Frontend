import API_ENDPOINTS from "./apiEndpoints";
import { getRequest, postRequest } from "./apiGenericFunctions";
import axios from "axios";

const NODE_POXSCAN_BASE_URL = import.meta.env.VITE_API_POX_API_BASE_URL_ONE || "";
const GOVERNANCE_POXSCAN_BASE_URL = import.meta.env.VITE_API_POX_API_BASE_URL_TWO || "";
const MAINNET_POXSCAN_BASE_URL = import.meta.env.VITE_API_NODEURL || "";

// HOME DATA API
export const homeStatsDataApi = async () => {
	return getRequest(NODE_POXSCAN_BASE_URL, API_ENDPOINTS.home.stat);
};

export const homeStakedDataApi = async () => {
	return getRequest(GOVERNANCE_POXSCAN_BASE_URL, API_ENDPOINTS.home.stakedData);
};
export const homeTVLDataApi = async () => {
	return getRequest(GOVERNANCE_POXSCAN_BASE_URL, API_ENDPOINTS.home.tvlGraph);
};

export const homePoxPriceApi = async () => {
	return getRequest(NODE_POXSCAN_BASE_URL, API_ENDPOINTS.home.poxPrice);
};

export const homeResourceDetailsApi = async (payload) => {
	return postRequest(MAINNET_POXSCAN_BASE_URL, API_ENDPOINTS.home.resourceDetails, payload);
};

export const homePoxGraphDataApi = async () => {
	return getRequest(NODE_POXSCAN_BASE_URL, API_ENDPOINTS.home.getPoxGraphData);
};

export const homeBlocksDataApi = async () => {
	return getRequest(NODE_POXSCAN_BASE_URL, API_ENDPOINTS.home.blocksData);
};

export const homeSearchDataApi = async (queryString, type) => {
	return getRequest(NODE_POXSCAN_BASE_URL, `${API_ENDPOINTS.home.searchData}?term=${queryString}&type=${type}`);
};

// BLOCKCHAIN DATA API
export const srTransactionCountApi = async () => {
	return getRequest(NODE_POXSCAN_BASE_URL, API_ENDPOINTS.blockChain.get30days);
};

export const BlocksNodeDataApi = async () => {
	return getRequest(NODE_POXSCAN_BASE_URL, API_ENDPOINTS.blockChain.nodeInfo);
};

export const BlocksBLOCKSPAGEDATAApi = async () => {
	return getRequest(NODE_POXSCAN_BASE_URL, API_ENDPOINTS.blockChain.blocksInfo);
};

export const BlocksBLOCKSTRANSACTIONDATAApi = async (pageNumber) => {
	return getRequest(NODE_POXSCAN_BASE_URL, `${API_ENDPOINTS.blockChain.blocksTransactionData}?page=${pageNumber}&limit=10`);
};

export const transactionStatsDataApi = async () => {
	return getRequest(NODE_POXSCAN_BASE_URL, API_ENDPOINTS.blockChain.transactionStatsData);
};

export const transactionTableDataApi = async ( payload) => {
	return postRequest(NODE_POXSCAN_BASE_URL, API_ENDPOINTS.blockChain.transactionTableData,payload);
};

export const transactionBannerDataApi = async () => {
	return getRequest(NODE_POXSCAN_BASE_URL, API_ENDPOINTS.blockChain.getBanner);
};

export const transactionTransferTableDataApi = async (payload) => {
	return postRequest(NODE_POXSCAN_BASE_URL, API_ENDPOINTS.blockChain.transactionTransferTableData, payload);
};

export const accountTableDataApi = async (pageNumber, limit) => {
	return getRequest(NODE_POXSCAN_BASE_URL, `${API_ENDPOINTS.blockChain.accountTableData}?page=${pageNumber}&limit=${limit}`);
};

export const userAddressDetailsApi = async (queryID) => {
	return getRequest(NODE_POXSCAN_BASE_URL, `${API_ENDPOINTS.blockChain.userAddressDetails}?address=${queryID}`)
}

export const userHomeTokenDetailsDataApi = async (queryID) => {
	return getRequest(NODE_POXSCAN_BASE_URL, `${API_ENDPOINTS.blockChain.userWalletTokens}?userAddress=${queryID}`)
}

export const contractExtraDetailsDataApi = async (queryID) => {
	return getRequest(GOVERNANCE_POXSCAN_BASE_URL, `${API_ENDPOINTS.blockChain.contractAddressExtraDetails}?contractAddress=${queryID}`)
}

export const srGovernanceDataApi = async () => {
	return postRequest(GOVERNANCE_POXSCAN_BASE_URL, API_ENDPOINTS.governance.srgovernance);
}

export const srPartnersGovernanceDataApi = async (payload) => {
	return postRequest(GOVERNANCE_POXSCAN_BASE_URL, API_ENDPOINTS.governance.srPartnersGovernance, payload);
}

export const votesGovernanceDataApi = async () => {
	return getRequest(GOVERNANCE_POXSCAN_BASE_URL, API_ENDPOINTS.governance.votesGovernance);
}

export const votesGovernanceListDataApi = async (pageNumber) => {
	return getRequest(GOVERNANCE_POXSCAN_BASE_URL, `${API_ENDPOINTS.governance.votesList}?pageNo=${pageNumber}&pageLimit=10&term=`)
}

export const networkParameterGovernanceDataApi = async () => {
	return getRequest(GOVERNANCE_POXSCAN_BASE_URL, API_ENDPOINTS.governance.networkParameters);
}

export const committeeProposalGovernanceDataApi = async () => {
	return getRequest(GOVERNANCE_POXSCAN_BASE_URL, API_ENDPOINTS.governance.committesProposal);
}

export const poxStakingGovernanceDataApi = async () =>{
	return getRequest(GOVERNANCE_POXSCAN_BASE_URL, API_ENDPOINTS.governance.poxStakingGovernance);
}

export const tokensListDataApi = async (tokenType, pageNo) => {
	return getRequest(GOVERNANCE_POXSCAN_BASE_URL, `${API_ENDPOINTS.governance.tokensList}?type=${tokenType}&limit=10&pageNo=${pageNo}`)
}

export const tokenDetailsDataApi = async(payload) =>{
	return postRequest(GOVERNANCE_POXSCAN_BASE_URL, API_ENDPOINTS.governance.tokenDetails, payload)
}

export const contractDetailsDataApi = async(payload) =>{
	return postRequest(GOVERNANCE_POXSCAN_BASE_URL, API_ENDPOINTS.governance.contractDetails, payload)
}

export const holderDetailsDataApi = async(payload)=>{
	return postRequest(GOVERNANCE_POXSCAN_BASE_URL, API_ENDPOINTS.governance.holderDetails, payload)
}

export const blockDetailsDataApi = async (blockNumber) => {
	return getRequest(NODE_POXSCAN_BASE_URL, `${API_ENDPOINTS.blockChain.blocksDetails}?block=${blockNumber}`)
}

export const blockOverviewDetailsDataApi = async(blockNumber) =>{
	return getRequest(NODE_POXSCAN_BASE_URL, `${API_ENDPOINTS.blockChain.blockOverViewDetails}?block=${blockNumber}`)
}

export const poxNativeTokenDetailsDataApi = async() =>{
	return getRequest(NODE_POXSCAN_BASE_URL, API_ENDPOINTS.governance.poxNativeTokenDetails);
}

export const broadcastDataApi = async(transaction)=>{
	return postRequest(MAINNET_POXSCAN_BASE_URL, API_ENDPOINTS.home.broadcast, transaction)
}

export const verifiedContractsDataApi = async(payload)=>{
	return postRequest(GOVERNANCE_POXSCAN_BASE_URL, API_ENDPOINTS.governance.verifiedContracts, payload)
}

export const allContractsDataApi = async(payload)=>{
	return postRequest(GOVERNANCE_POXSCAN_BASE_URL, API_ENDPOINTS.governance.allContracts, payload)
}

export const contractSliderDataApi = async(contractAddress)=>{
	return getRequest(GOVERNANCE_POXSCAN_BASE_URL, `${API_ENDPOINTS.governance.contractSlider}?contractAddress=${contractAddress}`)
}

export const poxSliderDataApi = async()=>{
	return getRequest(NODE_POXSCAN_BASE_URL, API_ENDPOINTS.governance.poxSlider)
}

export const checkAccountTypeApi = async(accountAddress)=>{
	return postRequest(MAINNET_POXSCAN_BASE_URL, API_ENDPOINTS.governance.checkAccountType,{
		"address": accountAddress,
        "visible": true,
	})
}

export const trendingTokensDataApi = async()=>{
	return getRequest(NODE_POXSCAN_BASE_URL, API_ENDPOINTS.blockChain.trendingTokens);
}

export const blockchainAccountDataApi = async()=>{
	return getRequest(NODE_POXSCAN_BASE_URL, API_ENDPOINTS.governance.blockChainAccount);
}

export const nameTagDataApi = async()=>{
	return getRequest(NODE_POXSCAN_BASE_URL, API_ENDPOINTS.governance.nameTag);
}

export const getTotalBlockNumberDataApi = async()=>{
	return getRequest(MAINNET_POXSCAN_BASE_URL, API_ENDPOINTS.home.blockNumberData);
}

export const getBlockchainTransferDataApi = async()=>{
	return getRequest(GOVERNANCE_POXSCAN_BASE_URL, API_ENDPOINTS.governance.blockchainTransferData);
}

 export const getNotificationDataApi = async()=>{
	return getRequest (NODE_POXSCAN_BASE_URL, API_ENDPOINTS.home.notification);
 }

 export const supportDataApi = async(payload)=>{
	return postRequest(GOVERNANCE_POXSCAN_BASE_URL, API_ENDPOINTS.governance.support, payload);
 }

 export const getOtherTokensNumberDataApi = async()=>{
    return getRequest(GOVERNANCE_POXSCAN_BASE_URL, API_ENDPOINTS.governance.otherTokensNumber);
 }

 export const getNewBlockNumberApi = async()=>{
	return getRequest(NODE_POXSCAN_BASE_URL, API_ENDPOINTS.home.getblocknRes);
 } 

export const getCsvResourceApi = async (type, contractAddress, fromblock, toblock, startDate, endDate) => {
	try {
	  const response = await axios.get(
		`${NODE_POXSCAN_BASE_URL}${API_ENDPOINTS.home.getCsvResource}`,
		{
		  params: {
			type,
			contractAddress,
			fromBlock: fromblock,
			toBlock: toblock,
			startDate,
			endDate,
		  },
		  responseType: 'blob',
		}
	  );
  
	  // Return the response data (the binary data representing the CSV file)
	  return response;
	} catch (error) {
	  console.error('CSV download failed:', error);
	  throw error;
	}
  };  

export const getBlockedWalletListApi = async ({ page = 1, limit = 20, address } = {}) => {
	const params = { page, limit };
	if (address?.trim()) params.address = address.trim();
	return getRequest(NODE_POXSCAN_BASE_URL, API_ENDPOINTS.home.getBlockedWalletList, undefined, params);
};

export const filterBlockedWalletByAddressApi = async (address) => {
	return getRequest(
		NODE_POXSCAN_BASE_URL,
		API_ENDPOINTS.home.filterBlockedWalletByAddress,
		undefined,
		{ address }
	);
};
