import ReactPaginate from "react-paginate";
import { useMemo, useCallback, useState } from "react";
import debounce from "lodash.debounce";
import { toast } from "react-toastify";

const Pagination = ({ totalRecords, setPageNo, currentMintTrxPage }) => {
  const [goToPage, setGoToPage] = useState("");
  const [activePage, setActivePage] = useState(currentMintTrxPage);
  const totalPages = useMemo(() => Math.ceil(totalRecords / 1), [totalRecords]);

  const debouncedSetPageNo = useCallback(
    debounce((page) => {
      setPageNo(page);
    }, 300),
    [setPageNo]
  );

  const handlePageClick = (data) => {
    const selectedPage = data.selected + 1;
    setActivePage(selectedPage);
    debouncedSetPageNo(selectedPage);
  };

  const handleGoToPageChange = (event) => {
    const value = event.target.value;
    if (/^\d*$/.test(value)) {
      setGoToPage(value);
    }
  };

  const handleGoToPageSubmit = () => {
    const page = Number(goToPage);
    if (page >= 1 && page <= totalPages) {
      setActivePage(page);
      setPageNo(page);
    } else {
      toast.error(`Please enter a valid page number between 1 and ${totalPages}.`);
    }
  };

  return (
    <nav
      className="flex flex-col md:flex-row items-center justify-between md:justify-center gap-4 py-4"
      aria-label="Pagination"
    >
      <ReactPaginate
        previousLabel={
          <svg
            className="shrink-0 w-5 h-5"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m15 18-6-6 6-6"></path>
          </svg>
        }
        nextLabel={
          <svg
            className="shrink-0 w-5 h-5"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m9 18 6-6-6-6"></path>
          </svg>
        }
        breakLabel="..."
        breakClassName="min-h-[38px] min-w-[38px] flex justify-center items-center py-2 text-sm text-gray-800 dark:text-white tracking-wide"
        pageCount={totalPages}
        marginPagesDisplayed={1}
        pageRangeDisplayed={3}
        onPageChange={handlePageClick}
        containerClassName="flex flex-wrap justify-center gap-2"
        pageClassName="min-h-[38px] min-w-[38px] flex justify-center items-center py-2 px-3 text-sm rounded-lg"
        pageLinkClassName="text-gray-800 hover:bg-gray-100 focus:bg-gray-100 dark:text-white dark:hover:bg-white/10 dark:focus:bg-white/10"
        previousClassName="min-h-[38px] min-w-[38px] py-2 px-2.5 flex justify-center items-center text-sm rounded-lg text-gray-800 hover:bg-gray-100 focus:outline-none dark:text-white dark:hover:bg-white/10"
        nextClassName="min-h-[38px] min-w-[38px] py-2 px-2.5 flex justify-center items-center text-sm rounded-lg text-gray-800 hover:bg-gray-100 focus:outline-none dark:text-white dark:hover:bg-white/10"
        activeClassName="bg-gray-200 text-gray-800 focus:bg-gray-300 dark:bg-neutral-600 dark:text-white dark:focus:bg-neutral-500"
        disabledClassName="opacity-50 pointer-events-none"
        initialPage={currentMintTrxPage - 1}
        forcePage={activePage - 1}
      />
      <div className="flex flex-wrap items-center justify-center gap-2">
        <input
          type="text"
          value={goToPage}
          onChange={handleGoToPageChange}
          placeholder="Go to page"
          className="w-24 px-3 py-2 text-sm text-black border rounded-lg focus:outline-none focus:ring-1 focus:ring-green-300"
        />
        <button
          onClick={handleGoToPageSubmit}
          className="px-4 py-2 text-sm text-white bg-green-600 rounded-lg hover:bg-green-700 focus:outline-none focus:ring-1 focus:ring-green-300"
        >
          Go
        </button>
      </div>
    </nav>
  );
};

export default Pagination;
