import { useState, useEffect } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import Search from "../../components/Search";
import Loader from "../../components/Loader";
import {
  getBlockedWalletListApi,
  filterBlockedWalletByAddressApi,
} from "../../apis/apiFunctions";

const ITEMS_PER_PAGE = 20;
const SEARCH_DEBOUNCE_MS = 400;

const isFullAddress = (value) => /^P[1-9A-HJ-NP-Za-km-z]{33}$/.test(value.trim());

const formatDate = (iso) => {
  if (!iso) return "—";
  return new Date(iso).toLocaleString();
};

const SuspiciousWalletList = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [copied, setCopied] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchTerm.trim()), SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const { data, isLoading, isError, isFetching } = useQuery({
    queryKey: ["blockedWalletList", currentPage, debouncedSearch],
    queryFn: () =>
      getBlockedWalletListApi({
        page: currentPage,
        limit: ITEMS_PER_PAGE,
        address: debouncedSearch || undefined,
      }),
    placeholderData: keepPreviousData,
  });

  const { data: lookupData, isFetching: isLookupFetching } = useQuery({
    queryKey: ["blockedWalletLookup", debouncedSearch],
    queryFn: () => filterBlockedWalletByAddressApi(debouncedSearch),
    enabled: isFullAddress(debouncedSearch),
  });

  const wallets = data?.data ?? [];
  const pagination = data?.pagination;
  const totalPages = pagination?.totalPages ?? 1;
  const totalCount = pagination?.totalCount ?? wallets.length;
  const lookup = lookupData?.data;

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleCopy = (address) => {
    navigator.clipboard.writeText(address);
    setCopied(address);
    setTimeout(() => setCopied(null), 1500);
  };

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  const getPageNumbers = () => {
    if (totalPages <= 5) return Array.from({ length: totalPages }, (_, i) => i + 1);
    if (currentPage <= 3) return [1, 2, 3, 4, 5];
    if (currentPage >= totalPages - 2)
      return [totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    return [currentPage - 2, currentPage - 1, currentPage, currentPage + 1, currentPage + 2];
  };

  const showLookupCard = isFullAddress(debouncedSearch) && lookup;

  return (
    <div className="px-4 pb-10">
      {/* Global Search Bar */}
      <div className="w-full flex items-center justify-center">
        <div className="w-full max-w-4xl">
          <Search />
        </div>
      </div>

      {/* Hero Banner */}
      <div
        className="rounded-3xl py-7 px-6 sm:px-9 my-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-0 sm:space-x-10"
        style={{
          background:
            "linear-gradient(90deg, #090909 -13.43%, #3d0000 65.03%, #080808 112.34%)",
        }}
      >
        <div className="flex items-center justify-center w-14 h-14 rounded-full bg-red-900/40 shrink-0">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-8 h-8 text-red-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.8}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v3m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"
            />
          </svg>
        </div>
        <div>
          <p className="text-white font-semibold text-lg pb-1">
            Suspicious Wallet List
          </p>
          <p className="text-white/60 text-sm leading-relaxed">
            The following addresses have been flagged as suspicious on the
            POLLUX network.
          </p>
        </div>
      </div>

      {/* Filter / Stats Row */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <p className="text-white/50 text-sm">
          {isLoading
            ? "Loading..."
            : `${totalCount.toLocaleString()} suspicious wallet${totalCount !== 1 ? "s" : ""} found`}
        </p>
        <input
          type="text"
          placeholder="Search by exact address..."
          value={searchTerm}
          onChange={handleSearch}
          className="bg-[#1a1a1a] border border-[#434343] rounded-xl px-4 py-2 text-white text-sm outline-none focus:border-red-600 transition-colors w-full sm:w-72"
        />
      </div>

      {/* Address Lookup Result */}
      {showLookupCard && (
        <div className="mb-4 bg-[#151515] border border-[#434343] rounded-2xl px-5 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="min-w-0">
              <p className="text-white/40 text-xs mb-1">Address lookup</p>
              <Link
                to={`/address-account/${lookup.address}`}
                className="text-red-400 hover:text-red-300 text-sm font-mono break-all transition-colors"
              >
                {lookup.address}
              </Link>
            </div>
            <span
              className={`shrink-0 self-start sm:self-center px-3 py-1 rounded-full text-xs font-medium ${
                lookup.isBlocked
                  ? "bg-red-900/50 text-red-300 border border-red-700/50"
                  : "bg-green-900/30 text-green-400 border border-green-700/40"
              }`}
            >
              {lookup.isBlocked ? "Blocked" : "Not blocked"}
            </span>
          </div>
          {lookup.isBlocked && (
            <div className="mt-3 pt-3 border-t border-[#2a2a2a] grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
              <p className="text-white/50">
                Reason:{" "}
                <span className="text-white/80">{lookup.reason || "—"}</span>
              </p>
              <p className="text-white/50">
                Blocked at:{" "}
                <span className="text-white/80">{formatDate(lookup.blockedAt)}</span>
              </p>
            </div>
          )}
          {isLookupFetching && (
            <p className="text-white/30 text-xs mt-2">Updating lookup...</p>
          )}
        </div>
      )}

      {/* Table */}
      <div className="bg-[#151515] border border-[#434343] rounded-3xl overflow-hidden">
        {/* Table Header */}
        <div className="grid grid-cols-[3rem_1fr_auto] sm:grid-cols-[4rem_1fr_auto] items-center px-4 sm:px-6 py-3 border-b border-[#2a2a2a]">
          <span className="text-white/40 text-xs font-medium">#</span>
          <span className="text-white/40 text-xs font-medium">Wallet Address</span>
          <span className="text-white/40 text-xs font-medium text-right">Action</span>
        </div>

        {/* Body */}
        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader />
          </div>
        ) : isError ? (
          <div className="flex items-center justify-center py-20">
            <p className="text-red-400 text-sm">Failed to load data. Please try again.</p>
          </div>
        ) : wallets.length === 0 ? (
          <div className="flex items-center justify-center py-20">
            <p className="text-white/40 text-sm">No wallets found.</p>
          </div>
        ) : (
          <div className={`divide-y divide-[#2a2a2a] ${isFetching ? "opacity-60" : ""}`}>
            {wallets.map((address, idx) => {
              const globalIdx = (currentPage - 1) * ITEMS_PER_PAGE + idx + 1;
              const isCopied = copied === address;
              return (
                <div
                  key={address + idx}
                  className="grid grid-cols-[3rem_1fr_auto] sm:grid-cols-[4rem_1fr_auto] items-center px-4 sm:px-6 py-3 hover:bg-white/[0.03] transition-colors"
                >
                  {/* Index */}
                  <span className="text-white/30 text-xs">{globalIdx}</span>

                  {/* Address */}
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-2 h-2 rounded-full bg-red-500 shrink-0" />
                    <Link
                      to={`/address-account/${address}`}
                      className="text-red-400 hover:text-red-300 text-xs sm:text-sm font-mono truncate transition-colors"
                    >
                      <span className="hidden sm:inline">{address}</span>
                      <span className="inline sm:hidden">
                        {address.slice(0, 10)}...{address.slice(-6)}
                      </span>
                    </Link>
                  </div>

                  {/* Copy Button */}
                  <button
                    onClick={() => handleCopy(address)}
                    title="Copy address"
                    className="ml-2 text-white/30 hover:text-white/70 transition-colors shrink-0"
                  >
                    {isCopied ? (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-4 h-4 text-green-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={1.8}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-4 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                        />
                      </svg>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Pagination */}
      {!isLoading && totalPages > 1 && (
        <div className="flex items-center justify-center gap-1 mt-6 flex-wrap">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-3 py-1.5 rounded-lg text-sm text-white/50 hover:text-white hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            ‹ Prev
          </button>

          {getPageNumbers().map((page) => (
            <button
              key={page}
              onClick={() => handlePageChange(page)}
              className={`w-8 h-8 rounded-lg text-sm font-medium transition-all ${
                page === currentPage
                  ? "bg-red-600 text-white"
                  : "text-white/50 hover:text-white hover:bg-white/10"
              }`}
            >
              {page}
            </button>
          ))}

          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-3 py-1.5 rounded-lg text-sm text-white/50 hover:text-white hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            Next ›
          </button>
        </div>
      )}
    </div>
  );
};

export default SuspiciousWalletList;
