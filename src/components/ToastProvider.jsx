"use client";

import { Toaster } from "react-hot-toast";

export default function ToastProvider() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 4000,
        style: {
          borderRadius: "12px",
          background: "#092C5C",
          color: "#FFFFFF",
          fontSize: "14px",
        },
        success: {
          iconTheme: {
            primary: "#F5A000",
            secondary: "#092C5C",
          },
        },
        error: {
          style: {
            background: "#991B1B",
            color: "#FFFFFF",
          },
        },
      }}
    />
  );
}
