import { useRef } from "react";
import { Provider, useSelector } from "react-redux";
import { Box, ThemeProvider, createTheme } from "@mui/material";
import ResponsiveAppBar from "@/components/appbar";
import Footer from "@/components/footer";
import { AppStore, makeStore } from "@/redux/store";
import PdfGenerator from "@/components/shared/modal/pdf";
import Search from "@/components/shared/modal/search";
import SendPdf from "@/components/shared/modal/sendPdf";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";
import SendNotification from "@/components/shared/modal/admin/sendNotification";
import AddFeaturedTalk from "@/components/shared/modal/admin/addFeaturedTalk";
import LibraryCreateEdit from "@/components/shared/modal/admin/libraryCreateEdit";
import CategoryCreateEdit from "@/components/shared/modal/admin/categoryCreateEdit";
import TagsCreateEdit from "@/components/shared/modal/admin/tagsCreateEdit";
import TalksCreateEdit from "@/components/shared/modal/admin/talksCreateEdit";
import DeleteModal from "@/components/shared/modal/delete";
import TalksDuplicateAndErrorData from "@/components/shared/modal/admin/talks";
import Profile from "@/components/shared/modal/admin/profile";

export const theme: any = createTheme({
    typography: {
        fontFamily: "Montserrat, sans-serif", // Use your custom font family here
        h1: { fontFamily: "BebasNeue, sans-serif", fontWeight: 900, fontSize: "36pt" },
        h2: { fontFamily: "BebasNeue, sans-serif", fontWeight: 900, fontSize: "24pt" },
    },
    palette: {
        primary: { main: "#231f20", contrastText: "#fff", light: "#ffffff", dark: "#000" },
        warning: { main: "#E37B32", contrastText: "#3B6C7C" },
        // light: { main: "#ffffff", contrastText: "#fff" },
        // dark: { main: "#000" },
        secondary: { main: "#464547" },
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: "0px",
                    fontFamily: "BebasNeue, sans-serif",
                    textTransform: "capitalize",
                    ":focus": {
                        outline: "none",
                    },
                },
            },
        },
    },
});

export function ModalHandler() {
    const modal = useSelector((state: any) => state?.modal);
    return (
        <>
            {modal?.pdfGenerator?.open && <PdfGenerator />}
            {modal?.search?.open && <Search />}
            {modal?.sendPdf?.open && <SendPdf />}
            {modal?.sendNotification?.open && <SendNotification />}
            {modal?.addFeaturedTalk?.open && <AddFeaturedTalk />}
            {modal?.libraryCreateEdit?.open && <LibraryCreateEdit />}
            {modal?.categoryCreateEdit?.open && <CategoryCreateEdit />}
            {modal?.tagsCreateEdit?.open && <TagsCreateEdit />}
            {modal?.talksCreateEdit?.open && <TalksCreateEdit />}
            {modal?.delete?.open && <DeleteModal data={modal?.delete?.data} />}
            {modal?.talksDuplicateAndErrorData?.open && <TalksDuplicateAndErrorData />}
            {modal?.profile?.open && <Profile />}
        </>
    );
}

export default function Layout({ children }: any) {
    const storeRef = useRef<AppStore | null>(null);
    if (!storeRef.current) {
        storeRef.current = makeStore;
    }

    return (
        <Provider store={storeRef.current}>
            <ThemeProvider theme={theme}>
                <ModalHandler />
                <Box
                    className="layout"
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        minHeight: "100vh",
                    }}
                >
                    <ResponsiveAppBar />

                    <Box sx={{ flex: 1, px: "20px", py: "20px" }}>{children}</Box>
                    <Box
                        component="footer"
                        sx={{
                            position: "relative",
                            width: "100%",
                            backgroundColor: theme.palette.background.paper,
                        }}
                    >
                        <Footer />
                    </Box>
                </Box>
                <ToastContainer newestOnTop={true} autoClose={2500} />
            </ThemeProvider>
        </Provider>
    );
}

// To hide this layout component from the router / build pipeline
export const getStaticProps = async () => ({ notFound: true });
