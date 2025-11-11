"use client";

import { showErrorToast, showSuccessToast } from "../constants/api/toast";


const isSuccess: any = (response: any, msg: any) => {
    const message = msg || response?.message || response?.data?.message || "Success Full";

    if (isStatusInclude(response?.status || response?.data?.status) && !response?.error) {
        showSuccessToast(message);
        return response;
    } else if (isStatusIncludeError(response?.status || response?.data?.status) && !response?.error) {
        showErrorToast(message);
        return response;
    }
};

export const isStatusInclude = (status: any) => [200, 201, 202, "success", "Success"].includes(status);
export const isStatusIncludeError = (status: any) => [400, 404, "fail", "Fail", 500, "error"].includes(status);

export default isSuccess;
