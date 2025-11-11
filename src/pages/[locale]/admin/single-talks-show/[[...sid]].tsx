import React, { useEffect, useMemo, useRef, useState } from "react";
import AdminLayout from "@/layouts/admin";
import {
    Box,
    Button,
    Divider,
    Drawer,
    IconButton,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Stack,
    Switch,
    Typography,
    styled,
    useTheme,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { FaRegTrashCan } from "react-icons/fa6";
import { FaRegEdit } from "react-icons/fa";
import { actions } from "@/redux/store";
import useSessionStorage from "@/utils/hooks/useSessionStorage";
import {
    useCsvTalksUploadMutation,
    useGetTalkVersionsQuery,
    useGetTalkWithDiffrentLaguageQuery,
    useGetTalksDataQuery,
    useTalksStatusMutation,
} from "@/pages/api/talks";
import { isStatusInclude } from "@/utils/validation/response";
import { Edit } from "@mui/icons-material";
import Image from "next/image";
import { MaterialReactTable, useMaterialReactTable } from "material-react-table";
import { useRouteRedirect } from "@/utils/hooks/useRouteRedirect";
import { useSearchParams } from "next/navigation";
import HistoryIcon from "@mui/icons-material/History";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { Close } from "@mui/icons-material";
import { IOSSwitch } from "@/components/shared/switch";
import { createdDateFormate } from "@/utils/validation/array";

const drawerWidth = 240;

const Main = styled("main", { shouldForwardProp: (prop) => prop !== "open" })<{
    open?: boolean;
}>(({ theme }) => ({
    flexGrow: -1,
    // padding: theme.spacing(3),
    transition: theme.transitions.create("margin", {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
    }),
    marginRight: -drawerWidth,
    /**
     * This is necessary to enable the selection of content. In the DOM, the stacking order is determined
     * by the order of appearance. Following this rule, elements appearing later in the markup will overlay
     * those that appear earlier. Since the Drawer comes after the Main content, this adjustment ensures
     * proper interaction with the underlying content.
     */
    position: "relative",
    variants: [
        {
            props: ({ open }) => open,
            style: {
                transition: theme.transitions.create("margin", {
                    easing: theme.transitions.easing.easeOut,
                    duration: theme.transitions.duration.enteringScreen,
                }),
                marginRight: 0,
            },
        },
    ],
}));

const DrawerHeader = styled("div")(({ theme }) => ({
    display: "flex",
    alignItems: "center",
    padding: theme.spacing(0, 1),
    // necessary for content to be below app bar
    ...theme.mixins.toolbar,
    justifyContent: "flex-start",
}));

export default function SingleTalks() {
    const [talksData, setTalksData] = useState([]);
    const [open, setOpen] = useState(false);
    const userId = useSessionStorage("userid");
    const [talkId, setTalkId] = useState("");
    const [talkVersions, setTalkVersions] = useState([]);
    const searchParams = useSearchParams();
    const superiorId = searchParams.get("sid");
    const theme = useTheme();

    console.log("superiorId", superiorId);

    const handleOpenAddUpdateTalks = (data: any) => actions.modal.openTalksCreateEdit({ data, open: true });
    const { data: talksRes } = useGetTalkWithDiffrentLaguageQuery(
        { userId: userId, superiorId: superiorId },
        { skip: !userId || !superiorId, refetchOnFocus: true, refetchOnMountOrArgChange: true }
    );
    const handleTalksDelete = (talksDelete: any) => actions.modal.openDelete({ ...talksDelete, type: "TALKS", open: true });
    const [talksStatusReq] = useTalksStatusMutation();
    const { data: getTalksRes } = useGetTalkVersionsQuery({ talkId: talkId }, { skip: !talkId, refetchOnFocus: true, refetchOnMountOrArgChange: true });
    const { redirect } = useRouteRedirect();

    useEffect(() => {
        if (!isStatusInclude(talksRes?.status)) return;
        setTalksData(talksRes?.data);
    }, [talksRes]);

    useEffect(() => {
        if (!isStatusInclude(getTalksRes?.status)) return;
        setTalkVersions(getTalksRes?.data);
    }, [getTalksRes]);

    const handleChangeIsPublishedStatus = async (publishedStatusItem: any) => {
        const response = await talksStatusReq({ ...publishedStatusItem, userId: userId, status: publishedStatusItem?.status ? 1 : 0 });
        // console.log("response >>>>>>:", response);
    };

    const handleDrawerOpen = () => {
        setOpen(true);
    };

    const handleDrawerClose = () => {
        setOpen(false);
    };

    const columns = [
        {
            accessorKey: "id",
            header: "ID",
            Cell: ({ row }: any) => (talksData as any)?.indexOf(row?.original) + 1, // Display the row order
        },
        {
            accessorKey: "action",
            header: "Action",
            size: 150,
            Cell: ({ row }: any) => {
                return (
                    <Box>
                        {/* <IconButton
                            onClick={() => {
                                handleTalksDelete(row?.original);
                                console.log("row", row?.original);
                            }}
                        >
                            <FaRegTrashCan color="#FF3400" />
                        </IconButton> */}
                        <IconButton
                            onClick={() => {
                                handleOpenAddUpdateTalks(row?.original);
                            }}
                        >
                            <FaRegEdit color="#008000" />
                        </IconButton>
                        <IconButton
                            onClick={() => {
                                handleDrawerOpen();
                                setTalkId(row?.original?._id);
                                console.log("row id", row?.original?._id);
                            }}
                            // sx={[open && { display: "none" }]}
                        >
                            <HistoryIcon />
                        </IconButton>
                    </Box>
                );
            },
        },
        { accessorKey: "title", header: "Title" },
        { accessorKey: "language", header: "Language" },
        {
            accessorKey: "libraryId",
            header: "Library",
            Cell: ({ row }: any) => {
                return <>{row?.original?.libraryId?.[0]}</>;
            },
        },
        { accessorKey: "categoryId", header: "Category" },
        { accessorKey: "tagId", header: "Tag" },
        // { accessorKey: "description", header: "Description" },
        {
            accessorKey: "image",
            header: "Image",
            Cell: ({ row }: any) => <Image src={row?.original?.image} alt={row?.original?.title} height={100} width={100} style={{ objectFit: "cover" }} />,
        },
        {
            accessorKey: "createdAt",
            header: "Created At",
            Cell: ({ row }: any) => <Typography>{createdDateFormate(row?.original?.createdAt)}</Typography>,
        },
        {
            accessorKey: "ispublished",
            header: "Status",
            Cell: ({ row }: any) => {
                return (
                    <IOSSwitch
                        defaultChecked={row?.original?.ispublished === 1 ? true : false}
                        onChange={(e) => {
                            handleChangeIsPublishedStatus({ status: e?.target?.checked, talksId: row?.original?._id });
                        }}
                    />
                );
            },
        },
    ];

    const table = useMaterialReactTable({
        columns,
        data: talksData,
        enableSorting: false,
        enableColumnActions: false,
        muiTableBodyCellProps: {
            // align: "center",
            sx: {
                fontWeight: 600,
            },
        },
    });

    const handleBackButtonClick = useMemo(
        () => (data: any) => {
            const params = { sid: data?.superiorId };
            const queryParams = new URLSearchParams(params).toString();
            console.log("queryParams >>>>>>>>>>>>>>:", queryParams);
            redirect(`/admin/talks`);
        },
        []
    );

    return (
        <Box display={"flex"} p={2.5} gap={2.5}>
            <Main open={open} sx={{ width: open ? "calc(100% - 260px)" : "100%" }}>
                <Box>
                    <Box sx={{ display: "flex", justifyContent: "end", gap: 1, mb: 2 }}>
                        <Button sx={{ p: 1.5, color: "#fff", bgcolor: "#2E3252", borderRadius: 1 }} onClick={handleBackButtonClick}>
                            Back
                        </Button>
                        <Button sx={{ p: 1.5, color: "#fff", bgcolor: "#E98B3E", borderRadius: 1 }} onClick={handleOpenAddUpdateTalks}>
                            Add Language
                        </Button>
                    </Box>
                    <Box mt={2}>
                        <MaterialReactTable table={table} />
                    </Box>
                </Box>
            </Main>
            <Drawer
                sx={{
                    width: drawerWidth,
                    flexShrink: 0,
                    "& .MuiDrawer-paper": {
                        width: drawerWidth,
                        position: "unset",
                        borderLeft: "none",
                        // border: "1px solid #000",
                        boxShadow: "0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12)",
                    },
                    display: open ? "block" : "none",
                    borderLeft: "none",
                    height: "calc(100vh - 212px)",
                }}
                variant="persistent"
                anchor="right"
                open={open}
            >
                <Box sx={{ p: 1.5 }}>
                    <Box display={"flex"} alignItems={"center"} justifyContent={"space-between"}>
                        <IconButton onClick={handleDrawerClose} sx={{ p: 0, m: 0 }}>
                            <Close />
                        </IconButton>
                        <Typography sx={{ textAlign: "center" }}>Version History</Typography>
                    </Box>
                </Box>
                <List>
                    {talkVersions.map((talkVersionsItem: any, index) => (
                        <ListItem key={index + 1} disablePadding>
                            <ListItemButton onClick={() => handleOpenAddUpdateTalks({ ...talkVersionsItem, versionCheck: "CHECK_VERSION" })}>
                                {talkVersionsItem?.versionDate}
                            </ListItemButton>
                        </ListItem>
                    ))}
                </List>
            </Drawer>
        </Box>
    );
}

SingleTalks.getLayout = function getLayout(page: JSX.Element) {
    return <AdminLayout>{page}</AdminLayout>;
};

export const getStaticPaths = async () => ({ paths: [], fallback: false });
export const getStaticProps = async () => {
    if (process.env.EXCLUDE_ADMIN === "true") return { notFound: true } as const;
    return { props: {} } as const;
};
