import React, { useRef } from "react";
import { Box } from "@mui/material";
import { Provider } from "react-redux";
import "react-toastify/dist/ReactToastify.css";
import { AppStore, makeStore } from "@/redux/store";
import { ToastContainer } from "react-toastify";

interface Props {
    /**
     * Injected by the documentation to work in an iframe.
     * Remove this when copying and pasting into your project.
     */
    children?: any;
    window?: () => Window;
}

const Authentication = ({ children }: Props) => {
    const storeRef = useRef<AppStore | null>(null);
    if (!storeRef.current) {
        storeRef.current = makeStore;
    }
    return (
        <Provider store={storeRef.current}>
            <>{children}</>
            <ToastContainer newestOnTop={true} autoClose={2500} />
        </Provider>
    );
};

export default Authentication;
