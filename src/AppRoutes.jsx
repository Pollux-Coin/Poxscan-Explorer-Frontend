import { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
import Skeleton3 from "./components/ShimmerEffect/Skeleton3";
import CSVReport from "./components/CSVReport";
import SuspiciousWalletList from "./pages/More/SuspiciousWalletList";

const Home = lazy(() => import("./pages/Home/Home"));
const TransactionDetails = lazy(() => import("./components/TransactionDetails"));
const Node = lazy(() => import("./pages/Blockchain/Node"));
const Blocks = lazy(() => import("./pages/Blockchain/Blocks/Blocks"));
const Transactions = lazy(() => import("./pages/Blockchain/Transactions/Transactions"));
const Transfers = lazy(() => import("./pages/Blockchain/Transfers/Transfers"));
const Contracts = lazy(() => import("./pages/Blockchain/Contracts/Contracts"));
const BlockDetails = lazy(() => import("./components/BlockDetails"));
const Accounts = lazy(() => import("./pages/Blockchain/Accounts/Accounts"));
const Tokens = lazy(() => import("./pages/Tokens/Tokens"));
const TokenDetails = lazy(() => import("./components/Tokens/TokenDetails"));
const SuperRepresentatives = lazy(() => import("./pages/Governance/SuperRepresentatives/SuperRepresentatives"));
const Votes = lazy(() => import("./pages/Governance/Votes/Votes"));
const PoxStakingGovernance = lazy(() => import("./pages/Governance/PoxStakingGovernance/PoxStakingGovernance"));
const ParameterAndProposal = lazy(() => import("./pages/Governance/ParameterAndProposal/ParameterAndProposal"));
const ContractsDeployment = lazy(() => import("./pages/More/ContractsDeployment"));
const BroadcastTransaction = lazy(() => import("./pages/More/BroadcastTransaction"));
const ContractsVerification = lazy(() => import("./pages/More/ContractsVerification"));
const EncodingConverter = lazy(() => import("./pages/More/EncodingConverter/EncodingConverter"));
const PRC20TokenDeployment = lazy(() => import("./pages/More/PRC20TokenDeployment"));
const AccountType = lazy(() => import("./components/addressDetails/AddressType"));
const PageNotFound = lazy(() => import("./pages/PageNotFound"));
const PoxNative = lazy(() => import("./pages/Tokens/PoxNative"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsOfService = lazy(() => import("./pages/TermsOfService"));
const SupportPage = lazy(() => import("./pages/Support"));
const TooManyRequest = lazy(() => import("./pages/TooManyRequest"));
const StakeResources = lazy(() => import("./pages/Governance/PoxStakingGovernance/StakeLayout"));

const AppRoutes = () => {
  return (
    <Suspense fallback={<div className="text-white text-center mt-10 min-h-screen"><Skeleton3/></div>}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/transactiondetails/:id" element={<TransactionDetails />} />
        <Route path="/blockchain/node" element={<Node />} />
        <Route path="/blockchain/blocks" element={<Blocks />} />
        <Route path="/blockchain/accounts" element={<Accounts />} />
        <Route path="/blockchain/transactions" element={<Transactions />} />
        <Route path="/blockchain/transfers" element={<Transfers />} />
        <Route path="/blockchain/contracts" element={<Contracts />} />
        <Route path="/blockchain/block/blockdetails/:id" element={<BlockDetails />} />
        <Route path="/address-account/:id" element={<AccountType />} />   
        <Route path="/tokens" element={<Tokens />} />
        <Route path="/tokendetails/:id" element={<TokenDetails />} />
        <Route path="/governance/superrepresentatives" element={<SuperRepresentatives />} />
        <Route path="/governance/votes" element={<Votes />} />
        <Route path="/governance/poxstakinggovernance" element={<PoxStakingGovernance />} />
        <Route path="/governance/parameterandproposal" element={<ParameterAndProposal />} />
        <Route path="/more/contractsdeployment" element={<ContractsDeployment />} />
        <Route path="/more/broadcasttransaction" element={<BroadcastTransaction />} />
        <Route path="/more/contractsverification" element={<ContractsVerification />} />
        <Route path="/more/encodingconverter" element={<EncodingConverter />} />
        <Route path="/more/prc20tokendeployment" element={<PRC20TokenDeployment />} />
        <Route path="/more/suspiciouswalletslist" element={<SuspiciousWalletList />} />
        <Route path="/tokens/pox" element={<PoxNative />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-of-service" element={<TermsOfService />} />
        <Route path="/support" element={<SupportPage />} />
        <Route path="/exportdata/:address" element={<CSVReport />} />
        <Route path="*" element={<PageNotFound />} />
        <Route path="/too-many-request" element={<TooManyRequest />} />
        <Route path="/stake-resources" element={<StakeResources />} />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
