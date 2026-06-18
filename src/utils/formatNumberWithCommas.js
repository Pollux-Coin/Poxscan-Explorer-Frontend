export const formatNumberWithCommas = (number, keepTrailingZeros) => {
  if (isNaN(number)) return '0'; // Handle invalid numbers gracefully

  // Convert the number to a fixed-point string
  const roundedNumber = Number(number).toFixed(6);

  // Split the integer and decimal parts
  const [integerPart, decimalPart] = roundedNumber.split('.');

  // Format the integer part with commas
  const formattedIntegerPart = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

  // Decide whether to include trailing zeros
  if (keepTrailingZeros) {
    return `${formattedIntegerPart}.${decimalPart}`; // Keep two decimal places
  } else {
    // Remove trailing zeros from the decimal part
    return Number(number).toLocaleString();
  }
};
