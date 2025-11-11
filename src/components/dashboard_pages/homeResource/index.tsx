import React, { useEffect, useState } from "react";
import { Box, Button, IconButton } from "@mui/material";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { actions } from "@/redux/store";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import Image from "next/image";
import { useCreateResourceTalkChangePositionMutation, useGetResourceTalksListQuery } from "@/pages/api/resourceTalks";
import useSessionStorage from "@/utils/hooks/useSessionStorage";
import { isStatusInclude } from "@/utils/validation/response";
import { MaterialReactTable, useMaterialReactTable } from "material-react-table";
import { useCreateChangePositionMutation } from "@/pages/api/homeFeatured";
import { FaRegTrashCan } from "react-icons/fa6";

type Props = {};

const HomeResource = (props: Props) => {
    const [resourceTalksListData, setResourceTalksList] = useState([]);
    const userId = useSessionStorage("userid");
    const handleOpenAddFeaturedTalk = (searchData: any) => actions.modal.openAddFeaturedTalk({ ...searchData, type: "HOME_RESOURCE_TALK", open: true });
    const handleFeaturedTalkDelete = (featuredTalkDelete: any) => actions.modal.openDelete({ ...featuredTalkDelete, type: "HOME_RESOURCE_TALK", open: true });
    const { data: resourceTalksListRes } = useGetResourceTalksListQuery({ userId: userId }, { skip: !userId, refetchOnFocus: true });
    const [changePositionReq] = useCreateResourceTalkChangePositionMutation();

    useEffect(() => {
        if (!isStatusInclude(resourceTalksListRes?.status)) return;
        setResourceTalksList(resourceTalksListRes?.data);
    }, [resourceTalksListRes]);

    console.log("resourceTalksListData >>>>>>:", resourceTalksListData);

    const columns = [
        {
            accessorKey: "id",
            header: "ID",
            size: 80,
            Cell: ({ row }: any) => (resourceTalksListData as any)?.indexOf(row?.original) + 1, // Display the row order
        },
        {
            accessorKey: "title",
            header: "Title",
            size: 150,
        },
        {
            accessorKey: "image",
            header: "Image",
            Cell: ({ row }: any) => <Image src={row?.original?.image} alt={row?.original?.title} height={100} width={100} style={{ objectFit: "cover" }} />,
        },
        {
            accessorKey: "action",
            header: "Action",
            size: 150,
            Cell: ({ row }: any) => {
                return (
                    <Box>
                        <IconButton
                            onClick={() => {
                                handleFeaturedTalkDelete(row?.original);
                            }}
                        >
                            <FaRegTrashCan color="#ff0000" />
                        </IconButton>
                    </Box>
                );
            },
        },
    ];

    const table = useMaterialReactTable({
        columns,
        data: resourceTalksListData,
        enableRowOrdering: true,
        enableSorting: false,
        enableColumnActions: false,
        enablePagination: false,
        muiTableBodyCellProps: {
            // align: "center",
            sx: {
                fontWeight: 600,
            },
        },
        muiRowDragHandleProps: ({ table }) => ({
            onDragEnd: async () => {
                const { draggingRow, hoveredRow } = table?.getState();
                if (hoveredRow && draggingRow) {
                    const reorderedData = [...resourceTalksListData]; // Create a copy of the array
                    const [movedRow] = reorderedData?.splice(draggingRow?.index, 1); // Remove the dragging row
                    reorderedData?.splice((hoveredRow as any)?.index, 0, movedRow); // Insert it at the new position
                    const getNewArrayOfIds = reorderedData?.map((reorderedDataItem: any) => {
                        return reorderedDataItem?._id;
                    });
                    setResourceTalksList(reorderedData); // Update the state with the new order
                    const response = await changePositionReq({ position: getNewArrayOfIds });
                }
            },
        }),
    });

    return (
        <Box>
            <Box sx={{ display: "flex", justifyContent: "end", gap: 1 }}>
                <Button sx={{ p: 1.5, color: "#fff", bgcolor: "#E98B3E", borderRadius: 1 }} onClick={handleOpenAddFeaturedTalk}>
                    Add Featured Talk
                </Button>
            </Box>
            <Box mt={2}>
                <MaterialReactTable table={table} />
            </Box>
        </Box>
    );
};

export default HomeResource;

HomeResource.showLayout = false;
