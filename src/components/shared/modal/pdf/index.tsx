import React, { useRef, useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Box, Button, Slide, Typography, CircularProgress } from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import { pdf, Font, Document, Page, Text, View, StyleSheet, Image as PdfImage } from "@react-pdf/renderer";

import CommonModal from "@/components/commonModal/commonModal";
import { actions } from "@/redux/store";
import ToolboxTalksLogoOrange from "@/assets/ToolboxTalksLogoOrange.png";
import { TransitionProps } from "@mui/material/transitions";
import { DateFormatterOpp } from "../../dateformat";

// Register fonts with working URLs
Font.register({
    family: "Helvetica",
    src: "https://fonts.gstatic.com/s/helveticaneue/v70/1Ptsg8zYS_SKggPNyC0IT4ttDfA.ttf",
});

// Create styles
const styles = StyleSheet.create({
    page: {
        flexDirection: "column",
        backgroundColor: "#ffffff",
        padding: 25,
        fontFamily: "Helvetica",
        fontSize: 11,
        position: "relative",
        minHeight: "100%",
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
        marginBottom: 20,
    },
    logo: {
        width: 100,
        height: 40,
    },
    appInfo: {
        fontSize: 9,
        width: "50%",
        textAlign: "right",
        color: "#666",
    },
    section: {
        marginBottom: 15,
    },
    sectionTitle: {
        fontSize: 12,
        fontWeight: "bold",
        color: "#3b6c7c",
        marginBottom: 8,
        textTransform: "uppercase",
    },
    row: {
        flexDirection: "row",
        marginBottom: 6,
        alignItems: "center",
        minHeight: 16,
    },
    label: {
        fontSize: 11,
        fontWeight: "bold",
        color: "#000",
        width: 100,
        textAlign: "left",
    },
    content: {
        fontSize: 11,
        color: "#000",
        flex: 1,
        borderBottom: "1px solid #000",
        marginLeft: 10,
        paddingBottom: 2,
        minHeight: 12,
    },
    signatureLabel: {
        fontSize: 11,
        fontWeight: "bold",
        color: "#000",
        marginTop: 6,
        marginBottom: 3,
    },
    signatureImage: {
        width: 100,
        height: 40,
        marginTop: 3,
    },
    traineesGrid: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 8,
    },
    traineeItem: {
        width: "48%",
    },
    uploadedPhoto: {
        width: "40%",
        height: 80,
        marginTop: 6,
    },
    footer: {
        position: "absolute",
        bottom: 15,
        left: 25,
        right: 25,
        fontSize: 9,
        textAlign: "center",
        color: "#666",
        borderTop: "1px solid #ccc",
        paddingTop: 6,
    },
    mainContent: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 15,
    },
    leftColumn: {
        width: "48%",
    },
    rightColumn: {
        width: "48%",
    },
    contentWrapper: {
        flex: 1,
        marginBottom: 40, // Space for footer
    },
});

type Props = {};

const Transition = React.forwardRef(function Transition(props: TransitionProps & { children: React.ReactElement<any> }, ref: React.Ref<unknown>) {
    return <Slide direction="up" ref={ref} {...props} />;
});

const UnderlinedContent = ({ label, content }: { label: string; content: string }) => {
    return (
        <Box display="flex" mb={0.75} alignItems="center" minHeight="16px">
            <Box sx={{ textWrap: "nowrap", width: "100px" }}>
                <Typography
                    sx={{
                        fontWeight: "bold",
                        color: "#000",
                        fontSize: "11px",
                        textAlign: "left",
                    }}
                >
                    {label}:
                </Typography>
            </Box>
            <Box borderBottom="1px solid #000" sx={{ width: "100%", ml: 1.25, pb: 0.25 }}>
                <Typography sx={{ fontSize: "11px", color: "#000" }}>{content}</Typography>
            </Box>
        </Box>
    );
};

const PdfGenerator = (props: Props) => {
    const dispatch = useDispatch();
    const pdfRef = useRef<HTMLDivElement>(null);
    const [isLoading, setIsLoading] = useState(false);
    const { open, data } = useSelector((state: any) => state?.modal?.pdfGenerator);
    const TOOLBOX_TALK = JSON.parse(localStorage.getItem("TOOLBOX_TALK") || "{}");

    const handleClose = () => {
        dispatch(actions.modal.closePdfGenerator());
    };

    // Helper function to convert blob URLs to base64
    const blobToBase64 = async (blobUrl: string): Promise<string> => {
        try {
            const response = await fetch(blobUrl);
            const blob = await response.blob();
            return new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onloadend = () => resolve(reader.result as string);
                reader.onerror = reject;
                reader.readAsDataURL(blob);
            });
        } catch (error) {
            console.error("Error converting blob to base64:", error);
            return "";
        }
    };

    const handleGeneratePdf = async () => {
        setIsLoading(true);
        try {
            // Convert blob URLs to base64 for PDF images
            const signatureBase64 = data?.signature ? await blobToBase64(data.signature) : "";
            const photoBase64 = data?.addPhoto ? await blobToBase64(data.addPhoto) : "";
            const traineeSignatures = await Promise.all(
                (data?.trainees || []).map(async (trainee: any) => ({
                    ...trainee,
                    signatureBase64: trainee.signature ? await blobToBase64(trainee.signature) : "",
                }))
            );

            // Create PDF Document component
            const PdfDocument = () => (
                <Document>
                    <Page size="A4" style={styles.page}>
                        {/* Content Wrapper */}
                        <View style={styles.contentWrapper}>
                            {/* Header */}
                            <View style={styles.header}>
                                <PdfImage src={ToolboxTalksLogoOrange.src} style={styles.logo} />
                                <Text style={styles.appInfo}>
                                    This report was generated from the Toolbox Talks app. Download the app and discover dozens of toolbox talks at{" "}
                                    <Text style={{ color: "#0066cc", textDecoration: "underline" }}>toolboxtalks.info</Text>
                                </Text>
                            </View>

                            {/* Main Content - Two Columns */}
                            <View style={styles.mainContent}>
                                {/* Left Column - Meeting Information */}
                                <View style={styles.leftColumn}>
                                    <Text style={styles.sectionTitle}>MEETING INFORMATION</Text>
                                    <View style={styles.row}>
                                        <Text style={styles.label}>TOOLBOX TALK:</Text>
                                        <Text style={styles.content}>{TOOLBOX_TALK?.title || ""}</Text>
                                    </View>
                                    <View style={styles.row}>
                                        <Text style={styles.label}>Date:</Text>
                                        <Text style={styles.content}>{DateFormatterOpp(data?.date || "")}</Text>
                                    </View>
                                    <View style={styles.row}>
                                        <Text style={styles.label}>Shift:</Text>
                                        <Text style={styles.content}>{data?.shift || ""}</Text>
                                    </View>
                                    <View style={styles.row}>
                                        <Text style={styles.label}># in Crew:</Text>
                                        <Text style={styles.content}>{data?.inCrew || ""}</Text>
                                    </View>
                                    <View style={styles.row}>
                                        <Text style={styles.label}># Attending:</Text>
                                        <Text style={styles.content}>{data?.attending || ""}</Text>
                                    </View>
                                    <Text style={styles.signatureLabel}>Signature:</Text>
                                    {signatureBase64 && <PdfImage src={signatureBase64} style={styles.signatureImage} />}
                                </View>

                                {/* Right Column - Meeting Leader Information */}
                                <View style={styles.rightColumn}>
                                    <Text style={styles.sectionTitle}>MEETING LEADER INFORMATION</Text>
                                    <View style={styles.row}>
                                        <Text style={styles.label}>Project:</Text>
                                        <Text style={styles.content}>{data?.project || ""}</Text>
                                    </View>
                                    <View style={styles.row}>
                                        <Text style={styles.label}>Employer:</Text>
                                        <Text style={styles.content}>{data?.employer || ""}</Text>
                                    </View>
                                    <View style={styles.row}>
                                        <Text style={styles.label}>Address:</Text>
                                        <Text style={styles.content}>{data?.address || ""}</Text>
                                    </View>
                                    <View style={styles.row}>
                                        <Text style={styles.label}>First Name:</Text>
                                        <Text style={styles.content}>{data?.firstName || ""}</Text>
                                    </View>
                                    <View style={styles.row}>
                                        <Text style={styles.label}>Last Name:</Text>
                                        <Text style={styles.content}>{data?.lastName || ""}</Text>
                                    </View>
                                </View>
                            </View>

                            {/* Trainee Information and Uploaded Photo Row */}
                            <View style={styles.section}>
                                <Text style={styles.sectionTitle}>TRAINEE INFORMATION</Text>
                                <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                                    {/* Trainees Grid */}
                                    <View style={{ width: "100%" }}>
                                        <View style={styles.traineesGrid}>
                                            {traineeSignatures.map((trainee: any, idx: number) => (
                                                <View key={idx} style={styles.traineeItem}>
                                                    <View style={styles.row}>
                                                        <Text style={styles.label}>First Name:</Text>
                                                        <Text style={styles.content}>{trainee?.firstName || ""}</Text>
                                                    </View>
                                                    <View style={styles.row}>
                                                        <Text style={styles.label}>Last Name:</Text>
                                                        <Text style={styles.content}>{trainee?.lastName || ""}</Text>
                                                    </View>
                                                    <View style={styles.row}>
                                                        <Text style={styles.label}>Company:</Text>
                                                        <Text style={styles.content}>{trainee?.company || ""}</Text>
                                                    </View>
                                                    <Text style={styles.signatureLabel}>Signature:</Text>
                                                    {trainee.signatureBase64 && <PdfImage src={trainee.signatureBase64} style={styles.signatureImage} />}
                                                </View>
                                            ))}
                                        </View>
                                    </View>

                                    {/* Uploaded Photo */}
                                </View>
                                {photoBase64 && (
                                    <View style={{ width: "40%", alignItems: "flex-start" }}>
                                        <Text style={styles.sectionTitle}>UPLOADED PHOTO:</Text>
                                        <PdfImage src={photoBase64} style={styles.uploadedPhoto} />
                                    </View>
                                )}
                            </View>
                        </View>

                        {/* Footer - Fixed at bottom */}
                        <Text style={styles.footer}>
                            TOOLBOX TALK: {TOOLBOX_TALK?.title || "TOOLBOX TALK"} | DATE: {DateFormatterOpp(data?.date || "")}
                        </Text>
                    </Page>
                </Document>
            );

            // Generate PDF
            const blob = await pdf(<PdfDocument />).toBlob();

            // Create a File object with proper filename
            const file = new File([blob], "toolBox.pdf", { type: "application/pdf" });

            dispatch(actions.modal.openSendPdf({ fileObject: file, open: true }));
            setIsLoading(false);
        } catch (error) {
            console.error("PDF generation failed:", error);
            setIsLoading(false);
        }
    };

    return (
        <CommonModal open={open} onClose={handleClose} fullScreen TransitionComponent={Transition} sx={{ overflowY: "auto", WebkitOverflowScrolling: "touch" }}>
            <Box sx={{ maxWidth: "210mm", mx: "auto", p: { xs: 2, sm: 3 } }}>
                <Button
                    variant="contained"
                    onClick={handleGeneratePdf}
                    disabled={isLoading}
                    sx={{
                        mb: 2,
                        width: { xs: "100%", sm: "auto" },
                        py: 1,
                        fontSize: { xs: "14px", sm: "16px" },
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                    }}
                >
                    {isLoading ? (
                        <>
                            <CircularProgress size={20} color="inherit" />
                            <Typography variant="h2" color="#fff" fontSize={{ xs: "14px", sm: "18px" }}>
                                Generating...
                            </Typography>
                        </>
                    ) : (
                        <Typography variant="h2" color="#fff" fontSize={{ xs: "14px", sm: "18px" }}>
                            Send Email
                        </Typography>
                    )}
                </Button>
                <Box
                    ref={pdfRef}
                    sx={{
                        width: "210mm",
                        minHeight: "297mm",
                        backgroundColor: "#fff",
                        p: "10mm",
                        boxSizing: "border-box",
                        fontSize: "11px",
                        fontFamily: "Helvetica, Arial, sans-serif",
                        position: "relative",
                        "@media (max-width: 600px)": {
                            width: "100%",
                            p: "5mm",
                        },
                    }}
                >
                    {/* Header */}
                    <Box display="flex" justifyContent="space-between" mb={2.5} gap={3}>
                        <Box width={"50%"}>
                            <Image
                                src={ToolboxTalksLogoOrange}
                                width={0}
                                height={40}
                                alt="ToolboxTalksLogoOrange"
                                style={{ width: "100%", height: "auto" }}
                                crossOrigin="anonymous"
                            />
                        </Box>
                        <Box sx={{ width: "100%", fontSize: "9px", textAlign: "right", color: "#666" }}>
                            <Typography>
                                This report was generated from the Toolbox Talks app. Download the app and discover dozens of toolbox talks at{" "}
                                <Link href="https://toolboxtalks.info" target="_blank" style={{ color: "#0066cc", textDecoration: "underline" }}>
                                    toolboxtalks.info
                                </Link>
                            </Typography>
                        </Box>
                    </Box>

                    {/* Main Content - Two Columns */}
                    <Box display="flex" justifyContent="space-between" mb={1.5}>
                        {/* Left Column - Meeting Information */}
                        <Box sx={{ width: "48%" }}>
                            <Typography variant="h2" color="#3b6c7c" fontSize="12px" fontWeight="bold" mb={1} textTransform="uppercase">
                                MEETING INFORMATION
                            </Typography>
                            <UnderlinedContent label="TOOLBOX TALK" content={TOOLBOX_TALK?.title || ""} />
                            <UnderlinedContent label="Date" content={DateFormatterOpp(data?.date || "")} />
                            <UnderlinedContent label="Shift" content={data?.shift || ""} />
                            <UnderlinedContent label="# in Crew" content={data?.inCrew || ""} />
                            <UnderlinedContent label="# Attending" content={data?.attending || ""} />
                            <Typography
                                sx={{
                                    fontWeight: "bold",
                                    color: "#000",
                                    fontSize: "11px",
                                    mt: 0.75,
                                    mb: 0.4,
                                }}
                            >
                                Signature:
                            </Typography>
                            {data?.signature && (
                                <Image
                                    src={data.signature}
                                    alt="Signature"
                                    width={100}
                                    height={40}
                                    style={{ width: "200px", height: "50px", marginTop: "3px" }}
                                    crossOrigin="anonymous"
                                />
                            )}
                        </Box>

                        {/* Right Column - Meeting Leader Information */}
                        <Box sx={{ width: "48%" }}>
                            <Typography variant="h2" color="#3b6c7c" fontSize="12px" fontWeight="bold" mb={1} textTransform="uppercase">
                                MEETING LEADER INFORMATION
                            </Typography>
                            <UnderlinedContent label="Project" content={data?.project || ""} />
                            <UnderlinedContent label="Employer" content={data?.employer || ""} />
                            <UnderlinedContent label="Address" content={data?.address || ""} />
                            <UnderlinedContent label="First Name" content={data?.firstName || ""} />
                            <UnderlinedContent label="Last Name" content={data?.lastName || ""} />
                        </Box>
                    </Box>

                    {/* Trainee Information and Uploaded Photo Row */}
                    <Box>
                        <Typography variant="h2" color="#3b6c7c" fontSize="12px" fontWeight="bold" mb={1} textTransform="uppercase">
                            TRAINEE INFORMATION
                        </Typography>
                        <Box display="flex" justifyContent="space-between">
                            {/* Trainees Grid */}
                            <Box sx={{ width: "100%" }}>
                                <Box display="flex" justifyContent="space-between" mt={1}>
                                    {data?.trainees?.map((traineesItem: any, idx: number) => (
                                        <Box
                                            key={idx}
                                            sx={{
                                                width: "48%",
                                            }}
                                        >
                                            <UnderlinedContent label="First Name" content={traineesItem?.firstName || ""} />
                                            <UnderlinedContent label="Last Name" content={traineesItem?.lastName || ""} />
                                            <UnderlinedContent label="Company" content={traineesItem?.company || ""} />
                                            <Typography
                                                sx={{
                                                    fontWeight: "bold",
                                                    color: "#000",
                                                    fontSize: "11px",
                                                    mt: 0.75,
                                                    mb: 0.4,
                                                }}
                                            >
                                                Signature:
                                            </Typography>
                                            {traineesItem.signature && (
                                                <Image
                                                    src={traineesItem.signature}
                                                    alt={`Signature ${idx + 1}`}
                                                    width={100}
                                                    height={40}
                                                    style={{ width: "200px", height: "50px", marginTop: "3px" }}
                                                    crossOrigin="anonymous"
                                                />
                                            )}
                                        </Box>
                                    ))}
                                </Box>
                            </Box>
                        </Box>

                        {/* Uploaded Photo */}
                        {data?.addPhoto && (
                            <Box sx={{ width: "40%", mt: 1 }}>
                                <Typography variant="h2" color="#3b6c7c" fontSize="12px" fontWeight="bold" mb={1} textTransform="uppercase">
                                    UPLOADED PHOTO:
                                </Typography>
                                <Image
                                    src={data.addPhoto}
                                    alt="Uploaded Photo"
                                    width={160}
                                    height={80}
                                    style={{ width: "40%", height: "80px", marginTop: "6px" }}
                                    crossOrigin="anonymous"
                                />
                            </Box>
                        )}
                    </Box>

                    {/* Footer */}
                    <Box
                        sx={{
                            position: "absolute",
                            bottom: "15px",
                            left: "10mm",
                            right: "10mm",
                            fontSize: "9px",
                            textAlign: "center",
                            color: "#666",
                            borderTop: "1px solid #ccc",
                            paddingTop: "6px",
                        }}
                    >
                        <Typography>
                            TOOLBOX TALK: {TOOLBOX_TALK?.title || "TOOLBOX TALK"} | DATE: {DateFormatterOpp(data?.date || "")}
                        </Typography>
                    </Box>
                </Box>
            </Box>
        </CommonModal>
    );
};

export default PdfGenerator;
