import { Link } from "react-router-dom";

const TotalAssets = ({ data }) => {
  return (
    <div
      className="bg-[#151515] border border-[#434343] rounded-3xl py-6 px-4 w-full"
      style={{
        background: "radial-gradient(at center, #0F180F, #0F0F0F)",
      }}
    >
      {/* Header Row */}
      <div className="grid grid-cols-4 gap-4 text-sm font-semibold text-[#A3A3A3] bg-[#222222] rounded-xl px-6 py-3">
        <p className="text-left">Name</p>
        <p className="text-center">Symbol</p>
        <p className="text-center">Price</p>
        <p className="text-center">Balance</p>
      </div>

      {/* Token Rows */}
      <div className="mt-4 space-y-3">
        {data.message.length === 0 ? (
          <div className="text-center text-[#888] py-10 text-base font-medium">
            No data found.
          </div>
        ) : (
          data.message.map((token, index) => (
            <div
              key={index}
              className={`grid grid-cols-4 gap-4 text-sm text-white bg-opacity-85 px-6 py-4 rounded-xl hover:shadow-lg hover:bg-[#222222] transition-all border-b ${
                index === data.message.length - 1
                  ? "border-none pb-0"
                  : "border-[#37dd0027]"
              }`}
            >
              <Link to={`https://poxscan.io/tokendetails/${token?.contractAddress}`} className="flex items-center gap-4">
                <img
                  src={token.logo}
                  alt={token.name}
                  className="w-9 h-9 rounded-full object-cover"
                />
                <p className="text-white truncate">{token.name}</p>
              </Link>
              <Link to={`https://poxscan.io/tokendetails/${token?.contractAddress}`} className="flex items-center justify-center">{token.symbol}</Link>
              <div className="flex items-center justify-center">
                {token.price !== "0" ? `$${token.price}` : "0.00"}
              </div>
              <div className="flex items-center justify-center">{token.balance}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TotalAssets;
