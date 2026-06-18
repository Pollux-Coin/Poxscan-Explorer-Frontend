import { useEffect, useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { useParams } from 'react-router-dom';
import { getCsvResourceApi, userHomeTokenDetailsDataApi } from '../apis/apiFunctions';
import { toast } from 'react-toastify';

const CSVReport = () => {
  const {address} = useParams();
  const [startDate, setStartDate] = useState(new Date('01-02-2024'));
  const [endDate, setEndDate] = useState(new Date());
  const [selectedOption, setSelectedOption] = useState('date');
  const [fromBlock, setFromBlock] = useState('');
  const [toBlock, setToBlock] = useState('');
  const [typeOptions, setTypeOptions] = useState([]);
  const [selectedType, setSelectedType] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isDownloading, setIsDownloading] = useState(false);

  const formatDate = (date) => {
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };
  

  const handleDownload = async() => {
if(isDownloading){
  toast.info("Please wait for the current download to finish.");
  return;
}
    if(!address){
      toast.error("Please enter a valid contract address.");
      return;
    }

    if (parseInt(fromBlock) >= parseInt(toBlock)) {
      toast.error("From Block should be less than To Block.");
      return;
    }

    if (parseInt(toBlock) - parseInt(fromBlock) > 10000) {
      toast.error("Block range should not exceed 10,000.");
      return;
    }

    if (startDate >= endDate) {
      toast.error("Start Date should be earlier than End Date.");
      return;
    }
try {
  setIsDownloading(true);
  const formattedStartDate = formatDate(startDate);
    const formattedEndDate = formatDate(endDate);

    const data = await getCsvResourceApi(selectedType, address, fromBlock, toBlock, formattedStartDate, formattedEndDate);

    if(data?.status!== 200){
      toast.error(data?.message || "No data found for the selected criteria.");
      return;
    }

      // Create a URL for the Blob data
      const urlBlob = window.URL.createObjectURL(data?.data);

      // Create an anchor element to trigger the download
      const link = document.createElement('a');
      link.href = urlBlob;
      link.setAttribute('download', `data-export-${Date.now()}.csv`); // Customize the filename
      document.body.appendChild(link); // Append the link to the body
      link.click(); // Programmatically click the link to trigger download
      link.remove(); // Clean up the link element after the download
  
      // Optionally revoke the URL object after download
      window.URL.revokeObjectURL(urlBlob);
} catch (error) {
  console.error('Error downloading CSV:', error);
}  finally {
  setIsDownloading(false);
}
  };

  const handleBlockInput = (value, setter) => {
    if (/^\d*$/.test(value)) {
      setter(value);
    }
  };

  const fetchTokenTypes = async () => {
    setIsLoading(true); // Start loader
    try {
      const res = await userHomeTokenDetailsDataApi(address);
      const tokens = res?.message || []; 
      const flatList = Array.isArray(tokens) ? tokens : [tokens];
      const customList = [...flatList, { symbol: 'POX' }]; 
      setTypeOptions(customList);
    } catch (error) {
      console.error('Failed to fetch token list:', error);
    } finally {
      setIsLoading(false); // End loader
    }
  };  

  useEffect(()=>{
    fetchTokenTypes();
  },[])

  const handleReset = () => {
    setStartDate(new Date('01-02-2024'));
    setEndDate(new Date());
    setSelectedOption('date');
    setFromBlock('');
    setToBlock('');
    setSelectedType('');
  };

  return (
    <div className='p-2'>
<div className="mx-0 md:mx-auto md:max-w-2xl bg-[#151515] border border-[#434343] rounded-3xl py-6 px-4 md:px-8 w-full my-14">
  <h2 className="text-xl md:text-2xl font-bold mb-6 text-[#37B334]">Download Data (CSV Export)</h2>

  <div className="mb-5">
    <label className="block text-sm font-medium mb-1 text-white">Select export type</label>
    {isLoading ? (
      <div className="text-sm text-gray-400">Loading types...</div>
    ) : (
      <select
        className="w-full p-2 border rounded-md bg-black/50 text-white border-[#37B334] focus:outline-none focus:ring-2 focus:ring-[#37B334]"
        value={selectedType}
        onChange={(e) => setSelectedType(e.target.value)}
      >
        <option value="">All</option>
        {typeOptions.map((item, index) => (
          <option key={index} value={item.symbol}>
            {item.symbol}
          </option>
        ))}
      </select>
    )}
  </div>

  <div className="mb-5">
    <label className="block text-sm font-medium mb-1 text-white">Address *</label>
    <input
      type="text"
      defaultValue={address}
      readOnly
      className="w-full p-2 border rounded-md bg-black/50 text-white border-[#37B334]"
    />
  </div>

  <div className="mb-5">
    <label className="block text-sm font-medium mb-1 text-white">Choose download option:</label>
    <div className="flex items-center space-x-6">
      <label className="flex items-center text-white">
        <input
          type="radio"
          name="option"
          checked={selectedOption === 'date'}
          onChange={() => setSelectedOption('date')}
          className="mr-2 accent-[#37B334]"
        />
        Date
      </label>
      <label className="flex items-center text-white">
        <input
          type="radio"
          name="option"
          checked={selectedOption === 'block'}
          onChange={() => setSelectedOption('block')}
          className="mr-2 accent-[#37B334]"
        />
        Block Number
      </label>
    </div>
  </div>

  {selectedOption === 'date' && (
    <div className="flex gap-4 mb-5">
      <div className="flex-1">
        <label className="block text-sm font-medium mb-1 text-white">Start Date *</label>
        <DatePicker
          selected={startDate}
          onChange={(date) => setStartDate(date)}
          className="w-full p-2 border rounded-md bg-black/50 text-white border-[#37B334]"
          dateFormat="dd/MM/yyyy"
          minDate={new Date(2024, 1, 1)}
          maxDate={new Date()}
        />
      </div>
      <div className="flex-1">
        <label className="block text-sm font-medium mb-1 text-white">End Date *</label>
        <DatePicker
          selected={endDate}
          onChange={(date) => setEndDate(date)}
          className="w-full p-2 border rounded-md bg-black/50 text-white border-[#37B334]"
          dateFormat="dd/MM/yyyy"
          minDate={startDate}
          maxDate={new Date()}
        />
      </div>
    </div>
  )}

  {selectedOption === 'block' && (
    <div className="flex gap-4 mb-5">
      <div className="flex-1">
        <label className="block text-sm font-medium mb-1 text-white">From Block *</label>
        <input
          type="text"
          value={fromBlock}
          onChange={(e) => handleBlockInput(e.target.value, setFromBlock)}
          className="w-full p-2 border rounded-md bg-black/50 text-white border-[#37B334]"
          placeholder="Enter block number"
        />
      </div>
      <div className="flex-1">
        <label className="block text-sm font-medium mb-1 text-white">To Block *</label>
        <input
          type="text"
          value={toBlock}
          onChange={(e) => handleBlockInput(e.target.value, setToBlock)}
          className="w-full p-2 border rounded-md bg-black/50 text-white border-[#37B334]"
          placeholder="Enter block number"
        />
      </div>
    </div>
  )}

  <p className="text-sm text-gray-300 mb-6 italic">
    ⚠ Only the earliest 5,000 records within the selected range will be exported
  </p>

  <div className="flex gap-4">
    <button
      onClick={handleDownload}
      className="bg-gradient-to-r from-[#37B334] to-[#9BE15D] text-black px-6 py-2 rounded-md font-semibold shadow-lg hover:opacity-90 transition"
    >
     {isDownloading ? 'Downloading...' : 'Download'}
    </button>
    <button
      onClick={handleReset}
      className="px-6 py-2 rounded-md border border-white/30 text-white bg-white/10 hover:bg-white/20 transition"
    >
      Reset
    </button>
  </div>
</div>
</div>
  );
};

export default CSVReport;
