import { toast } from "react-toastify";

export async function getPolinkweb() {
  const intervalDuration = 500;

  return new Promise((resolve, reject) => { // Corrected syntax here
    const obj = setInterval(async () => {
      try {
        if (window.pox) {
          clearInterval(obj);

          const detailsData = await window.pox.getDetails();
          const parsedDetailsObject = JSON.parse(JSON.stringify(detailsData));

          // Example network check (commented out if not needed)
          if (parsedDetailsObject[1]?.data?.Network === "Yuvi Testnet") {
            toast.error("Switch to Mainnet Network");
            reject(new Error("Network is Yuvi Testnet"));
            return;
          }

          const walletData = parsedDetailsObject[1]?.data;
          console.log("walletAddress", walletData);

          if (walletData) {
            resolve(walletData);
          } else {
            reject(new Error("Wallet address not found"));
          }
        }
      } catch (error) {
        console.error("Error fetching wallet details:", error);
        toast.error("An error occurred while fetching wallet details.");
        clearInterval(obj);
        reject(error);
      }
    }, intervalDuration);
  });
}
