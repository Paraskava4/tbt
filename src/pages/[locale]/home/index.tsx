import React, { useEffect, useMemo, useState } from "react";
import { Box, Grid2, IconButton, Typography, useTheme } from "@mui/material";
import Image from "next/image";
import { useRouter as useNextRouter } from "next/router";
import CommonCard from "@/components/commonCard";
import { isStatusInclude } from "@/utils/validation/response";
import Layout from "../../_layout";
import { useGetHeroTalksQuery } from "../../api/herotalks";
import { useRouteRedirect } from "@/utils/hooks/useRouteRedirect";
import { i18nConfig } from "../../../../i18n";
import { languageDetector } from "@/utils/lib/languageDetector";
import useSessionStorage from "@/utils/hooks/useSessionStorage";
import { API } from "@/utils/constants/api/schemas";
import Link from "next/link";
import LinkIcon from "@mui/icons-material/Link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import imagePlaceholder from "@/assets/cardImagePlaceholder.png";

export async function getStaticPaths() {
    return {
        paths: i18nConfig.locales.map((locale) => ({
            params: { locale },
        })),
        fallback: false,
    };
}

export async function getStaticProps({ params }: { params: { locale: string } }) {
    return {
        props: {
            locale: params.locale,
        },
    };
}

const { SPONSOR_IMAGE_AND_VIDEO } = API.ADMIN;

export default function Home() {
    const [HeroTalksData, setHeroTalksData] = useState([]);
    const [HeroTalksRelatedTalks, setHeroTalksRelatedTalks] = useState([]);
    const [HeroTalksSponsorData, setHeroTalksSponsorData] = useState({});
    const [HeroTalksExtra, setHeroTalksExtra]: any = useState({});
    const theme: any = useTheme();
    const { redirect } = useRouteRedirect();
    const nextRouter = useNextRouter();
    const router = useRouter();
    const locale: any = i18nConfig.locales.includes(String(nextRouter.query.locale)) ? String(nextRouter.query.locale) : languageDetector.detect();
    const userId = useSessionStorage("userid");

    const { data: HeroTalksGet, isLoading, isFetching } = useGetHeroTalksQuery({ userId: process.env.NEXT_PUBLIC_USER_ID, language: locale });

    console.log("home sponsordata : ", SPONSOR_IMAGE_AND_VIDEO?.IMAGE, (HeroTalksSponsorData as any)?.image);

    useEffect(() => {
        if (!isStatusInclude(HeroTalksGet?.status)) return;
        setHeroTalksData(HeroTalksGet?.data);
        setHeroTalksRelatedTalks(HeroTalksGet?.relatedtalks);
        setHeroTalksSponsorData(HeroTalksGet?.sponsordata);
        setHeroTalksExtra({
            resourceTitle: HeroTalksGet?.resourceTitle,
            headerMessage: HeroTalksGet?.headerMessage,
            headerDescription: HeroTalksGet?.headerDescription,
            talkmessage: HeroTalksGet?.talkmessage,
            resourcemessage: HeroTalksGet?.resourcemessage,
        });
    }, [HeroTalksGet]);

    const handleOnTalkCardClick = useMemo(
        () => (data: any) => {
            const params = { superiorId: data?.superiorId, talksId: data?._id, userId: data?.userId, language: data?.language };
            const queryParams = new URLSearchParams(params).toString();
            console.log("queryParams >>>>>>>>>>>>>>:", queryParams);
            redirect(`/single-toolbox-talk?${queryParams}`);
        },
        []
    );

    const handleOnImageClick = (link: any) => {
        // router?.push(link);
        window.open(link, "_blank");
    };
    console.log(">>>>>>>>>", HeroTalksSponsorData);

    if (isLoading || isFetching) return;

    return (
        <>
            <Box textAlign={"center"}>
                <Box width={"100%"} sx={{ backgroundColor: theme.palette.warning.main, color: theme.palette.primary.light }} p={5}>
                    <Typography variant="h1" sx={{ color: theme.palette.primary.light }}>
                        {HeroTalksExtra?.headerMessage}
                    </Typography>
                    <Typography mt={1} variant="h6" sx={{ color: theme.palette.primary.light }}>
                        {HeroTalksExtra?.headerDescription}
                    </Typography>
                </Box>
                <Box my={10}>
                    <Typography variant="h2" my={2} color={theme.palette.warning.contrastText} mt={3}>
                        {HeroTalksExtra?.talkmessage}
                    </Typography>
                    <Typography variant="h4" fontWeight={"700"}>
                        {(HeroTalksData as any)?.[0]?.title}
                    </Typography>
                </Box>
                <Grid2 container spacing={2} columns={{ xs: 12 }} mt={3} mb={3} alignItems="stretch">
                    <Grid2 container spacing={2} size={{ xs: 12, md: 6 }}>
                        <Box
                            component={"button"}
                            sx={{
                                border: 0,
                                backgroundColor: "transparent",
                                boxSizing: "border-box",
                                width: "100%",
                                height: { xs: "300px", md: "auto" },
                                display: "flex",
                                backgroundImage: `url(${(HeroTalksData as any)?.[0]?.image || imagePlaceholder})`,
                                backgroundSize: "cover",
                                backgroundPosition: "center",
                            }}
                            onClick={(e: any) => handleOnTalkCardClick((HeroTalksData as any)?.[0])}
                        ></Box>
                    </Grid2>
                    <Grid2 container spacing={2} size={{ xs: 12, md: 6 }} columns={{ xs: 12 }} height={"100%"}>
                        {HeroTalksData?.map((HeroTalksDataItem: any, idx) => {
                            return (
                                <React.Fragment key={idx + 1}>
                                    {idx !== 0 && (
                                        <Grid2 size={{ xs: 12, sm: 6 }}>
                                            <CommonCard
                                                image={HeroTalksDataItem?.image}
                                                description={""}
                                                title={HeroTalksDataItem?.title}
                                                height={180}
                                                width={100}
                                                imageHeight={100}
                                                sx={{
                                                    height: "100%", // Ensure that the card container takes full available height
                                                    display: "flex",
                                                    flexDirection: "column",
                                                    justifyContent: "space-between",
                                                }}
                                                onClick={(e: any) => handleOnTalkCardClick(HeroTalksDataItem)}
                                            />
                                        </Grid2>
                                    )}
                                </React.Fragment>
                            );
                        })}
                    </Grid2>
                </Grid2>
                <Box my={10}>
                    <Typography variant="h2" my={2} color={theme.palette.warning.contrastText}>
                        {HeroTalksExtra?.resourcemessage}
                    </Typography>
                    <Typography variant="h4" fontWeight={"700"}>
                        {HeroTalksExtra?.resourceTitle}
                    </Typography>

                    <Box sx={{ mt: "4rem", position: "relative", width: "100%" }}>
                        {/* set image */}
                        <Box
                            sx={{ display: "block", mx: "auto", height: "auto", border: 0, background: "#ffffff00" }}
                            component={"button"}
                            onClick={() => handleOnImageClick((HeroTalksSponsorData as any)?.imagelink)}
                        >
                            <Image
                                src={(HeroTalksSponsorData as any)?.image || imagePlaceholder}
                                alt="Selected"
                                width={0}
                                height={0}
                                style={{
                                    // objectFit: "cover",
                                    cursor: "pointer",
                                    width: "100%",
                                    display: "block",
                                    margin: "0 auto",
                                    height: "100%",
                                    maxHeight: "500px",
                                }}
                            />
                        </Box>
                    </Box>
                </Box>
                <Grid2 container spacing={2} columns={{ xs: 12 }} mt={3} mb={3} alignItems={"stretch"}>
                    <Grid2 container size={{ xs: 12, md: 6 }}>
                        {(HeroTalksSponsorData as any)?.video && (
                            <Box
                                component="div"
                                sx={{
                                    width: "100%",
                                    height: { xs: "300px", md: "auto" }, // Responsive height
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    iframe: {
                                        width: "100%",
                                        height: "100%",
                                    },
                                }}
                                dangerouslySetInnerHTML={{ __html: (HeroTalksSponsorData as any)?.video }} // Embedding video
                            />
                        )}
                    </Grid2>
                    <Grid2 container spacing={2} size={{ xs: 12, md: 6 }} columns={{ xs: 12 }} height={"100%"}>
                        {HeroTalksRelatedTalks?.map((HeroTalksDataItem: any, idx) => {
                            return (
                                <React.Fragment key={idx + 1}>
                                    <Grid2 size={{ xs: 12, sm: 6 }}>
                                        <CommonCard
                                            image={HeroTalksDataItem?.image}
                                            description={""}
                                            title={HeroTalksDataItem?.title}
                                            sx={{
                                                height: "100%", // Ensure that the card container takes full available height
                                                display: "flex",
                                                flexDirection: "column",
                                                justifyContent: "space-between",
                                            }}
                                            height={180}
                                            width={100}
                                            imageHeight={100}
                                            onClick={(e: any) => handleOnTalkCardClick(HeroTalksDataItem)}
                                        />
                                    </Grid2>
                                </React.Fragment>
                            );
                        })}
                    </Grid2>
                </Grid2>
            </Box>
        </>
    );
}

Home.getLayout = function getLayout(page: JSX.Element) {
    return <Layout>{page}</Layout>;
};
