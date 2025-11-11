import React, { useEffect, useRef } from "react";
import SignatureCanvas from "@t_armstrong24/react-signature-canvas";
import { Box, Button } from "@mui/material";
import { Controller } from "react-hook-form";

import { useI18n } from "@/utils/hooks/useI18n";
import { Label } from ".";

const SignatureField = ({ control, name, value, setValue, title }: any) => {
    const sigCanvasRef = useRef<any>(null); // Reference for SignatureCanvas
    const { t } = useI18n();

    // Safely load signature from value if available
    useEffect(() => {
        if (value && sigCanvasRef.current) {
            sigCanvasRef.current.fromDataURL(value); // Load the existing signature
        }
    }, [value]);

    const handleEnd = (onChangeValue: any) => {
        if (sigCanvasRef.current) {
            const signatureDataURL = sigCanvasRef.current.toDataURL(); // Safely access signature data
            onChangeValue(signatureDataURL);
        }
    };

    const clearSignature = (onChange: any) => {
        if (sigCanvasRef.current) {
            sigCanvasRef.current.clear(); // Safely clear the canvas
            onChange(""); // Update form value to an empty string
        }
    };

    return (
        <>
            <Box display={"flex"} gap={2} justifyContent={"space-between"}>
                <Label title={t("documentToolboxTalk.step1.signature")} sx={{ fontWeight: "700", color: "#000" }} />
                <Button
                    onClick={() => {
                        clearSignature(setValue.bind(null, name));
                    }}
                    color="secondary"
                    sx={{ p: 0, m: 0 }}
                >
                    {t("signatureComponent.clear")}
                </Button>
            </Box>
            <Controller
                control={control}
                name={name}
                defaultValue={value || ""}
                render={({ field: { onChange } }) => (
                    <Box width="100%" maxWidth="100%">
                        {/* <SignatureCanvas
                            ref={sigCanvasRef}
                            penColor="#000"
                            onEnd={() => handleEnd(onChange)}
                            canvasProps={{
                                width: 500,
                                height: 200,
                                className: "sigCanvas",
                                style: { backgroundColor: "transparent", backgroundImage: "none" }, // Ensure background is transparent
                            }}
                        /> */}
                        <SignatureCanvas
                            ref={sigCanvasRef}
                            penColor="#000"
                            onEnd={() => handleEnd(onChange)}
                            canvasProps={{
                                width: undefined,
                                height: 200,
                                className: "sigCanvas",
                                style: {
                                    width: "100%",
                                    height: "auto",
                                    // border: "1px solid #ccc",
                                    borderRadius: "4px",
                                    backgroundColor: "transparent",
                                    backgroundImage: "none",
                                },
                            }}
                        />
                    </Box>
                )}
            />
        </>
    );
};

export default SignatureField;
