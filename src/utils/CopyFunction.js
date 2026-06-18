import { toast } from "react-toastify";

export const copyToClipboard = (text, successMessage, errorMessage) => {
  if (!text) {
    toast.error("No text to copy!");
    return;
  }

  navigator.clipboard
    .writeText(text)
    .then(() => {
      // Show success toast
      toast.success(successMessage || "Copied successfully!");
    })
    .catch((error) => {
      // Show error toast if copy failed
      toast.error(errorMessage || "Failed to copy text!");
      console.error("Error copying text: ", error);
    });
};
