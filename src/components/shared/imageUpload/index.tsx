import React, { useRef } from "react";
import { Avatar, Box, IconButton } from "@mui/material";
import { LuImagePlus } from "react-icons/lu";
import { Edit } from "@mui/icons-material";

export const acceptedImageTypes = {
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    png: "image/png",
    // gif: "image/gif",
    // bmp: "image/bmp",
    svg: "image/svg+xml",
};

const ImageUpload = ({ onFileChange, selectedFile }: any) => {
    const fileInputRef: any = useRef();

    const handleIconClick = () => {
        fileInputRef.current?.click();
    };
    console.log("value", selectedFile);
    return (
        <>
            <Box
                sx={{
                    position: "relative",
                    height: "200px",
                    width: "200px",
                }}
            >
                <input
                    type="file"
                    ref={fileInputRef}
                    accept={Object.values(acceptedImageTypes).join(",")}
                    value={""}
                    onChange={onFileChange}
                    style={{ display: "none" }}
                    id="file-input"
                />
                <label htmlFor="file-input" style={{ width: "100%", height: "100%" }}>
                    {selectedFile ? (
                        <Avatar
                            src={typeof selectedFile === "string" ? selectedFile : URL.createObjectURL(selectedFile)}
                            sx={{ width: "100%", height: "100%", borderRadius: 2 }}
                            variant="square"
                        />
                    ) : (
                        <Box
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                width: "100%",
                                height: "100%",
                                border: `2px solid #00000033`,
                                borderRadius: 2,
                                bgcolor: "#F8FAFC",
                            }}
                        >
                            <LuImagePlus fontSize={"3rem"} style={{ opacity: 0.5 }} />
                        </Box>
                    )}
                </label>
                <IconButton
                    size="small"
                    onClick={handleIconClick}
                    sx={{
                        position: "absolute",
                        bottom: "-12px",
                        right: "-12px",
                        boxShadow: 1,
                    }}
                >
                    <Edit />
                </IconButton>
            </Box>
        </>
    );
};

export default ImageUpload;
