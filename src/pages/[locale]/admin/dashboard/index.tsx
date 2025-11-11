import React from "react";
import AdminLayout from "@/layouts/admin";
import { Box, Tab, Tabs, Typography } from "@mui/material";
import Messages from "../../../../components/dashboard_pages/messages";
import HomeFeatured from "../../../../components/dashboard_pages/homeFeatured";
import HomeResource from "../../../../components/dashboard_pages/homeResource";
import SponsorImageAndVideo from "../../../../components/dashboard_pages/sponsorImageAndVideo";

type Props = {};

interface TabPanelProps {
    children?: React.ReactNode;
    index: number;
    value: number;
}

function CustomTabPanel(props: TabPanelProps) {
    const { children, value, index, ...other } = props;

    return (
        <div role="tabpanel" hidden={value !== index} id={`simple-tabpanel-${index}`} aria-labelledby={`simple-tab-${index}`} {...other}>
            {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
        </div>
    );
}

function a11yProps(index: number) {
    return {
        id: `simple-tab-${index}`,
        "aria-controls": `simple-tabpanel-${index}`,
    };
}

const Dashboard = (props: Props) => {
    const [value, setValue] = React.useState(0);

    const handleChange = (event: React.SyntheticEvent, newValue: number) => {
        setValue(newValue);
    };

    return (
        <Box>
            <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
                <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
                    <Tab label="Messages" {...a11yProps(0)} />
                    <Tab label="Home Featured" {...a11yProps(1)} />
                    <Tab label="Home Resource" {...a11yProps(2)} />
                    <Tab label="Sponsor Image/Video" {...a11yProps(3)} />
                </Tabs>
            </Box>
            <CustomTabPanel value={value} index={0}>
                <Messages />
            </CustomTabPanel>
            <CustomTabPanel value={value} index={1}>
                <HomeFeatured />
            </CustomTabPanel>
            <CustomTabPanel value={value} index={2}>
                <HomeResource />
            </CustomTabPanel>
            <CustomTabPanel value={value} index={3}>
                <SponsorImageAndVideo />
            </CustomTabPanel>
        </Box>
    );
};

export default Dashboard;

Dashboard.getLayout = function getLayout(page: JSX.Element) {
    return <AdminLayout>{page}</AdminLayout>;
};

export const getStaticPaths = async () => ({
    paths: [
        { params: { locale: "en" } },
        { params: { locale: "es" } },
        { params: { locale: "ru" } },
    ],
    fallback: false,
});

export const getStaticProps = async () => {
    if (process.env.EXCLUDE_ADMIN === "true") return { notFound: true } as const;
    return { props: {} } as const;
};
