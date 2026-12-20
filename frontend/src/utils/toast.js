import { toast } from "react-toastify";

// ======================================================
// CENTRALIZED TOAST STYLING
// ======================================================

const baseOptions = {
  position: "bottom-center",
  hideProgressBar: false,
  theme: "dark",
  autoClose: 5000,
  closeOnClick: true,
  pauseOnHover: true,
  pauseOnFocusLoss: true,
  draggable: "touch",
  draggableDirection: "x",
};

// ======================================================
// BILINGUAL TOAST CONTENT
// ======================================================

const toastContent = {
  en: {
    error: "Something went wrong. Please try again.",
    success: "Operation completed successfully.",
    info: "Please check the information.",
  },

  hi: {
    error: "कुछ गलत हो गया। कृपया पुनः प्रयास करें।",
    success: "कार्य सफलतापूर्वक पूरा हुआ।",
    info: "कृपया जानकारी की जाँच करें।",
  },
};

// ======================================================
// GET TRANSLATED MESSAGE
// ======================================================

const getToastMessage = (message, type, language = "hi") => {
  const t = toastContent[language] || toastContent.hi;

  return message || t[type];
};

const replaceCurrentToast = () => {
  toast.dismiss();
  toast.clearWaitingQueue();
};

// ======================================================
// ERROR TOAST
// ======================================================

export const toastError = (message, language = "hi") => {
  replaceCurrentToast();
  return toast.error(getToastMessage(message, "error", language), {
    ...baseOptions,
    icon: "⚠️",
  });
};

// ======================================================
// SUCCESS TOAST
// ======================================================

export const toastSuccess = (message, language = "hi") => {
  replaceCurrentToast();
  return toast.success(getToastMessage(message, "success", language), {
    ...baseOptions,
    icon: "✅",
  });
};

// ======================================================
// INFO TOAST
// ======================================================

export const toastInfo = (message, language = "hi") => {
  replaceCurrentToast();
  return toast.info(getToastMessage(message, "info", language), {
    ...baseOptions,
    icon: "ℹ️",
  });
};