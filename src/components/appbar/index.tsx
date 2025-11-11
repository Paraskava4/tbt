import Image from "next/image";
import React, { useState } from "react";
import {
    AppBar,
    Toolbar,
    IconButton,
    Drawer,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Typography,
    Box,
    Button,
    useMediaQuery,
    Autocomplete,
    TextField,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import HomeIcon from "@mui/icons-material/Home";
import SearchIcon from "@mui/icons-material/Search";
import MobileFriendlyIcon from "@mui/icons-material/MobileFriendly";
import { useRouter as useNextRouter, useRouter } from "next/router";
import { usePathname, useSearchParams } from "next/navigation";
import LanguageIcon from "@mui/icons-material/Language";
import Link from "next/link";

import { i18nConfig } from "../../../i18n";
import { useI18n } from "../../utils/hooks/useI18n";
import { languageDetector } from "@/utils/lib/languageDetector";
import ToolboxTalksLogoOrange from "@/assets/ToolboxTalksLogoOrange.png";
import { useRouteRedirect } from "@/utils/hooks/useRouteRedirect";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import QuizOutlinedIcon from "@mui/icons-material/QuizOutlined";
import SyncLockOutlinedIcon from "@mui/icons-material/SyncLockOutlined";
import ConnectWithoutContactOutlinedIcon from "@mui/icons-material/ConnectWithoutContactOutlined";

const ResponsiveAppBar = () => {
    const [drawerOpen, setDrawerOpen] = useState(false);
    const isMobile = useMediaQuery((theme: any) => theme.breakpoints.down("md"));
    const { redirect } = useRouteRedirect();
    const nextRouter = useNextRouter();
    const router = useRouter();
    const searchParams = useSearchParams();
    const { t } = useI18n();
    const locale: any = i18nConfig.locales.includes(String(nextRouter.query.locale)) ? String(nextRouter.query.locale) : languageDetector.detect();
    const pathname = usePathname();
    const superiorId = searchParams.get("superiorId");
    const talksId = searchParams.get("talksId");
    const userId = searchParams.get("userId");
    const language = searchParams.get("language");

    console.log("t >>>>>>>>:", t("appar.aboBut.name"));

    const navItems = [
        { url: "/home", name: t("appBar.home.name"), icon: <HomeIcon /> },
        // {
        //     url: "",
        //     name: "Toolbox Talks",
        //     menuList: [
        //         { label: "English Toolbox Talks", value: "" },
        //         { label: "SPanish Toolbox Talks", value: "" },
        //         { label: "Russian Toolbox Talks", value: "" },
        //         ``,
        //     ],
        //     width: "250px",
        // },
        { url: "/search", name: t("appBar.search.name"), icon: <SearchIcon /> },
        { url: "/mobile-app", name: t("appBar.mobileApp.name"), icon: <MobileFriendlyIcon /> },
        {
            url: "",
            name: "English",
            menuList: [
                { label: "English", value: "en" },
                { label: "Spanish", value: "es" },
                { label: "Russian", value: "ru" },
            ],
            icon: <LanguageIcon />,
            width: "100px",
        },
    ];

    const links = [
        {
            url: "https://www.constructioncenterofexcellence.com/about-toolbox-talks-app",
            name: t("appBar.about.name"),
            icon: <InfoOutlinedIcon />,
        },
        {
            url: "https://www.constructioncenterofexcellence.com/toolbox-talks-app-faqs",
            name: t("appBar.helpAndFaqs.name"),
            icon: <QuizOutlinedIcon />,
        },
        {
            url: "https://www.constructioncenterofexcellence.com/privacy-policy",
            name: t("appBar.privacyAndData.name"),
            icon: <SyncLockOutlinedIcon />,
        },
        {
            url: "https://www.constructioncenterofexcellence.com/about-toolbox-talks-app",
            name: t("appBar.useContact.name"),
            icon: <ConnectWithoutContactOutlinedIcon />,
        },
    ];

    const toggleDrawer = (open: boolean) => () => {
        setDrawerOpen(open);
    };

    const reloadAfterChnageLang = async (langdata: any) => {
        console.log("langdata", langdata);
        const url = new URL(langdata, window.location.origin);
        const langFromUrl = url.searchParams.get("language");
        console.log("langFromUrl", langFromUrl);
        const getLnangFromLoaclStorage = localStorage.getItem("i18nextLng");
        console.log("getLnangFromLoaclStorage", getLnangFromLoaclStorage);

        if (langFromUrl === getLnangFromLoaclStorage) {
            await window.location.reload();
        }
    };

    const changeLanguage = async (event: any) => {
        const selectedLocale = event.value;
        languageDetector.cache?.(event.value);
        const pathSegments = pathname?.split("/");
        console.log("pathSegments", pathSegments);
        if (pathSegments && pathSegments.length > 1) {
            pathSegments[1] = selectedLocale; // Replace the locale segment
            const newPath = pathSegments.join("/");
            const newSearchParams = new URLSearchParams(searchParams.toString());
            newSearchParams.set("language", selectedLocale); // Update the language query param
            const queryString = newSearchParams.toString();
            const fullUrl = queryString ? `${newPath}?${queryString}` : newPath;
            console.log("newPath", newPath);
            console.log("fullUrl", fullUrl);
            await router.push(fullUrl);
            await reloadAfterChnageLang(fullUrl);
            // await window.location.reload();
        }
    };

    const renderMenuItems = (inDrawer: boolean = false) => (
        <List>
            {navItems.map((item, index) => (
                <React.Fragment key={index}>
                    {item.menuList ? (
                        <ListItem key={item.name}>
                            <ListItemIcon>{item.icon}</ListItemIcon>
                            <ListItemText>
                                <Autocomplete
                                    value={getSelectedValue(item, locale)}
                                    renderInput={(params) => (
                                        <TextField
                                            {...params}
                                            label=""
                                            sx={{
                                                minWidth: "auto",
                                                maxWidth: "100%",
                                                borderRadius: "5px",
                                                border: "none",
                                                color: "#000",
                                                backgroundColor: "transparent",
                                                "& .MuiOutlinedInput-notchedOutline": {
                                                    border: 0,
                                                    color: "#000",
                                                },
                                                overflow: "hidden",
                                                textOverflow: "ellipsis",
                                                whiteSpace: "nowrap",
                                            }}
                                        />
                                    )}
                                    options={item.menuList || []}
                                    sx={{
                                        minWidth: item?.width,
                                        "& .MuiInputBase-root": {
                                            padding: 0,
                                            paddingRight: 0,
                                            color: "#000",
                                            fontFamily: "BebasNeue, sans-serif",
                                            fontWeight: 800,
                                            fontSize: "16pt",
                                            overflow: "hidden",
                                            textOverflow: "ellipsis",
                                        },
                                        "&.MuiAutocomplete-hasPopupIcon .MuiOutlinedInput-root, &.MuiAutocomplete-hasClearIcon .MuiOutlinedInput-root": {
                                            paddingRight: 0,
                                        },
                                    }}
                                    popupIcon={null}
                                    disableClearable
                                    onChange={(event, newValue) => {
                                        console.log("Selected value:", newValue);
                                        changeLanguage(newValue);
                                        toggleDrawer(false)();
                                    }}
                                />
                            </ListItemText>
                        </ListItem>
                    ) : (
                        <ListItem
                            key={item.name}
                            onClick={() => {
                                if (item.url) {
                                    toggleDrawer(false)();
                                    navigateTOUrl(item.url);
                                }
                            }}
                            sx={{
                                color: "#000",
                                fontFamily: "BebasNeue, sans-serif",
                                fontWeight: 800,
                                fontSize: "16pt",
                            }}
                        >
                            <ListItemIcon>{item.icon}</ListItemIcon>
                            <ListItemText
                                primary={
                                    <Typography
                                        sx={{
                                            color: "#000",
                                            fontFamily: "BebasNeue, sans-serif",
                                            fontWeight: 800,
                                            fontSize: "16pt",
                                        }}
                                    >
                                        {item.name}
                                    </Typography>
                                }
                            />
                        </ListItem>
                    )}
                </React.Fragment>
            ))}
            {links?.map((linksItem: any, idx: any) => {
                return (
                    <Link href={linksItem?.url} key={idx + 1} target="_blank" style={{ textDecoration: "none" }}>
                        <ListItem>
                            <ListItemIcon>{linksItem?.icon}</ListItemIcon>
                            <ListItemText
                                primary={
                                    <Typography
                                        sx={{
                                            color: "#000",
                                            fontFamily: "BebasNeue, sans-serif",
                                            fontWeight: 800,
                                            fontSize: "16pt",
                                        }}
                                    >
                                        {linksItem.name}
                                    </Typography>
                                }
                            />
                        </ListItem>
                    </Link>
                );
            })}
        </List>
    );

    const navigateTOUrl = (url: string) => {
        redirect(url);
    };

    const getSelectedValue = (item: any, locale: any) => {
        if (item.name === "Toolbox Talks") {
            return item.menuList?.find((menuItem: any) => menuItem.value === locale) || item.menuList?.[0];
        } else if (item.name === "English") {
            return item.menuList?.find((menuItem: any) => menuItem.value === locale) || null;
        }
        return null;
    };

    return (
        <Box>
            <Box sx={{ display: { xs: "none", md: "block" } }}>
                <Box display={"flex"} justifyContent={"end"} gap={2} component={"ul"} className="menu_list" height={"60px"} alignItems={"center"}>
                    <Box component={"li"}>
                        <Link
                            href={"https://www.constructioncenterofexcellence.com/about-toolbox-talks-app"}
                            target="_blank"
                            style={{ textDecoration: "none" }}
                        >
                            <Typography>{t("appBar.about.name")}</Typography>
                        </Link>
                    </Box>
                    <Box component={"li"}>
                        <Link href={"https://www.constructioncenterofexcellence.com/toolbox-talks-app-faqs"} target="_blank" style={{ textDecoration: "none" }}>
                            <Typography> {t("appBar.helpAndFaqs.name")}</Typography>
                        </Link>
                    </Box>
                    <Box component={"li"}>
                        <Link href={"https://www.constructioncenterofexcellence.com/privacy-policy"} target="_blank" style={{ textDecoration: "none" }}>
                            <Typography>{t("appBar.privacyAndData.name")}</Typography>
                        </Link>
                    </Box>
                    <Box component={"li"}>
                        <Button onClick={() => navigateTOUrl("/contact_us")}>
                            <Typography>{t("appBar.useContact.name")}</Typography>
                        </Button>
                    </Box>
                </Box>
            </Box>
            <Box sx={{ display: "flex" }}>
                <AppBar position="static">
                    <Toolbar>
                        {isMobile && (
                            <IconButton
                                color="inherit"
                                aria-label="open drawer"
                                edge="start"
                                onClick={toggleDrawer(true)}
                                sx={{ mr: 2, display: { md: "none" } }}
                            >
                                <MenuIcon />
                            </IconButton>
                        )}
                        <Box sx={{ flexGrow: 1, display: { xs: "none", md: "block" } }}>
                            <Link href={"/"}>
                                {/* <Box sx={{ flexGrow: 1, display: { xs: "none", md: "block" } }}> */}
                                <Image src={ToolboxTalksLogoOrange} width={260} height={100} alt={"ToolboxTalksLogoOrange"} />
                                {/* </Box> */}
                            </Link>
                        </Box>
                        {!isMobile && (
                            <>
                                {navItems.map((item: any, idx) => (
                                    <React.Fragment key={idx + 1}>
                                        {item.menuList ? (
                                            <>
                                                <Autocomplete
                                                    freeSolo={true}
                                                    value={getSelectedValue(item, locale)}
                                                    renderInput={(params) => (
                                                        <TextField
                                                            {...params}
                                                            label=""
                                                            sx={{
                                                                minWidth: "auto",
                                                                maxWidth: "100%",
                                                                borderRadius: "5px",
                                                                border: "none",
                                                                color: "#fff",
                                                                backgroundColor: "transparent",
                                                                "& .MuiOutlinedInput-notchedOutline": {
                                                                    border: 0,
                                                                    color: "#fff",
                                                                },
                                                                overflow: "hidden",
                                                                textOverflow: "ellipsis",
                                                                whiteSpace: "nowrap",
                                                            }}
                                                            disabled={true}
                                                        />
                                                    )}
                                                    options={item.menuList || []}
                                                    filterOptions={(options, state) => options}
                                                    sx={{
                                                        minWidth: item?.width,
                                                        "& .MuiInputBase-root": {
                                                            padding: 0,
                                                            paddingRight: 0,
                                                            color: "white",
                                                            fontFamily: "BebasNeue, sans-serif",
                                                            fontWeight: 800,
                                                            fontSize: "24pt",
                                                            overflow: "hidden",
                                                            textOverflow: "ellipsis",
                                                        },
                                                        "& .MuiInputBase-input.Mui-disabled": {
                                                            WebkitTextFillColor: "white",
                                                        },
                                                        "&.MuiAutocomplete-hasPopupIcon .MuiOutlinedInput-root, &.MuiAutocomplete-hasClearIcon .MuiOutlinedInput-root":
                                                            {
                                                                paddingRight: 0,
                                                            },
                                                    }}
                                                    popupIcon={null}
                                                    disableClearable
                                                    onChange={(event, newValue) => {
                                                        console.log("Selected value:", newValue);
                                                        changeLanguage(newValue);
                                                    }}
                                                />
                                            </>
                                        ) : (
                                            <Button key={idx + 1} onClick={() => navigateTOUrl(item.url)}>
                                                <Typography variant="h2" sx={{ color: "#fff" }}>
                                                    {item.name}
                                                </Typography>
                                            </Button>
                                        )}
                                    </React.Fragment>
                                ))}
                            </>
                        )}
                    </Toolbar>
                </AppBar>
            </Box>

            <Drawer anchor="left" open={drawerOpen} onClose={toggleDrawer(false)}>
                <Box sx={{ width: 250 }} role="presentation">
                    {renderMenuItems(true)}
                </Box>
            </Drawer>
        </Box>
    );
};

export default ResponsiveAppBar;
