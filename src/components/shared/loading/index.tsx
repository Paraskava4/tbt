import React from "react";
import { Box, CircularProgress } from "@mui/material";

const LoadingOverlay = ({ isLoading }: { isLoading: boolean }) => {
    if (!isLoading) return null;

    return (
        <Box
            sx={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100vw",
                height: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "rgba(255, 255, 255, 0.8)",
                zIndex: 9999, // Ensure it's above other content
            }}
        >
            <CircularProgress />
        </Box>
    );
};

export default LoadingOverlay;
