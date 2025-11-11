import { useEffect, useRef, useState } from "react";
import {
    Box,
    Divider,
    Drawer,
    IconButton,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Toolbar,
    Typography,
    AppBar,
    createTheme,
    ThemeProvider,
    Breadcrumbs,
    Tooltip,
    styled,
    Avatar,
    Menu,
    MenuItem,
    Input,
    Button,
    TextField,
    InputAdornment,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import InboxIcon from "@mui/icons-material/MoveToInbox";
import MailIcon from "@mui/icons-material/Mail";
import { AiFillDashboard } from "react-icons/ai";
import { FaBook } from "react-icons/fa";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ModalHandler } from "@/pages/_layout";
import { Provider } from "react-redux";
import { AppStore, actions, makeStore } from "@/redux/store";
import { useRouteRedirect } from "@/utils/hooks/useRouteRedirect";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";
import Image from "next/image";
import AppLogo from "@/assets/ToolboxTalksAppIcon.png";
import HistoryIcon from "@mui/icons-material/History";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import PowerSettingsNewIcon from "@mui/icons-material/PowerSettingsNew";
import { Logout, PersonAdd, Settings } from "@mui/icons-material";
import useSessionStorage, { deleteSessionStorageItem } from "@/utils/hooks/useSessionStorage";
import Swal from "sweetalert2";
import { BsFillTagsFill } from "react-icons/bs";
import { LiaLanguageSolid } from "react-icons/lia";
import { PiChatsCircleDuotone } from "react-icons/pi";
import { GridSearchIcon } from "@mui/x-data-grid";
import SearchInput from "@/components/shared/search";

const drawerWidth = 240;

interface Props {
    children?: any;
    window?: () => Window;
}

export const theme: any = createTheme({
    palette: {
        primary: { main: "#36395C" },
    },
    components: {},
});

export default function AdminLayout({ children, window }: Props) {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [isClosing, setIsClosing] = useState(false);
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const pathname = usePathname();
    const pathSegments = pathname?.split("/");
    const { redirect } = useRouteRedirect();
    const [userid, setUserid] = useState<string | null>(null);
    const router = useRouter();
    const open = Boolean(anchorEl);
    const userId = useSessionStorage("userid");
    const userName = useSessionStorage("username");
    const [activeIndex, setActiveIndex] = useState(-1);
    const [searchData, setSearchData] = useState([]);
    const handleOpenModalProfile = (data: any) => actions.modal.openProfile({ data, open: true });

    const storeRef = useRef<AppStore | null>(null);

    if (!storeRef.current) {
        storeRef.current = makeStore;
    }

    console.log("searchData >>>>>>>:", searchData);

    const handleDrawerClose = () => {
        setIsClosing(true);
        setMobileOpen(false);
    };

    const handleDrawerTransitionEnd = () => {
        setIsClosing(false);
    };

    const handleDrawerToggle = () => {
        if (!isClosing) {
            setMobileOpen(!mobileOpen);
        }
    };

    const menuBar = [
        { name: "Dashboard", icon: <AiFillDashboard />, url: "admin/dashboard" },
        { name: "Library", icon: <FaBook />, url: "admin/library" },
        { name: "Category", icon: <LiaLanguageSolid />, url: "admin/category" },
        { name: "Tags", icon: <BsFillTagsFill />, url: "admin/tags" },
        { name: "Talks", icon: <PiChatsCircleDuotone />, url: "admin/talks" },
    ];

    console.log("pathSegments?.[1] >>>>>>:", pathSegments?.[3]);

    const handleClick = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const drawer = (
        <div>
            <Toolbar
                sx={{
                    backgroundColor: "primary.main",
                    color: "white",
                }}
            >
                <Box sx={{ display: "flex", justifyContent: "center", width: "100%", padding: "0.8rem 0" }}>
                    <Image src={AppLogo} alt={""} width={50} height={50} style={{ borderRadius: "50%" }} />
                </Box>
            </Toolbar>
            <Divider />
            <Box sx={{ display: "flex", justifyContent: "center", width: "100%", padding: "1.5rem 1rem 1.5rem 1rem" }}>
                <Typography fontSize={25} style={{ color: "#A7A7A7", fontFamily: "sans-serif", fontStyle: "italic" }}>
                    {userName}
                </Typography>
            </Box>
            <Divider />
            <List>
                {menuBar.map((text, index: number) => {
                    const isActive = text?.url?.split("/")?.[1] === pathSegments?.[3];

                    return (
                        <Link key={index + 1} href={`/${pathSegments?.[1]}/${text?.url}`} passHref style={{ textDecoration: "none" }}>
                            <ListItem
                                disablePadding
                                onClick={() => setActiveIndex(index)}
                                sx={{
                                    bgcolor: isActive ? "#35395D" : "",
                                    color: isActive ? "#FFF" : "#7B7B7B",
                                    padding: "3px",
                                }}
                            >
                                <ListItemButton>
                                    <ListItemIcon sx={{ fontSize: 20, color: isActive ? "#FFF" : "grey" }}>{text?.icon}</ListItemIcon>
                                    <ListItemText
                                        className="menu-text"
                                        primary={text.name}
                                        sx={{
                                            fontSize: 27,
                                            fontWeight: "bolder",
                                            marginLeft: "-1.4rem",
                                            color: isActive ? "#FFF" : "#7B7B7B",
                                            "&:hover": {
                                                color: isActive ? "" : "#788AD7",
                                            },
                                        }}
                                    />
                                </ListItemButton>
                            </ListItem>
                        </Link>
                    );
                })}
            </List>
        </div>
    );

    const container = window !== undefined ? () => window().document.body : undefined;

    useEffect(() => {
        const storedUserid = sessionStorage.getItem("userid");
        const logOut = (storedUserId: any) => {
            if (!storedUserId) {
                redirect("/admin/auth/login");
            } else {
                setUserid(storedUserId);
            }
        };
        logOut(storedUserid);
    }, [router, pathSegments, userid]);

    const DrawerHeader = styled("div")(({ theme }) => ({
        display: "flex",
        alignItems: "center",
        padding: theme.spacing(0, 1),
        ...theme.mixins.toolbar,
        justifyContent: "flex-start",
    }));

    const handleLogout = () => {
        Swal.fire({
            title: "Are you sure?",
            text: "You want to logout!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonText: "No",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes",
        }).then((result) => {
            if (result.isConfirmed) {
                deleteSessionStorageItem("userid");
                deleteSessionStorageItem("username");
                redirect(`/${pathSegments?.[1]}/admin/auth/login`);
            }
        });
    };

    return (
        <Provider store={storeRef.current}>
            <ThemeProvider theme={theme}>
                <Box sx={{ display: "flex" }}>
                    <AppBar
                        position="fixed"
                        sx={{
                            width: { sm: `calc(100% - ${drawerWidth}px)` },
                            ml: { sm: `${drawerWidth}px` },
                        }}
                    >
                        <Toolbar style={{ padding: "17px 0" }}>
                            <IconButton
                                color="inherit"
                                aria-label="open drawer"
                                edge="start"
                                sx={{
                                    backgroundColor: "primary.main",
                                    color: "white",
                                    mr: 2,
                                    display: { sm: "none" },
                                }}
                                onClick={handleDrawerToggle}
                            >
                                <MenuIcon />
                            </IconButton>
                            <Box sx={{ ml: "auto", display: "block" }}>
                                <Tooltip title="Account">
                                    <IconButton
                                        onClick={handleClick}
                                        size="small"
                                        sx={{ ml: 2 }}
                                        aria-controls={open ? "account-menu" : undefined}
                                        aria-haspopup={true}
                                        aria-expanded={open ? "true" : undefined}
                                    >
                                        <Avatar sx={{ width: 32, height: 32, margin: "0 2rem" }}>{userName?.charAt(0)?.toUpperCase()}</Avatar>
                                    </IconButton>
                                </Tooltip>
                                <Menu
                                    anchorEl={anchorEl}
                                    id="account-menu"
                                    open={open}
                                    onClose={handleClose}
                                    onClick={handleClose}
                                    slotProps={{
                                        paper: {
                                            elevation: 0,
                                            sx: {
                                                overflow: "visible",
                                                filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.32))",
                                                mt: 1.5,
                                                "& .MuiAvatar-root": {
                                                    width: 32,
                                                    height: 32,
                                                    ml: -0.5,
                                                    mr: 1,
                                                },
                                                "&::before": {
                                                    content: '""',
                                                    display: "block",
                                                    position: "absolute",
                                                    top: 0,
                                                    right: 14,
                                                    width: 10,
                                                    height: 10,
                                                    bgcolor: "background.paper",
                                                    transform: "translateY(-50%) rotate(45deg)",
                                                    zIndex: 0,
                                                },
                                            },
                                        },
                                    }}
                                    transformOrigin={{ horizontal: "right", vertical: "top" }}
                                    anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
                                >
                                    <MenuItem onClick={handleOpenModalProfile}>
                                        <Avatar /> {userName}
                                    </MenuItem>
                                    <Divider />
                                    <MenuItem onClick={handleLogout}>
                                        <ListItemIcon>
                                            <Logout fontSize="small" />
                                        </ListItemIcon>
                                        Logout
                                    </MenuItem>
                                </Menu>
                            </Box>
                            <Box sx={{ display: { sm: "none", md: "none" } }}>
                                <Image src={AppLogo} alt={""} width={50} height={50} style={{ borderRadius: "50%" }} />
                            </Box>
                        </Toolbar>
                    </AppBar>
                    <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }} aria-label="mailbox folders">
                        <Drawer
                            container={container}
                            variant="temporary"
                            open={mobileOpen}
                            onTransitionEnd={handleDrawerTransitionEnd}
                            onClose={handleDrawerClose}
                            ModalProps={{
                                keepMounted: true,
                            }}
                            sx={{
                                display: { xs: "block", sm: "none" },
                                "& .MuiDrawer-paper": { boxSizing: "border-box", width: drawerWidth, borderRight: "none" },
                            }}
                        >
                            {drawer}
                        </Drawer>
                        <Drawer
                            variant="permanent"
                            sx={{
                                display: { xs: "none", sm: "block" },
                                "& .MuiDrawer-paper": { boxSizing: "border-box", width: drawerWidth, borderRight: "none" },
                            }}
                            open
                        >
                            {drawer}
                        </Drawer>
                    </Box>
                    <Box component="main" sx={{ flexGrow: 1, p: 3, width: { sm: `calc(100% - ${drawerWidth}px)` } }}>
                        <Toolbar />
                        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", my: "14px" }}>
                            <Typography variant="h4" sx={{ textTransform: "capitalize" }}>
                                {pathSegments?.[3]}
                            </Typography>
                            <Box></Box>
                            <Box>
                                <Breadcrumbs maxItems={2} aria-label="breadcrumb" component={"button"} sx={{ border: "0", borderRadius: "0.25rem", p: 1 }}>
                                    <Link href="#" style={{ color: "#000" }}>
                                        <Typography sx={{ textTransform: "capitalize" }}>Home</Typography>
                                    </Link>
                                    <Link href="#" style={{ color: "#000" }}>
                                        <Typography sx={{ textTransform: "capitalize" }}>{pathSegments?.[3]}</Typography>
                                    </Link>
                                </Breadcrumbs>
                            </Box>
                        </Box>
                        <Box
                            sx={{
                                mt: 2,
                                height: "calc(100vh - 170px)",
                                width: "100%",
                                overflow: "auto",
                                bgcolor: "#fff",
                                borderRadius: "0.25rem",
                            }}
                        >
                            {children}
                        </Box>
                    </Box>
                </Box>
                <ToastContainer newestOnTop={true} autoClose={2500} />
                <ModalHandler />
            </ThemeProvider>
        </Provider>
    );
}


