"use client";
import { toast } from "react-toastify";

export const showToast = (message: any, options = {}) => {
    toast(message, options);
};

export const showSuccessToast = (message: any) => {
    showToast(message, { type: "success" });
};

export const showErrorToast = (message: any) => {
    showToast(message, { type: "error" });
};
export const showWarnToast = (message: any) => {
    toast.warn(message);
};
