import { nameTagDataApi } from "../apis/apiFunctions";


let globalArray = [];

// Function to fetch and store name tags
export  const nameTagFunc = async () => {
  try {
    const nameTagArray = await nameTagDataApi();
    globalArray = nameTagArray?.data || [];
  } catch (error) {
    console.error("Error fetching name tags:", error);
  }
};

// Function to resolve the name tag or return address if not found
export const getResolvedNameTag = (address) => {
  // Search for a matching walletAddress
  const matchedTag = globalArray.find((item) => item.walletAddress === address);
  
  // If a match is found, return the name, otherwise return the address itself
  return matchedTag ? matchedTag.name : address;
};
