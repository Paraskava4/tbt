import React, { useEffect, useMemo, useState } from "react";
import AdminLayout from "@/layouts/admin";
import { Box, Button, IconButton, TextField, Typography } from "@mui/material";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import Image from "next/image";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { actions } from "@/redux/store";
import useSessionStorage from "@/utils/hooks/useSessionStorage";
import { useGetCategoryDataQuery, useSearchCategoryDataQuery } from "@/pages/api/category";
import { isStatusInclude } from "@/utils/validation/response";
import { Edit } from "@mui/icons-material";
import { MaterialReactTable, useMaterialReactTable } from "material-react-table";
import { FaRegTrashCan } from "react-icons/fa6";
import { FaRegEdit } from "react-icons/fa";
import { createdDateFormate, isValidArray } from "@/utils/validation/array";
import { useSelector } from "react-redux";

type Props = {};

const Category = (props: Props) => {
    const [categoryData, setCategoryData] = useState([]);
    const [searchCategoryData, setSearchCategoryData] = useState([]);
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

    const handleOpenAddUpdateCategory = (data: any) => actions.modal.openCategoryCreateEdit({ data, open: true });
    const {
        data: getCategoryDataRes,
        error: categoryError,
        isFetching: isCategoryFetching,
    } = useGetCategoryDataQuery(params, { skip: !userId, refetchOnFocus: true });
    const {
        data: searchCategoryDataRes,
        error: searchCategoryError,
        isFetching: isSearchCategoryFetching,
    } = useSearchCategoryDataQuery(searchParams, { skip: !userId || !searchText, refetchOnFocus: true });
    const handleCategoryDelete = (categoryDelete: any) => actions.modal.openDelete({ ...categoryDelete, type: "CATEGORY", open: true });

    useEffect(() => {
        if (!searchText && isStatusInclude(getCategoryDataRes?.status)) {
            setRowCount(getCategoryDataRes?.totalRecordCount);
            setCategoryData(getCategoryDataRes?.data);
        }
    }, [getCategoryDataRes, searchText]);

    useEffect(() => {
        if (searchText && isStatusInclude(searchCategoryDataRes?.status)) {
            setRowCount(searchCategoryDataRes?.totalRecordCount);
            setSearchCategoryData(searchCategoryDataRes?.data);
        }
    }, [searchCategoryDataRes, searchText]);

    const columns = [
        // {
        //     accessorKey: "id",
        //     header: "ID",
        //     enableSorting: false,

        //     Cell: ({ row }: any) => (categoryData as any)?.indexOf(row?.original) + 1, // Display the row order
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
                                handleCategoryDelete(row?.original);
                            }}
                        >
                            <FaRegTrashCan color="#ff0000" />
                        </IconButton>
                        <IconButton
                            onClick={() => {
                                handleOpenAddUpdateCategory(row?.original);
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
        if (searchText && !isValidArray(searchCategoryData)) {
            return [];
        }
        if (isValidArray(searchCategoryData) && searchText) {
            return searchCategoryData;
        }
        if (isValidArray(categoryData)) {
            return categoryData;
        }
        return [];
    }, [searchText, searchCategoryData, categoryData]);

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
            categoryError || searchCategoryError
                ? {
                      color: "error",
                      children: "Error loading data",
                  }
                : undefined,
        state: {
            ...{ pagination },
            isLoading: isCategoryFetching || isSearchCategoryFetching,
        },
        muiCircularProgressProps: {
            color: "primary",
            thickness: 5,
            size: 55,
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
                    <Button
                        sx={{ p: 2, color: "#fff", bgcolor: "#E98B3E", borderRadius: 1, textWrap: "nowrap" }}
                        onClick={(e) => handleOpenAddUpdateCategory(e)}
                    >
                        Add Category
                    </Button>
                </Box>
            </Box>
            {/* <Box sx={{ height: "calc(100vh - 277px)", width: "100%" }}> */}
            {/* <DataGrid
                    rows={rows}
                    columns={columns}
                    sx={{ border: 0 }}
                    onRowClick={(e) => {
                        console.log(e);
                    }}
                    disableColumnMenu
                    rowSelection={false}
                /> */}
            {/* </Box> */}
            <Box mt={2}>
                <MaterialReactTable table={table} />
            </Box>
        </Box>
    );
};

export default Category;

Category.getLayout = function getLayout(page: JSX.Element) {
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
