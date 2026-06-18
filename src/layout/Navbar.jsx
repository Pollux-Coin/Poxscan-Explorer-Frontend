/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import CompanyLogo from "../assets/NavLogo.svg";
import WhitePoxLogo from "../assets/whiteLogoPox.svg";
import { MobileNavLink } from "./MobileNavLink";
import { Link, useNavigate } from "react-router-dom";
import { getPolinkweb } from "../utils/ConnectWallet";
import Loader from "../components/Loader";
import Notification from "./Notification";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setWalletAddress } from "../redux/slice/HomeSlice";
import { toast } from "react-toastify";

const Navbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdownIndex, setOpenDropdownIndex] = useState(null);
  const [isWalletConnected, setWalletConnected] = useState(false);
  const [isWalletConnecting, setWalletConnecting] = useState(false);
  const [showsNotification, setShowNotification] = useState(false);
  const [showMobileTestAndMainnetModal, setMobileTestAndMainnetModal] = useState(false);
  const [userWalletAddress, setUserWalletAddress] = useState("");
  const walletAddress = useSelector((state) => state?.Home);

  // Toggle mobile menu visibility
  const toggleMobileMenu = () => setMobileMenuOpen(!isMobileMenuOpen);

  // Toggle the dropdown or close it if it's already open
  const toggleDropdown = (index) => {
    setOpenDropdownIndex((prevIndex) => (prevIndex === index ? null : index));
  };
  
  const handleConnectWallet = async () => {
    if (isWalletConnecting) {
      return;
    }

    if(!window?.pox){
       toast.info("Please install POLINK wallet extension to connect your wallet.");
      return;
    }
    
    try {
      setWalletConnecting(true);
      const walletDetails = await getPolinkweb();
      dispatch(setWalletAddress(walletDetails.wallet_address))
      setWalletConnected(true);
    } catch (error) {
      console.error("Error connecting to wallet:", error);
    } finally{
      setWalletConnecting(false);
    }
  };
  
  const NavLink = ({ href, label, hasDropdown, dropdownItems }) => (
    <div className="relative group">
      {/* Main Link */}
      <Link
        to={href}
        className="text-lg font-medium hover:text-green-500 transition-colors duration-200"
      >
        {label}
      </Link>
  
      {/* Dropdown Menu */}
      {hasDropdown && (
        <div
          className="absolute left-0 top-6 opacity-0 invisible group-hover:visible group-hover:opacity-100 group-hover:translate-y-1 transition-all duration-300 ease-in-out flex flex-col bg-gray-600 bg-opacity-20 backdrop-blur-3xl text-white shadow-xl py-3 px-4 rounded-lg border border-white/10 mt-2 whitespace-nowrap z-50"
        >
          {dropdownItems.map((item, idx) => (
            <Link
              key={idx}
              to={item.href}
              className="text-sm py-2 px-4 hover:text-green-400 hover:bg-white/10 rounded-md transition-all duration-200"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );

  useEffect(()=>{
    if (walletAddress?.walletAddress) {
      setUserWalletAddress(walletAddress?.walletAddress);
      setWalletConnected(true);
    }

    const fetchData = async()=>{
      const response = await axios.get(`${import.meta.env.VITE_API_POX_API_BASE_URL_ONE}/api/getmsg`);
      if(response?.status === 429){
        navigate("/too-many-request")
      }
    }

    fetchData();
  },[walletAddress])

  return (
    <div className="relative bg-black text-white">
      {/* Spotlight effect */}
      <div className="spotlight"></div>
      {/* For Desktop */}
      <div className=" hidden w-full lg:flex items-center justify-between py-4">
        <div className="flex items-center justify-around space-x-4 2xl:space-x-12">
          {/* Company Logo */}
          <Link to="/">
          <img
            src={CompanyLogo}
            alt="Company Logo"
            className="h-8 w-auto cursor-pointer"
          />
          </Link>

          {/* Navbar Links */}
          <div className="hidden lg:flex lg:space-x-8 lg:pl-8 xl:space-x-16 ">
            <NavLink
              label="Blockchain"
              href="/blockchain/node"
              hasDropdown={true}
              dropdownItems={[
                { href: "/blockchain/node", label: "Node" },
                { href: "/blockchain/blocks", label: "Blocks" },
                { href: "/blockchain/transactions", label: "Transactions" },
                { href: "/blockchain/transfers", label: "Transfers" },
                { href: "/blockchain/accounts", label: "Accounts" },
                { href: "/blockchain/contracts", label: "Contracts" },
              ]}
            />
            <NavLink href="/tokens" 
            label="Tokens" 
            hasDropdown={true}
            dropdownItems={[
              { href: "/tokens/pox", label: "POX" },
              { href: "/tokens", label: "Others" },
            ]}
            />
            <NavLink
              href="#"
              label="Data"
              hasDropdown={true}
              dropdownItems={[
                { href: "#", label: "POX Supply" },
                { href: "#", label: "Rankings" },
              ]}
            />
            <NavLink
              href="/governance/superrepresentatives"
              label="Governance"
              hasDropdown={true}
              dropdownItems={[
                { href: "/governance/superrepresentatives", label: "Super Representatives" },
                { href: "/governance/votes", label: "Votes" },
                { href: "/governance/poxstakinggovernance", label: "POX Staking Governance" },
                { href: "/governance/parameterandproposal", label: "Parameters & Proposals" },
              ]}
            />
            <NavLink
              href="/more/contractsdeployment"
              label="More"
              hasDropdown={true}
              dropdownItems={[
                { href: "/more/contractsdeployment", label: "Contracts Deployment" },
                { href: "/more/contractsverification", label: "Contracts Verification" },
                // { href: "/more/prc20tokendeployment", label: "PRC20 Token Deployment" },
                { href: "/more/encodingconverter", label: "Encoding Converter" },
                { href: "/more/broadcasttransaction", label: "Broadcast Transaction" },
                { href: "/more/suspiciouswalletslist", label: "Suspicious Wallets List" },
              ]}
            />
          </div>
        </div>
        <div className="flex flex-row items-center justify-end w-[30%]">
          {/* Right Actions */}
          <div className="flex items-center lg:space-x-2 xl:space-x-4">
            {/* Connect Wallet Button */}
            <button
            disabled={isWalletConnected}
            onClick={handleConnectWallet}
             className="border-[#2e7217] bg-[#131b16] border-[1px] cursor-pointer hover:bg-[#27211d] text-white py-2 px-4 rounded-3xl flex items-center space-x-2 transition-colors duration-200">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="#73E74D"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 12a2.25 2.25 0 0 0-2.25-2.25H15a3 3 0 1 1-6 0H5.25A2.25 2.25 0 0 0 3 12m18 0v6a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 18v-6m18 0V9M3 12V9m18 0a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 9m18 0V6a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 6v3"
                />
              </svg>
              <span className="text-[#73E74D] whitespace-nowrap">{isWalletConnecting? <Loader/> :
               isWalletConnected ? userWalletAddress?.slice(0, 5)+"..."+userWalletAddress?.slice(-5) : "Connect Wallet"}</span>
            </button>

            {/* Notification Icon */}
            <button className="p-2 rounded-full " onClick={()=>setShowNotification(!showsNotification)}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="#73E74D"
                className="w-10 h-10 border-[#2e7217] border-2 rounded-full p-2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0M3.124 7.5A8.969 8.969 0 0 1 5.292 3m13.416 0a8.969 8.969 0 0 1 2.168 4.5"
                />
              </svg>
            </button>
            {
              showsNotification && (
                <Notification/>
              )
            }

            {/* Secondary Logo */}
            <div className="relative group">
  {/* Logo */}
  <img
    src={WhitePoxLogo}
    alt="Company Logo"
    className="h-16 w-auto cursor-pointer"
  />

  {/* Dropdown Menu */}
  <div
    className="absolute -left-16 top-full -mt-3 opacity-0 scale-95 transform transition-all duration-300 ease-in-out group-hover:opacity-100
     group-hover:scale-100 bg-white/10 text-white py-2 px-4 rounded-lg shadow-lg border border-gray-600 z-50 flex flex-col"
  >
    <Link to="https://testnet.poxscan.io/"
      className="text-base px-4 py-2 hover:bg-gray-700 hover:text-green-500 rounded-md transition-all duration-200 font-medium"
      onClick={() => console.log("Testnet clicked")}
    >
      Testnet
    </Link>
    <Link to="https://poxscan.io/"
      className="text-base px-4 py-2 hover:bg-gray-700 hover:text-green-500 rounded-md transition-all duration-200 font-medium"
      onClick={() => console.log("Mainnet clicked")}
    >
      Mainnet
    </Link>
  </div>
</div>
          </div>
        </div>
      </div>

      {/* For Mobile Screen */}
      <div className="flex flex-row justify-between items-center lg:hidden py-4 pl-4">
      <Link to="/">
     <img
    src={CompanyLogo}
    alt="Company Logo"
    className="h-8 w-auto cursor-pointer"
  />
  </Link>
  <div className="flex flex-row items-center">
                {/* Secondary Logo */}
                <div className="relative">
  {/* Logo */}
  <img
   onClick={() => setMobileTestAndMainnetModal(prev => !prev)}
    src={WhitePoxLogo}
    alt="Company Logo"
    className="h-12 w-auto cursor-pointer"
  />

  {/* Dropdown Menu */}
  {showMobileTestAndMainnetModal ? (
    <div
      className="absolute left-0 top-16 -mt-3 scale-95 transform transition-all duration-300 ease-in-out bg-[#151515] text-white
       py-2 px-4 rounded-lg shadow-lg border border-gray-600 z-50 flex flex-col"
    >
      <Link to="https://testnet.poxscan.io/"
        className="text-base px-4 py-2 hover:bg-gray-700 hover:text-green-500 rounded-md transition-all duration-200 font-medium"

      >
        Testnet
      </Link>
      <Link to="https://poxscan.io/"
        className="text-base px-4 py-2 hover:bg-gray-700 hover:text-green-500 rounded-md transition-all duration-200 font-medium"
      >
        Mainnet
      </Link>
    </div>
  ): ""}
</div>

  <button className="p-2 rounded-full" onClick={()=>setShowNotification(!showsNotification)}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="#73E74D"
                className="w-8 h-8 border-[#2e7217] border-2 rounded-full p-1"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0M3.124 7.5A8.969 8.969 0 0 1 5.292 3m13.416 0a8.969 8.969 0 0 1 2.168 4.5"
                />
              </svg>
            </button>
            {
              showsNotification && (
                <Notification/>
              )
            }
  <button onClick={toggleMobileMenu} className="text-white p-2">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="#73E74D"
      className="w-8 h-8"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3.75 5.25h16.5m-16.5 4.5h16.5m-16.5 4.5h16.5m-16.5 4.5h16.5"
      />
    </svg>
  </button>
  </div>
  {isMobileMenuOpen && (
    <>
    <div
      className="flex flex-col space-y-4 p-6 bg-black text-white fixed top-0 left-0 bottom-0 w-full transform transition-transform duration-300 ease-in-out z-50"
      style={{ transform: isMobileMenuOpen ? 'translateX(0)' : 'translateX(-100%)' }}
    >
      <div className="flex flex-row justify-between items-center">
      <Link to="/">
      <img
    src={CompanyLogo}
    alt="Company Logo"
    className="h-8 w-auto cursor-pointer"
  />
  </Link>
<svg onClick={toggleMobileMenu} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="#73E74D" className="size-6">
  <path strokeLinecap="round" strokeLinejoin="round" d="m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
</svg>

      </div>

      <MobileNavLink
        label="Blockchain"
        hasDropdown={true}
        dropdownItems={[
          { href: "/blockchain/node", label: "Node" },
          { href: "/blockchain/blocks", label: "Blocks" },
          { href: "/blockchain/transactions", label: "Transactions" },
          { href: "/blockchain/transfers", label: "Transfers" },
          { href: "/blockchain/accounts", label: "Accounts" },
          { href: "/blockchain/contracts", label: "Contracts" },
        ]}
        index={0}
        isDropdownOpen={openDropdownIndex === 0} 
        toggleDropdown={() => toggleDropdown(0)} 
      />
       <MobileNavLink
       link='/tokens'
        label="Tokens"
        hasDropdown={true}
        dropdownItems={[
          { href: "/tokens/pox", label: "POX" },
          { href: "/tokens", label: "Others" },
        ]}
        index={1}
        isDropdownOpen={openDropdownIndex === 1}
        toggleDropdown={() => toggleDropdown(1)}
      />
      <MobileNavLink
        label="Data"
        hasDropdown={true}
        dropdownItems={[
          { href: "#", label: "POX Supply" },
          { href: "#", label: "Rankings" },
        ]}
        index={2}
        isDropdownOpen={openDropdownIndex === 2}
        toggleDropdown={() => toggleDropdown(2)}
      />
      <MobileNavLink
        label="Governance"
        hasDropdown={true}
        dropdownItems={[
          { href: "/governance/superrepresentatives", label: "Super Representatives" },
          { href: "/governance/votes", label: "Votes" },
          { href: "/governance/poxstakinggovernance", label: "POX Staking Governance" },
          { href: "/governance/parameterandproposal", label: "Parameters & Proposals" },
        ]}
        index={3}
        isDropdownOpen={openDropdownIndex === 3}
        toggleDropdown={() => toggleDropdown(3)}
      />
      <MobileNavLink
        label="More"
        hasDropdown={true}
        dropdownItems={[
          { href: "/more/contractsdeployment", label: "Contracts Deployment" },
          { href: "/more/contractsverification", label: "Contracts Verification" },
          // { href: "/more/prc20tokendeployment", label: "PRC20 Token Deployment" },
          { href: "/more/encodingconverter", label: "Encoding Converter" },
          { href: "/more/broadcasttransaction", label: "Broadcast Transaction" },
          { href: "/more/suspiciouswalletslist", label: "Suspicious Wallets List" },
        ]}
        index={4}
        isDropdownOpen={openDropdownIndex ===4}
        toggleDropdown={() => toggleDropdown(4)}
      />

       <div className="flex flex-row items-center justify-center">
          <div className="flex items-center lg:space-x-2 xl:space-x-4">
            {/* Connect Wallet Button */}
            <button
            disabled={isWalletConnected}
            onClick={handleConnectWallet}
             className="border-[#2e7217] bg-[#131b16] border-[1px] cursor-pointer hover:bg-[#27211d] text-white py-2 px-4 rounded-3xl flex items-center space-x-2 transition-colors duration-200">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="#73E74D"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 12a2.25 2.25 0 0 0-2.25-2.25H15a3 3 0 1 1-6 0H5.25A2.25 2.25 0 0 0 3 12m18 0v6a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 18v-6m18 0V9M3 12V9m18 0a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 9m18 0V6a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 6v3"
                />
              </svg>
              <span className="text-[#73E74D] whitespace-nowrap">{isWalletConnecting? <Loader/> :
               isWalletConnected ? walletAddress?.walletAddress.slice(0, 5)+"..."+walletAddress?.walletAddress.slice(-5) : "Connect Wallet"}</span>
            </button>
          </div>
        </div>
    </div>
    </>
  )}
      </div>

    </div>
  );
};

export default Navbar;
