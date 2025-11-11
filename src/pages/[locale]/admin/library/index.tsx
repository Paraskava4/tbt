import React, { useEffect, useMemo, useState } from "react";
import AdminLayout from "@/layouts/admin";
import { Box, Button, IconButton, TextField, Typography } from "@mui/material";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import Image from "next/image";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { actions } from "@/redux/store";
import { useGetLibraryDataQuery, useSearchLibrearyDataQuery } from "@/pages/api/librarydata";
import useSessionStorage from "@/utils/hooks/useSessionStorage";
import { skip } from "node:test";
import { isStatusInclude } from "@/utils/validation/response";
import { MaterialReactTable, useMaterialReactTable } from "material-react-table";
import { Edit } from "@mui/icons-material";
import { FaRegTrashCan } from "react-icons/fa6";
import { FaRegEdit } from "react-icons/fa";
import { createdDateFormate, isValidArray } from "@/utils/validation/array";
import { useSelector } from "react-redux";

type Props = {};

const Library = (props: Props) => {
    const [libraryData, setLibraryData] = useState([]);
    const [searchLibraryData, setSearchLibraryData] = useState([]);
    const userId = useSessionStorage("userid");
    const [searchText, setSearchText] = useState("");

    const [rowCount, setRowCount] = useState(0);
    const [pagination, setPagination] = useState({
        pageIndex: 0,
        pageSize: 10,
    });
    const [sorting, setSorting] = useState({ sort: "1", name: "firstName" });
    const params = { userId: userId, page: pagination?.pageIndex + 1, limit: pagination?.pageSize, sort: sorting?.sort, fieldName: sorting?.name };
    const searchParams = {
        userId: userId,
        page: pagination?.pageIndex + 1,
        limit: pagination?.pageSize,
        sort: sorting?.sort,
        fieldName: sorting?.name,
        text: searchText,
    };

    // const { data: searchTalksListData } = useSelector((state: any) => state?.search?.talksApi);
    const handleOpenAddFeaturedTalk = (data: any) => actions.modal.openLibraryCreateEdit({ data, open: true });
    const { data: libraryRes, error: libraryError, isFetching: isLibraryFetching } = useGetLibraryDataQuery(params, { skip: !userId, refetchOnFocus: true });
    const {
        data: searchLibraryRes,
        error: searchLibraryError,
        isFetching: isSearchLibraryFetching,
    } = useSearchLibrearyDataQuery(searchParams, { skip: !userId || !searchText, refetchOnFocus: true });
    const handleLibraryDelete = (libraryDelete: any) => actions.modal.openDelete({ ...libraryDelete, type: "LIBRARY", open: true });

    useEffect(() => {
        if (!isStatusInclude(libraryRes?.status)) return;
        setRowCount(libraryRes?.totalRecordCount);
        setLibraryData(libraryRes?.data);
    }, [libraryRes]);

    useEffect(() => {
        if (!searchText && isStatusInclude(libraryRes?.status)) {
            setRowCount(libraryRes?.totalRecordCount);
            setLibraryData(libraryRes?.data);
        }
    }, [libraryRes, searchText]);

    useEffect(() => {
        if (searchText && isStatusInclude(searchLibraryRes?.status)) {
            setRowCount(searchLibraryRes?.totalRecordCount);
            setSearchLibraryData(searchLibraryRes?.data);
        }
    }, [searchLibraryRes, searchText]);

    const columns = [
        // {
        //     accessorKey: "id",
        //     header: "ID",
        //     enableSorting: false,
        //     Cell: ({ row }: any) => (libraryData as any)?.indexOf(row?.original) + 1, // Display the row order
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
        { accessorKey: "language", header: "Language", enableSorting: false },
        { accessorKey: "name", header: "Name" },
        {
            accessorKey: "image",
            header: "Image",
            enableSorting: false,
            Cell: ({ row }: any) => <Image src={row?.original?.image} alt={row?.original?.title} height={100} width={100} style={{ objectFit: "cover" }} />,
        },
        {
            accessorKey: "createdAt",
            header: "Created At",
            enableSorting: false,
            Cell: ({ row }: any) => <Typography>{createdDateFormate(row?.original?.createdAt)}</Typography>,
        },
        {
            accessorKey: "action",
            header: "Action",
            enableSorting: false,
            size: 150,
            Cell: ({ row }: any) => {
                return (
                    <Box>
                        <IconButton
                            onClick={() => {
                                handleLibraryDelete(row?.original);
                            }}
                        >
                            <FaRegTrashCan color="#ff0000" />
                        </IconButton>
                        <IconButton
                            onClick={() => {
                                handleOpenAddFeaturedTalk(row?.original);
                            }}
                        >
                            <FaRegEdit color="#008000" />
                        </IconButton>
                    </Box>
                );
            },
        },
    ];

    const dataToDisplay = useMemo(() => {
        if (searchText && !isValidArray(searchLibraryData)) {
            return [];
        }
        if (isValidArray(searchLibraryData) && searchText) {
            return searchLibraryData;
        }
        if (isValidArray(libraryData)) {
            return libraryData;
        }
        return [];
    }, [searchText, searchLibraryData, libraryData]);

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
        muiToolbarAlertBannerProps:
            libraryError || searchLibraryError
                ? {
                      color: "error",
                      children: "Error loading data",
                  }
                : undefined,
        state: {
            ...{ pagination },
            isLoading: isLibraryFetching || isSearchLibraryFetching,
        },
        rowCount: rowCount,
        muiTableBodyCellProps: {
            // align: "center",
            sx: {
                fontWeight: 600,
            },
        },
    });

    return (
        <Box p={2.5}>
            <Box sx={{ display: "flex", gap: 1, mb: 2 }}>
                <Box width={"100%"}>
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
                <Box>
                    <Button sx={{ p: 2, color: "#fff", bgcolor: "#E98B3E", borderRadius: 1, textWrap: "nowrap" }} onClick={(e) => handleOpenAddFeaturedTalk(e)}>
                        Add Library
                    </Button>
                </Box>
            </Box>
            <Box mt={2}>
                <MaterialReactTable table={table} />
            </Box>
        </Box>
    );
};

export default Library;

Library.getLayout = function getLayout(page: JSX.Element) {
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
