import { Box, Button, Grid2, Typography, useTheme } from "@mui/material";

import { FaGooglePlay } from "react-icons/fa";
import { FaAppStoreIos } from "react-icons/fa";

import { useRouteRedirect } from "@/utils/hooks/useRouteRedirect";
import { useI18n } from "@/utils/hooks/useI18n";
import Link from "next/link";
import { i18nConfig } from "../../../../i18n";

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

const MobileApp = () => {
    const theme: any = useTheme();
    const { t } = useI18n();
    const { redirect } = useRouteRedirect();
    return (
        <Box>
            <Box width={"100%"} sx={{ backgroundColor: theme.palette.warning.main, color: theme.palette.primary.light }} py={5} textAlign={"center"}>
                <Typography variant="h1" sx={{ color: theme.palette.primary.light, textTransform: "capitalize" }}>
                    {t("mobileApp.title")}
                </Typography>
            </Box>
            <Grid2 container rowSpacing={4} columnSpacing={{ xs: 1, md: 2 }} my={4}>
                <Grid2 size={{ xs: 12, md: 6 }}>
                    <Box sx={{ padding: 2, textAlign: "center", backgroundColor: "#f0f0f0" }}>
                        <Box fontSize={60}>
                            <FaGooglePlay />
                        </Box>
                        <Typography variant="h6">{t("mobileApp.android_text")}</Typography>
                        {/* <Typography variant="body2">Stay ahead with quick, adaptable communication strategies for evolving business landscapes.</Typography> */}
                        <Link href={"https://play.google.com/store/apps/details?id=com.toolboxtalk&pcampaignid=web_share"} target="_blank">
                            <Button variant="contained" color="primary" sx={{ mt: 2 }}>
                                <Typography variant="h5" color="#f0f0f0">
                                    Google Play
                                </Typography>
                            </Button>
                        </Link>
                    </Box>
                </Grid2>
                <Grid2 size={{ xs: 12, md: 6 }}>
                    <Box sx={{ padding: 2, textAlign: "center", backgroundColor: "#f0f0f0" }}>
                        <Box fontSize={60}>
                            <FaAppStoreIos />
                        </Box>
                        <Typography variant="h6">{t("mobileApp.ios_text")}</Typography>
                        {/* <Typography variant="body2">Stay ahead with quick, adaptable communication strategies for evolving business landscapes.</Typography> */}
                        <Link href={"https://apps.apple.com/us/app/toolbox-talks/id866246915?platform=iphone"} target="_blank">
                            <Button variant="contained" color="primary" sx={{ mt: 2 }}>
                                <Typography variant="h5" color="#f0f0f0">
                                    App Store
                                </Typography>
                            </Button>
                        </Link>
                    </Box>
                </Grid2>
            </Grid2>
        </Box>
    );
};

export default MobileApp;
