import React, { useEffect, useMemo, useState } from "react";
import AdminLayout from "@/layouts/admin";
import { Box, Button, IconButton, TextField, Typography } from "@mui/material";
import { actions } from "@/redux/store";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import useSessionStorage from "@/utils/hooks/useSessionStorage";
import { useGetTagDataQuery, useSearchTagDataQuery } from "@/pages/api/tag";
import { isStatusInclude } from "@/utils/validation/response";
import { Edit } from "@mui/icons-material";
import { MaterialReactTable, useMaterialReactTable } from "material-react-table";
import { FaRegTrashCan } from "react-icons/fa6";
import { FaRegEdit } from "react-icons/fa";
import { createdDateFormate, isValidArray } from "@/utils/validation/array";
import { useSelector } from "react-redux";

type Props = {};

const Tags = (props: Props) => {
    const [tagData, setTagData] = useState([]);
    const [searchTagData, setSearchTagData] = useState([]);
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

    const handleOpenAddUpdateTag = (data: any) => actions.modal.openTagsCreateEdit({ data, open: true });
    const { data: tagRes, error: tagError, isFetching: isTagFetching } = useGetTagDataQuery(params, { skip: !userId, refetchOnFocus: true });
    const {
        data: searchTagRes,
        error: searchTagError,
        isFetching: isSearchTagFetching,
    } = useSearchTagDataQuery(searchParams, { skip: !userId || !searchText, refetchOnFocus: true });
    const handleTagDelete = (tagDelete: any) => actions.modal.openDelete({ ...tagDelete, type: "TAGS", open: true });

    useEffect(() => {
        if (!searchText && isStatusInclude(tagRes?.status)) {
            setRowCount(tagRes?.totalRecordCount);
            setTagData(tagRes?.data);
        }
    }, [tagRes, searchText]);

    useEffect(() => {
        if (searchText && isStatusInclude(searchTagRes?.status)) {
            setRowCount(searchTagRes?.totalRecordCount);
            setSearchTagData(searchTagRes?.data);
        }
    }, [searchTagRes, searchText]);

    const columns = [
        // {
        //     accessorKey: "id",
        //     header: "ID",
        //     enableSorting: false,
        //     Cell: ({ row }: any) => (tagData as any)?.indexOf(row?.original) + 1, // Display the row order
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
            accessorKey: "createdAt",
            header: "Created At",
            enableSorting: false,
            Cell: ({ row }: any) => <Typography>{createdDateFormate(row?.original?.createdAt)}</Typography>,
        },
        {
            accessorKey: "action",
            header: "Action",
            size: 150,
            enableSorting: false,
            Cell: ({ row }: any) => {
                return (
                    <Box>
                        <IconButton
                            onClick={() => {
                                handleTagDelete(row?.original);
                            }}
                        >
                            <FaRegTrashCan color="#ff0000" />
                        </IconButton>
                        <IconButton
                            onClick={() => {
                                handleOpenAddUpdateTag(row?.original);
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
        if (searchText && !isValidArray(searchTagData)) {
            return [];
        }
        if (isValidArray(searchTagData) && searchText) {
            return searchTagData;
        }
        if (isValidArray(tagData)) {
            return tagData;
        }
        return [];
    }, [searchText, searchTagData, tagData]);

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
            tagError || searchTagError
                ? {
                      color: "error",
                      children: "Error loading data",
                  }
                : undefined,
        state: {
            ...{ pagination },
            isLoading: isTagFetching || isSearchTagFetching,
        },
        muiCircularProgressProps: {
            color: "primary",
            thickness: 5,
            size: 55,
        },
        rowCount: rowCount,
        muiTableBodyCellProps: {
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
                    <Button sx={{ p: 2, color: "#fff", bgcolor: "#E98B3E", borderRadius: 1, textWrap: "nowrap" }} onClick={(e) => handleOpenAddUpdateTag(e)}>
                        Add Tags
                    </Button>
                </Box>
            </Box>
            {/* <Box sx={{ height: "calc(100vh - 277px)", width: "100%" }}>
                <DataGrid
                    rows={rows}
                    columns={columns}
                    sx={{ border: 0 }}
                    onRowClick={(e) => {
                        console.log(e);
                    }}
                    disableColumnMenu
                    rowSelection={false}
                />
            </Box> */}
            <Box mt={2}>
                <MaterialReactTable table={table} />
            </Box>
        </Box>
    );
};

export default Tags;

Tags.getLayout = function getLayout(page: JSX.Element) {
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
