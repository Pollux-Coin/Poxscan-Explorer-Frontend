export function formatNumberAbbreviation(num) {
  if (typeof num !== "number") {
    throw new Error("The input must be a number.");
  }

  if (num >= 1_000_000_000) {
    return (Math.floor(num / 100_000_000) / 10).toFixed(2).replace(/\.0$/, "") + "B";
  } else if (num >= 1_000_000) {
    return (Math.floor(num / 100_000) / 10).toFixed(2).replace(/\.0$/, "") + "M";
  } else if (num >= 1_000) {
    return (Math.floor(num / 100) / 10).toFixed(2).replace(/\.0$/, "") + "K";
  } else {
    return num.toString();
  }
}
