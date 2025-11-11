import { Box, Typography, useTheme } from "@mui/material";
import Image from "next/image";

import ToolboxTalksLogoBlack from "@/assets/ToolboxTalksLogoBlack.png";
import { useRouteRedirect } from "@/utils/hooks/useRouteRedirect";
import { useI18n } from "@/utils/hooks/useI18n";

const Footer = () => {
    const theme: any = useTheme();
    const { redirect } = useRouteRedirect();
    const { t } = useI18n();

    const navigateTOUrl = (url: string) => {
        redirect(url);
    };

    return (
        <Box
            bgcolor={theme?.palette?.warning?.main}
            px={"20px"}
            py={"20px"}
            color={theme?.palette?.primary?.dark}
            height={"auto"}
            display={"flex"}
            justifyContent={"space-between"}
            alignItems={"center"}
            flexWrap={"wrap"}
        >
            <Box display={"flex"} position={"relative"}>
                <Box flexGrow={1}>
                    <Box>
                        <Image src={ToolboxTalksLogoBlack} width={250} height={95} alt={"ToolboxTalksLogoBlack"} />
                    </Box>
                    <Box component={"ul"} className="footer_menu_list" mt={1}>
                        <Box component={"li"}>
                            <Box component={"a"} onClick={() => navigateTOUrl("/home")}>
                                {t("footer.menuList.home.name")}
                            </Box>
                        </Box>
                        <Box component={"li"}>
                            <Box component={"a"} onClick={() => navigateTOUrl("/search")}>
                                {t("footer.menuList.search.name")}
                            </Box>
                        </Box>
                        <Box component={"li"}>
                            <Box component={"a"} onClick={() => navigateTOUrl("/mobile-app")}>
                                {t("footer.menuList.mobileApp.name")}
                            </Box>
                        </Box>
                    </Box>
                </Box>
            </Box>
            <Box mt={1} >
                <Typography sx={{ maxWidth: "400px" }}>{t("footer.text")}</Typography>
            </Box>
        </Box>
    );
};

export default Footer;
