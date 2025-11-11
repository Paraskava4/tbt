import React, { useEffect, useMemo, useRef, useState } from "react";
import { Box, Button, CircularProgress, Grid, Typography, useTheme } from "@mui/material";
import { useReactToPrint } from "react-to-print";
import { useRouter, useSearchParams } from "next/navigation";
import Layout from "../../_layout";
import CommonBtn from "@/components/commonBtn";
import CommonCard from "@/components/commonCard";
import { useGetIndexedTalksApiQuery } from "../../api/indexedtalks";
import { isStatusInclude } from "@/utils/validation/response";
import { useRouteRedirect } from "@/utils/hooks/useRouteRedirect";
import { actions } from "@/redux/store";
import { TextToSpeech } from "tts-react";
import parse from "html-react-parser";
import { isAndroid } from "react-device-detect"; // Install react-device-detect
import { useI18n } from "@/utils/hooks/useI18n";
import { jsPDF } from "jspdf";
import { PDFDocument } from "pdf-lib";
import PdfDocument from "@/components/shared/custompdf";
import { i18nConfig } from "../../../../i18n";

export async function getStaticPaths() {
    return {
        paths: i18nConfig.locales.map((locale) => ({
            params: { locale, talksId: [] },
        })),
        fallback: false,
    };
}

export async function getStaticProps({ params }: { params: { locale: string; talksId: string[] } }) {
    return {
        props: {
            locale: params.locale,
            talksId: params.talksId || null,
        },
    };
}

export default function SingleToolboxTalk() {
    const [indexedTalksData, setIndexedTalksData]: any = useState({});
    const [indexedTalksTags, setIndexedTalksTags] = useState([]);
    const [indexedTalksRelatedTalks, setIndexedTalksRelatedTalks] = useState([]);
    const [isAndroid, setIsAndroid] = useState(false);
    const [isAndroidDevice, setIsAndroidDevice] = useState(false);
    const [showPdfDocument, setShowPdfDocument] = useState(false);
    const [isClient, setIsClient] = useState(false);
    const { t } = useI18n();
    const pdfUrl = "../../../assets/tbtDocument.pdf";
    useEffect(() => {
        // Ensure this code runs only on the client side
        if (typeof window !== "undefined") {
            setIsClient(true);
        }
    }, []);

    const theme: any = useTheme();
    const printContentRef = useRef(null);
    const navigation = useRouter();
    const searchParams = useSearchParams();
    const superiorId = searchParams.get("superiorId");
    const talksId = searchParams.get("talksId");
    const userId = searchParams.get("userId");
    const language = searchParams.get("language");
    const query = searchParams?.toString();
    const { redirect } = useRouteRedirect();

    console.log("##########", searchParams?.toString());

    useEffect(() => {
        if (!query) {
            const getCurrentTalk = localStorage.getItem("currentTalk");
            if (getCurrentTalk) {
                redirect(`/single-toolbox-talk?${getCurrentTalk}`);
            } else {
                redirect("/home");
            }
        } else {
            localStorage.setItem("currentTalk", query);
        }
    }, [query]);

    const { data: IndexedTalksGet, isLoading: isLoadingIndexedTalksGet } = useGetIndexedTalksApiQuery({
        userId: userId,
        talksId: talksId,
        superiorId: superiorId,
        language: language,
    });

    useEffect(() => {
        console.log("error IndexedTalksGet <><><><><>", IndexedTalksGet);

        if (!isStatusInclude(IndexedTalksGet?.status)) {
            if (IndexedTalksGet?.message?.includes("Publisher didn't publish talk with specified language")) {
                // Navigate to default 'en' language with all query params
                const params: Record<string, string> = {};
                if (superiorId) params.superiorId = superiorId;
                if (talksId) params.talksId = talksId;
                if (userId) params.userId = userId;
                params.language = "en";
                const queryParams = new URLSearchParams(params).toString();
                redirect(`/single-toolbox-talk?${queryParams}`);
            }
            return;
        }

        console.log("IndexedTalksGet <><><><><>", IndexedTalksGet);
        setIndexedTalksData(IndexedTalksGet?.data);
        setIndexedTalksTags(IndexedTalksGet?.tags);
        setIndexedTalksRelatedTalks(IndexedTalksGet?.relatedTalks);
    }, [IndexedTalksGet]);

    // react-to-print handler
    // const handlePrint = useReactToPrint({
    //     content: () => printContentRef.current,
    // });
    const handlePrint = useReactToPrint({
        content: () => printContentRef.current,
        onAfterPrint: () => setShowPdfDocument(false),
    });

    const handleOnTalkCardClick = useMemo(
        () => (data: any) => {
            const params = { superiorId: data?.superiorId, talksId: data?._id, userId: data?.userId, language: data?.language };

            const queryParams = new URLSearchParams(params).toString();
            // localStorage.setItem("indexedTalks", queryParams);
            console.log(">>>>>>>>>", queryParams);

            redirect(`/single-toolbox-talk?${queryParams}`);
        },
        [navigation]
    );

    const handleOpenSearchData = (searchData: any) => {
        console.log("searchData >>>>>>:", searchData);
        actions.modal.openSearch({ ...searchData, open: true });
    };

    useEffect(() => {
        // Run this code only on the client side
        if (typeof navigator !== "undefined") {
            setIsAndroid(/Android/i.test(navigator.userAgent));
        }
    }, []);

    useEffect(() => {
        // Check if it's an Android device
        setIsAndroidDevice(isAndroid);
    }, []);

    if (isAndroid) {
        console.log("isAndroid", isAndroid);

        // Handle Android-specific behavior or use a fallback
        // Consider disabling markTextAsSpoken or highlighting logic
    }

    if (!isClient) {
        // If not in a client-side environment, return null or a fallback UI
        return null;
    }

    const MyComponent = ({ indexedTalksData }: any) => {
        if (isAndroidDevice) {
            return (
                <Box>
                    <Typography variant="h1">{indexedTalksData?.title}</Typography>
                    <Box
                        sx={{
                            // float: { xs: "100%", lg: "right" },
                            ml: { xs: 0, lg: 2 },
                            mt: 3,
                            display: "flex",
                            justifyContent: "center",
                            width: { xs: "100%", lg: "auto" },
                            "& p, & ul li": {
                                fontFamily: "Montserrat !important",
                                fontWeight: 600,
                                fontSize: "16px",
                                lineHeight: "1.6",
                                // color: "black",
                            },
                            "& h2, & h3": {
                                fontFamily: "BebasNeue !important",
                            },
                            iframe: {
                                width: "100%",
                                height: "500px",
                            },
                        }}
                    >
                        <CommonCard
                            height={264}
                            image={indexedTalksData?.image}
                            description={""}
                            title={""}
                            imageHeight={0}
                            width={0}
                            sx={{ marginBottom: "15px" }}
                        />
                    </Box>
                    {parse(`${(indexedTalksData as any)?.description}`)}
                </Box>
            );
        }

        return (
            <TextToSpeech
                align="horizontal"
                allowMuting={false}
                markBackgroundColor="#E37B32"
                markColor="white"
                markTextAsSpoken
                onBoundary={() => {}}
                onEnd={() => {}}
                onError={() => {}}
                onPause={() => {}}
                onPitchChange={() => {}}
                onRateChange={() => {}}
                onStart={() => {}}
                onVolumeChange={() => {}}
                position="topCenter"
                rate={1}
                useStopOverPause
                size="large"
                volume={100}
            >
                {!(indexedTalksData as any)?.description ? (
                    "loading..."
                ) : (
                    <Box
                        ref={printContentRef}
                        sx={{
                            px: "20px",
                            py: "20px",
                            "& p, & ul li": {
                                fontFamily: "Montserrat !important",
                                fontWeight: 600,
                                fontSize: "16px",
                                lineHeight: "1.6",
                                // color: "black",
                            },
                            "& h2, & h3": {
                                fontFamily: "BebasNeue !important",
                            },
                            iframe: {
                                width: "100%",
                                height: "500px",
                            },
                        }}
                    >
                        <Typography variant="h1">{indexedTalksData?.title}</Typography>
                        <Box
                            sx={{
                                // float: { xs: "100%", lg: "right" },
                                ml: { xs: 0, lg: 2 },
                                mt: 3,
                                display: "flex",
                                justifyContent: "center",
                                width: { xs: "100%", lg: "auto" },
                            }}
                        >
                            <CommonCard
                                height={350}
                                image={indexedTalksData?.image}
                                description={""}
                                title={""}
                                imageHeight={0}
                                width={0}
                                sx={{ marginBottom: "15px" }}
                            />
                        </Box>
                        {parse(`${(indexedTalksData as any)?.description}`)}
                        {/* <Box
                        sx={{
                            fontWeight: 600,
                            fontSize: "16px",
                            lineHeight: "1.6",
                            color: "black",
                        }}
                    >
                        {parse(`${(indexedTalksData as any)?.description}`)}
                    </Box> */}
                        {/* {showPdfDocument && (
                        <Box
                            sx={{
                                pageBreakBefore: "always",
                                breakBefore: "page",
                            }}
                        >
                            <PdfDocument />
                        </Box>
                    )} */}
                    </Box>
                )}
            </TextToSpeech>
        );
    };

    // console.log("indexedTalksData?.description", indexedTalksData?.description);

    return (
        <Box height={"100%"} className="SingleToolboxTalk_container">
            {isLoadingIndexedTalksGet ? (
                <CircularProgress sx={{ mx: "auto", display: "block" }} />
            ) : (
                <Grid container spacing={4} height={"100%"}>
                    <Grid item xs={12} md={9}>
                        <Box sx={{ background: theme?.palette?.primary?.light, pt: 3 }} height={"100%"} overflow={"auto"}>
                            <Box sx={{ lineHeight: "22px" }}>
                                <MyComponent indexedTalksData={indexedTalksData as any} />
                            </Box>
                        </Box>
                    </Grid>
                    <Grid item xs={12} md={3}>
                        <Box height={"100%"} overflow={"auto"}>
                            <Box>
                                <CommonBtn
                                    text={`${t("singleToolboxTack.documentToolboxTalkButton")}`}
                                    bgColor={theme?.palette?.warning?.main}
                                    color=""
                                    fontSize="24pt"
                                    fontWeight="700"
                                    width="100%"
                                    sx={{ py: "25px" }}
                                    onClick={(e: any) => {
                                        localStorage.setItem(
                                            "TOOLBOX_TALK",
                                            JSON.stringify({
                                                title: indexedTalksData?.title,
                                                language: indexedTalksData?.language,
                                                _id: indexedTalksData?._id,
                                                superiorId: indexedTalksData?.superiorId,
                                                userId: indexedTalksData?.userId,
                                            })
                                        );
                                        redirect("/document-toolbox-talk/step1");
                                    }}
                                />
                            </Box>
                            <Box mt={2}>
                                <CommonBtn
                                    text={`${t("singleToolboxTack.printTalkAndSignSheetButton")}`}
                                    bgColor={theme?.palette?.secondary?.main}
                                    color={theme?.palette?.primary?.contrastText}
                                    fontSize={"24pt"}
                                    width="100%"
                                    fontWeight="700"
                                    sx={{ py: "25px" }}
                                    onClick={(e: any) => {
                                        // Stop the text-to-speech synthesis
                                        if (window.speechSynthesis.speaking) {
                                            window.speechSynthesis.cancel();
                                        }

                                        // console.log("printContentRef", printContentRef?.current?.querySelectorAll("mark").style.backgroundColor);
                                        const marks = (printContentRef as any)?.current?.querySelectorAll("mark");
                                        if (marks) {
                                            marks.forEach((mark: any) => {
                                                mark.style.backgroundColor = "#fff";
                                                mark.style.color = "#34485c";
                                            });
                                        } // Clear the highlighting (you can implement this function)
                                        // clearHighlightedText();

                                        // Show the PdfDocument and initiate printing
                                        setShowPdfDocument(true);

                                        // Add a slight delay to ensure rendering before printing
                                        setTimeout(() => {
                                            handlePrint();
                                        }, 500);
                                    }}
                                />
                            </Box>
                            <Box mt={4}>
                                <Typography variant="h2" color={theme?.palette?.primary?.main}>
                                    {t("singleToolboxTack.tags")}
                                </Typography>
                                <Box sx={{ display: "flex", flexWrap: "wrap" }}>
                                    {indexedTalksTags?.map((indexedTalksTagsItem: any, idx) => {
                                        return (
                                            <React.Fragment key={idx + 1}>
                                                <Button
                                                    sx={{
                                                        p: 1,
                                                        marginRight: 1,
                                                        minWidth: "0",
                                                        fontFamily: "BebasNeue, sans-serif",
                                                        fontSize: "22pt",
                                                        background: "#737577",
                                                        fontWeight: 500,
                                                        color: theme?.palette?.primary?.contrastText,
                                                        borderRadius: 0,
                                                        lineHeight: 1,
                                                        mb: 1,
                                                    }}
                                                    onClick={() =>
                                                        handleOpenSearchData({ ...indexedTalksTagsItem, categoryId: indexedTalksData?.categoryId?.[0] })
                                                    }
                                                >
                                                    {indexedTalksTagsItem?.name}
                                                </Button>
                                            </React.Fragment>
                                        );
                                    })}
                                </Box>
                            </Box>
                            <Box mt={4}>
                                <Typography variant="h2" color={theme?.palette?.primary?.main}>
                                    {t("singleToolboxTack.relatedToolboxTalks")}
                                </Typography>
                                <Box sx={{ height: "500px", overflow: "auto" }}>
                                    {indexedTalksRelatedTalks?.map((indexedTalksRelatedTalksItem: any, idx) => {
                                        return (
                                            <React.Fragment key={idx + 1}>
                                                <CommonCard
                                                    image={indexedTalksRelatedTalksItem?.image}
                                                    description={""}
                                                    title={indexedTalksRelatedTalksItem?.title}
                                                    sx={{ marginBottom: "15px" }}
                                                    height={180}
                                                    width={0}
                                                    imageHeight={0}
                                                    onClick={() => handleOnTalkCardClick(indexedTalksRelatedTalksItem)}
                                                />
                                            </React.Fragment>
                                        );
                                    })}
                                </Box>
                            </Box>
                        </Box>
                    </Grid>
                </Grid>
            )}
        </Box>
    );
}

SingleToolboxTalk.getLayout = function getLayout(page: JSX.Element) {
    return <Layout>{page}</Layout>;
};
