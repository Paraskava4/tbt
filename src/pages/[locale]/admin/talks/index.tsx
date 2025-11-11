import React, { useEffect, useMemo, useRef, useState } from "react";
import AdminLayout from "@/layouts/admin";
import { DataGrid, GridColDef, GridSearchIcon } from "@mui/x-data-grid";
import { Box, Button, FormLabel, IconButton, InputAdornment, Switch, TextField, Typography } from "@mui/material";
import { actions } from "@/redux/store";
import useSessionStorage from "@/utils/hooks/useSessionStorage";
import { useCsvTalksUploadMutation, useGetTalksDataQuery, useSearchTalkDataQuery, useTalksStatusMutation } from "@/pages/api/talks";
import { isStatusInclude } from "@/utils/validation/response";
import Image from "next/image";
import { MaterialReactTable, useMaterialReactTable, type MRT_Icons } from "material-react-table";
// import { mkConfig, generateCsv, download } from "export-to-csv";
import Papa from "papaparse"; // Optional if using papaparse
import { saveAs } from "file-saver";
import { prepareFormData } from "@/utils/constants/api/formData";
import { createdDateFormate, isValidArray } from "@/utils/validation/array";
import { useRouteRedirect } from "@/utils/hooks/useRouteRedirect";
import parse from "html-react-parser";
import { IOSSwitch } from "@/components/shared/switch";
import { FaEye, FaEyeSlash, FaRegTrashCan, FaSort } from "react-icons/fa6";
import { FaRegEdit } from "react-icons/fa";
import SearchInput, { SearchNames } from "@/components/shared/search";
import { useSelector } from "react-redux";
import { useRouter as useNextRouter } from "next/router";
import { i18nConfig } from "../../../../../i18n";
import { languageDetector } from "@/utils/lib/languageDetector";

type Props = {};

const Talks = (props: Props) => {
    const [talksData, setTalksData] = useState([]);
    const [searchTalksData, setSearchTalksData] = useState([]);
    const [searchText, setSearchText] = useState("");
    const userId = useSessionStorage("userid");
    const nextRouter = useNextRouter();

    const [rowCount, setRowCount] = useState(0);
    const [pagination, setPagination] = useState({
        pageIndex: 0,
        pageSize: 10,
    });
    const [sorting, setSorting] = useState({ sort: "1", name: "firstName" });

    const detectedLng = i18nConfig.locales.includes(String(nextRouter.query.locale)) ? String(nextRouter.query.locale) : languageDetector.detect();

    console.log("detectedLng", detectedLng);

    const params = {
        userId: userId,
        page: pagination?.pageIndex + 1,
        limit: pagination?.pageSize,
        sort: sorting?.sort,
        fieldName: sorting?.name,
        language: detectedLng,
    };
    const searchParams = {
        ...params,
        text: searchText,
    };

    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const handleOpenAddUpdateTalks = (data: any) => actions.modal.openTalksCreateEdit({ data, open: true });
    const handleOpenSendNotification = (data: any) => actions.modal.openSendNotification({ data, open: true });
    const {
        data: talksRes,
        isLoading: isLoadingTalkData,
        isFetching: isFetchingTalkData,
        error: talksError,
    } = useGetTalksDataQuery({ params }, { skip: !userId || (searchText as any), refetchOnFocus: true, refetchOnMountOrArgChange: true });

    const {
        data: searchTalksRes,
        isLoading: isSearchingTalkData,
        isFetching: isFetchingSearchTalkData,
        error: searchTalkError,
    } = useSearchTalkDataQuery(searchParams, {
        skip: !userId || !searchText,
        refetchOnFocus: true,
        refetchOnMountOrArgChange: true,
    });
    const handleTalksDelete = (talksDelete: any) => actions.modal.openDelete({ ...talksDelete, type: "TALKS", open: true });
    const [CsvTalksUploadReq] = useCsvTalksUploadMutation();
    const [talksStatusReq] = useTalksStatusMutation();
    const { redirect } = useRouteRedirect();

    const columns: any = useMemo(
        () => [
            // {
            //     accessorKey: "id",
            //     header: "ID",
            //     size: 50,
            //     enableSorting: false,
            //     Cell: ({ row }: any) => {
            //         return <Box>{(talksData as any)?.indexOf(row?.original) + 1}</Box>;
            //     }, // Display the row order
            // },
            {
                size: 50,
                accessorKey: "index",
                header: "Index",
                enableSorting: false,
                Cell: ({ row }: any) => {
                    return <>{row.index + 1}</>;
                },
            },
            {
                accessorKey: "action",
                header: "Action",
                size: 50,
                enableSorting: false,
                Cell: ({ row }: any) => {
                    return (
                        <Box>
                            <Box>
                                <IconButton
                                    onClick={() => {
                                        handleTalksDelete(row?.original);
                                    }}
                                >
                                    <FaRegTrashCan color="#FF3400" />
                                </IconButton>
                            </Box>
                            <Box>
                                <IconButton
                                    onClick={() => {
                                        handleOpenAddUpdateTalks(row?.original);
                                    }}
                                >
                                    <FaRegEdit color="#008000" />
                                </IconButton>
                            </Box>
                        </Box>
                    );
                },
            },
            {
                accessorKey: "title",
                header: "Title",
                size: 88, // sets default width
                enableSorting: true, // Sorting is enabled by default
                muiTableHeadCellProps: {
                    sx: (theme: any) => ({
                        width: "88px",
                        minWidth: "88px",
                        maxWidth: "88px",
                        // Hide sort icon on sm and md devices
                        "& .MuiTableSortLabel-icon": {
                            display: {
                                xs: "inline-flex", // Hide on extra-small devices
                                sm: "inline-flex", // Hide on small devices
                                md: "inline-flex", // Hide on medium devices
                                lg: "inline-flex", // Show on large devices and up
                            },
                        },
                    }),
                },
                muiTableBodyCellProps: {
                    sx: {
                        width: "100px",
                        minWidth: "100px",
                        maxWidth: "100px",
                        fontWeight: 700,
                        whiteSpace: "nowrap",
                        textWrap: "wrap",
                    },
                },
            },
            {
                accessorKey: "language",
                header: "Language",
                enableSorting: false,
                size: 88, // sets default width
                muiTableHeadCellProps: {
                    sx: {
                        width: "100px",
                        minWidth: "100px",
                        maxWidth: "100px",
                    },
                },
                muiTableBodyCellProps: {
                    sx: {
                        width: "100px",
                        minWidth: "100px",
                        maxWidth: "100px",
                        // overflow: "hidden",
                        // textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                        fontWeight: 700,
                    },
                },
            },
            // {
            //     accessorKey: "libraryId",
            //     header: "Library",
            //     Cell: ({ row }: any) => {
            //         return <>{row?.original?.libraryId?.[0]}</>;
            //     },
            //     size: 50,
            // },
            {
                accessorKey: "categoryId",
                header: "Category",
                enableSorting: false,
                size: 50,
                Cell: ({ row }: any) => {
                    console.log("row", row);

                    return (
                        <React.Fragment>
                            {row?.original?.categoryId?.map((categoryItem: any, index: number, array: any[]) => (
                                <Box key={index + 1}>
                                    {categoryItem}
                                    {index < array.length - 1 ? ", " : ""}
                                </Box>
                            ))}
                        </React.Fragment>
                    );
                },
            },
            {
                accessorKey: "tagId",
                header: "Tag",
                enableSorting: false,
                size: 50,
                Cell: ({ row }: any) => {
                    console.log("row", row);

                    return (
                        <>
                            {row?.original?.tagId?.map((tagItem: any, index: number, array: any[]) => (
                                <Box key={index + 1}>
                                    {tagItem}
                                    {index < array.length - 1 ? ", " : ""}
                                </Box>
                            ))}
                        </>
                    );
                },
            },
            {
                accessorKey: "description",
                header: "Description",
                enableSorting: false,
                Cell: ({ row }: any) => {
                    const description = row?.original?.description;

                    const containsImage = /<img[^>]*>/i.test(description);
                    const sanitizedDescription = containsImage ? description.replace(/<img[^>]*>/g, "") : description;

                    return (
                        <Box
                            sx={{
                                width: 150,
                                display: "-webkit-box",
                                WebkitLineClamp: 4,
                                WebkitBoxOrient: "vertical",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                iframe: {
                                    display: "none",
                                },
                            }}
                        >
                            {sanitizedDescription ? parse(sanitizedDescription) : ""}
                        </Box>
                    );
                },
                size: 100,
            },
            {
                accessorKey: "image",
                header: "Image",
                enableSorting: false,
                Cell: ({ row }: any) => <Image src={row?.original?.image} alt={row?.original?.title} height={100} width={100} style={{ objectFit: "cover" }} />,
                size: 50,
            },
            {
                accessorKey: "createdAt",
                header: "Created At",
                size: 50,
                enableSorting: false,
                Cell: ({ row }: any) => <Typography>{createdDateFormate(row?.original?.createdAt)}</Typography>,
            },
            {
                accessorKey: "ispublished",
                header: "Status",
                enableSorting: false,
                Cell: ({ row }: any) => {
                    return (
                        <>
                            <IOSSwitch
                                checked={row?.original?.ispublished}
                                onChange={(e) => {
                                    handleChangeIsPublishedStatus({ status: e?.target?.checked, talksId: row?.original?._id });
                                }}
                            />
                        </>
                    );
                },
                size: 50,
            },
            {
                accessorKey: "-",
                header: "Details",
                enableSorting: false,
                Cell: ({ row }: any) => {
                    return (
                        <Box textAlign={"center"}>
                            <Button
                                sx={{ p: 1.5, width: "10.7rem", color: "#fff", bgcolor: "#2E3252", borderRadius: 1, textWrap: "nowrap" }}
                                onClick={() => {
                                    handleOnTalkCardClick(row?.original);
                                }}
                            >
                                View-details
                            </Button>
                            <Button
                                sx={{ p: 1.5, color: "#fff", bgcolor: "#E98B3E", borderRadius: 1, textWrap: "nowrap", mt: 1 }}
                                onClick={() => {
                                    handleOpenSendNotification(row?.original);
                                }}
                            >
                                Send Notification
                            </Button>
                        </Box>
                    );
                },
            },
        ],
        [talksData]
    );

    useEffect(() => {
        if (!searchText && isStatusInclude(talksRes?.status)) {
            setRowCount(talksRes?.totalRecordCount);
            setTalksData(talksRes?.data);
        }
    }, [talksRes, searchText]);

    useEffect(() => {
        if (searchText && isStatusInclude(searchTalksRes?.status)) {
            setRowCount(searchTalksRes?.totalRecordCount);
            setSearchTalksData(searchTalksRes?.data);
        }
    }, [searchTalksRes, searchText]);

    const handleChangeIsPublishedStatus = async (publishedStatusItem: any) => {
        const response = await talksStatusReq({ ...publishedStatusItem, userId: userId, status: publishedStatusItem?.status ? 1 : 0 });
        // console.log("response >>>>>>:", response);
    };

    const handleOnTalkCardClick = useMemo(
        () => (data: any) => {
            const params = { sid: data?.superiorId };
            const queryParams = new URLSearchParams(params).toString();
            console.log("queryParams >>>>>>>>>>>>>>:", queryParams);
            redirect(`/admin/single-talks-show?${queryParams}`);
        },
        []
    );

    const dataToDisplay = useMemo(() => {
        if (searchText && !isValidArray(searchTalksData)) {
            return [];
        }
        if (isValidArray(searchTalksData) && searchText) {
            return searchTalksData;
        }
        if (isValidArray(talksData)) {
            return talksData;
        }
        return [];
    }, [searchText, searchTalksData, talksData]);

    const table = useMaterialReactTable({
        columns,
        data: dataToDisplay,
        // enableSorting: false,
        enableColumnActions: false,
        enableTopToolbar: false,
        initialState: { showColumnFilters: false },
        manualSorting: true,
        manualPagination: true,
        onPaginationChange: (updater: any) => {
            const newState: any = typeof updater === "function" ? updater(pagination) : updater;
            setPagination(newState); // Update local state
            return newState.pageSize; // If the function needs to return pageSize
        },
        onSortingChange: (e: any) => {
            const sortDirection = sorting.sort === "1" ? "-1" : "1";
            const fieldName = e()?.[0]?.id;
            return setSorting({ sort: sortDirection, name: fieldName });
        },
        rowCount: rowCount,
        muiToolbarAlertBannerProps:
            talksError || searchTalkError
                ? {
                      color: "error",
                      children: "Error loading data",
                  }
                : undefined,
        state: {
            ...{ pagination },
            isLoading: isFetchingTalkData || isFetchingSearchTalkData,
        },
        muiCircularProgressProps: {
            color: "primary",
            thickness: 5,
            size: 55,
        },
        muiTableHeadCellProps: {
            align: "center",
        },
        muiTableBodyCellProps: {
            align: "center",
            sx: {
                fontWeight: 600,
            },
        },
    });

    const handleExportCSV = () => {
        const csvData = talksData.map((talk: any, index) => ({
            sku: index + 1,
            language: talk?.language,
            library: talk?.libraryId?.[0] || "",
            title: talk?.title,
            category: talk?.categoryId,
            tag: talk?.tagId,
            description: talk?.description,
            image: talk?.image,
            talksId: index + 1,
        }));

        // Using papaparse (if installed) to convert to CSV
        const csv = Papa.unparse(csvData);

        // Create a blob from the CSV string
        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });

        // Use FileSaver.js to trigger the download
        saveAs(blob, "talks_data.csv");
    };

    const handleUploadCsvFile = async (eData: any) => {
        const response = await CsvTalksUploadReq(prepareFormData({ csvfile: eData?.target?.files?.[0], userId: userId }));
        if (isStatusInclude(response?.data?.status)) {
            if (isValidArray(response?.data?.duplicatedata)) {
                actions.modal.openTalksDuplicateAndErrorData({ data: { duplicatedata: response?.data?.duplicatedata }, open: true });
            }
            if (isValidArray(response?.data?.errordata)) {
                actions.modal.openTalksDuplicateAndErrorData({ data: { errordata: response?.data?.errordata }, open: true });
            }
        }
    };

    const handleButtonClick = () => {
        if (fileInputRef.current) {
            fileInputRef.current.click(); // Programmatically trigger the file input click
        }
    };

    return (
        <Box p={2.5}>
            <Box sx={{ display: "flex", justifyContent: "space-between", width: "100%", gap: 2 }}>
                <Box sx={{ flexGrow: "1" }}>
                    <TextField
                        value={searchText}
                        fullWidth
                        placeholder="Search"
                        onChange={(e) => {
                            setSearchText(e.target.value);
                        }}
                        style={{ height: "20px", padding: "0px" }}
                    />
                </Box>
                <Box sx={{ display: "flex", justifyContent: "end", gap: 1, mb: 2 }}>
                    <Button sx={{ p: 2, color: "#fff", bgcolor: "#E98B3E", borderRadius: 1, textWrap: "nowrap" }} onClick={handleExportCSV}>
                        export .csv
                    </Button>
                    <Button sx={{ p: 2, color: "#fff", bgcolor: "#E98B3E", borderRadius: 1, textWrap: "nowrap" }} onClick={(e) => handleOpenAddUpdateTalks(e)}>
                        Add Talks
                    </Button>
                    <Button sx={{ p: 2, color: "#fff", bgcolor: "#2E3252", borderRadius: 1, textWrap: "nowrap" }} onClick={handleButtonClick}>
                        Bulk Upload
                    </Button>
                    <TextField
                        type="file"
                        id="csvFile"
                        sx={{ display: "none" }}
                        inputRef={fileInputRef}
                        onChange={(e) => {
                            handleUploadCsvFile(e);
                        }}
                    />
                </Box>
            </Box>

            <Box mt={2}>
                <MaterialReactTable table={table} />
            </Box>
        </Box>
    );
};

export default Talks;

Talks.getLayout = function getLayout(page: JSX.Element) {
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
