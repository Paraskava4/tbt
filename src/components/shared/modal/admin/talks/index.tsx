import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { actions } from "@/redux/store";
import { API } from "@/utils/constants/api/schemas";
import CommonModal from "@/components/commonModal/commonModal";
import {
    MRT_Table, //import alternative sub-component if we do not want toolbars
    type MRT_ColumnDef,
    useMaterialReactTable,
} from "material-react-table";
import { Box, Typography } from "@mui/material";
const { TAGS_CREATE_UPDATE } = API.ADMIN;

const TalksDuplicateAndErrorData = () => {
    const dispatch = useDispatch();
    const { open, data } = useSelector((state: any) => state?.modal?.talksDuplicateAndErrorData);
    const handleClose = () => {
        dispatch(actions.modal.closeTalksDuplicateAndErrorData());
    };

    const isEditable = data?.data?._id;
    console.log("data", data);

    const columns = [
        {
            accessorKey: "id",
            header: "ID",
            Cell: ({ row }: any) => (data?.data?.duplicatedata as any)?.indexOf(row?.original) + 1, // Display the row order
        },
        { accessorKey: "title", header: "Title" },
        { accessorKey: "language", header: "Language" },
    ];
    const error_columns = [
        {
            accessorKey: "id",
            header: "ID",
            Cell: ({ row }: any) => (data?.data?.errordata as any)?.indexOf(row?.original) + 1, // Display the row order
        },
        { accessorKey: "title", header: "Title" },
        { accessorKey: "language", header: "Language" },
    ];

    const table = useMaterialReactTable({
        columns,
        data: data?.data?.duplicatedata,
        enableKeyboardShortcuts: false,
        enableColumnActions: false,
        enableColumnFilters: false,
        enablePagination: false,
        enableSorting: false,
        mrtTheme: (theme) => ({
            baseBackgroundColor: theme.palette.background.default, //change default background color
        }),
        muiTableBodyRowProps: { hover: false },
        muiTableProps: {
            sx: {
                border: "1px solid rgba(81, 81, 81, .5)",
                caption: {
                    captionSide: "top",
                },
            },
        },
        muiTableHeadCellProps: {
            sx: {
                border: "1px solid rgba(81, 81, 81, .5)",
                fontStyle: "italic",
                fontWeight: "800",
            },
        },
        muiTableBodyCellProps: {
            sx: {
                border: "1px solid rgba(81, 81, 81, .5)",
            },
        },
    });
    const error_table = useMaterialReactTable({
        columns: error_columns,
        data: data?.data?.errordata || [],
        enableKeyboardShortcuts: false,
        enableColumnActions: false,
        enableColumnFilters: false,
        enablePagination: false,
        enableSorting: false,
        mrtTheme: (theme) => ({
            baseBackgroundColor: theme.palette.background.default, //change default background color
        }),
        muiTableBodyRowProps: { hover: false },
        muiTableProps: {
            sx: {
                border: "1px solid rgba(81, 81, 81, .5)",
                caption: {
                    captionSide: "top",
                },
            },
        },
        muiTableHeadCellProps: {
            sx: {
                border: "1px solid rgba(81, 81, 81, .5)",
                fontStyle: "italic",
                fontWeight: "800",
            },
        },
        muiTableBodyCellProps: {
            sx: {
                border: "1px solid rgba(81, 81, 81, .5)",
            },
        },
    });

    return (
        <CommonModal open={open} onClose={handleClose} width="md" title="Summery">
            <Box sx={{ maxHeight: "600px", overflow: "auto" }}>
                <Typography variant="h5" sx={{ my: 2 }}>
                    Talks Duplicate Data
                </Typography>
                <MRT_Table table={table} />
                <Typography variant="h5" sx={{ my: 2 }}>
                    Talks Error Data
                </Typography>
                <MRT_Table table={error_table} />
            </Box>
        </CommonModal>
    );
};

export default TalksDuplicateAndErrorData;
