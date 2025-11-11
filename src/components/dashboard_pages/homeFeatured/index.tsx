import React, { useEffect, useState } from "react";
import { Box, Button, IconButton, Typography } from "@mui/material";
import { MRT_Row, MaterialReactTable, useMaterialReactTable } from "material-react-table";
import Image from "next/image";
import {
    useCreateChangePositionMutation,
    useDeleteFeaturedTalkMutation,
    useGetFeaturedTalksListQuery,
    useGetScheduledFeaturedTalkQuery,
} from "@/pages/api/homeFeatured";
import useSessionStorage from "@/utils/hooks/useSessionStorage";
import { isStatusInclude } from "@/utils/validation/response";
import { actions } from "@/redux/store";
import { FaRegTrashCan } from "react-icons/fa6";
import { FaRegEdit } from "react-icons/fa";
import { isValidArray } from "@/utils/validation/array";

type Props = {};
const HomeFeatured = (props: Props) => {
    const [featuredTalkData, setFeaturedTalkData] = useState([]);
    const userId = useSessionStorage("userid");

    const handleOpenSendNotification = (searchData: any) => actions.modal.openSendNotification({ searchData, open: true });
    const handleOpenAddFeaturedTalk = (searchData: any) => actions.modal.openAddFeaturedTalk({ searchData, type: "HOME_FEATURED_TALK", open: true });
    const handleFeaturedTalkDelete = (featuredTalkDelete: any) => actions.modal.openDelete({ ...featuredTalkDelete, type: "HOME_FEATURED_TALK", open: true });
    const { data: getSeduleTalkListRes } = useGetScheduledFeaturedTalkQuery({ userId: userId }, { skip: !userId });

    const { data: featuredTalkListRes } = useGetFeaturedTalksListQuery(
        { userId: userId },
        { skip: !userId, refetchOnFocus: true, refetchOnMountOrArgChange: true }
    );
    const [changePositionReq] = useCreateChangePositionMutation();

    useEffect(() => {
        if (!isStatusInclude(featuredTalkListRes?.status)) return;
        setFeaturedTalkData(featuredTalkListRes?.data);
    }, [featuredTalkListRes]);

    const [filteredData, setFilteredData] = useState<any[]>([]);

    useEffect(() => {
        if (!isStatusInclude(getSeduleTalkListRes?.status) && !isStatusInclude(featuredTalkListRes?.status)) return;
        const updatedFeaturedTalkList =
            isValidArray(featuredTalkListRes?.data) &&
            featuredTalkListRes?.data?.map((featuredTalkItem: any) => {
                const matchingSeduleTalkItem = getSeduleTalkListRes?.data?.find(
                    (seduleTalkItem: any) => seduleTalkItem?.featuredTalkId === featuredTalkItem?._id
                );

                if (matchingSeduleTalkItem) {
                    return {
                        ...featuredTalkItem,
                        seduleTalk: matchingSeduleTalkItem,
                    };
                }

                return featuredTalkItem;
            });

        const lastItemWithNullFeaturedTalkId = getSeduleTalkListRes?.data?.find((item: any) => item.featuredTalkId === null);
        console.log("lastItemWithNullFeaturedTalkId >>>>>>:", lastItemWithNullFeaturedTalkId);

        if (lastItemWithNullFeaturedTalkId) {
            isValidArray(updatedFeaturedTalkList) &&
                updatedFeaturedTalkList?.push({
                    ...lastItemWithNullFeaturedTalkId,
                    seduleTalk: lastItemWithNullFeaturedTalkId,
                    // image: lastItemWithNullFeaturedTalkId?.scheduledTalkId?.image,
                });
        }
        const seduleImage = lastItemWithNullFeaturedTalkId?.scheduledTalkId?.image;
        console.log("img >>>>:", seduleImage);

        setFeaturedTalkData(updatedFeaturedTalkList);
    }, [getSeduleTalkListRes, featuredTalkListRes]);

    const handleOrderChange = (reorderedRows: any) => {
        console.log("reorderedRows", reorderedRows);

        setFeaturedTalkData(reorderedRows.map((row: any) => row.original));
    };

    // MRT columns definition
    const columns = [
        {
            accessorKey: "id",
            header: "ID",
            size: 80,
            Cell: ({ row }: any) => (featuredTalkData as any)?.indexOf(row?.original) + 1, // Display the row order
        },
        {
            accessorKey: "title",
            header: "Title",
            size: 150,
            Cell: ({ row }: any) => {
                console.log("row title", row.original?.title);
                return <Typography>{row?.original?.title ? row?.original?.title : row?.original?.scheduledTalkId?.title}</Typography>;
            },
        },

        {
            accessorKey: "image",
            header: "Image",
            Cell: ({ row }: any) => {
                const imageUrl = row?.original?.image ? row?.original?.image : row?.original?.scheduledTalkId?.image;
                console.log("row?.original >>>>>:", imageUrl);
                return <Image src={imageUrl} alt={row?.original?.title} height={100} width={100} style={{ objectFit: "cover" }} />;
            },
        },
        {
            accessorKey: "Comming Soon",
            header: "Seduled Talks",
            // size: 150,
            Cell: ({ row }: any) => {
                const scheduledTalk = row?.original?.seduleTalk?.scheduledTalkId;
                const mainObj = row?.original?.seduleTalk?.scheduleDate;
                console.log(">>>", row?.original?.seduleTalk);
                return (
                    <Box>
                        {scheduledTalk?.title ? (
                            <Box>
                                <Typography variant="h5">{scheduledTalk.title}</Typography>
                                <Typography>{new Date(mainObj).toDateString()}</Typography>
                            </Box>
                        ) : (
                            <Button
                                type="button"
                                sx={{ p: 1.5, color: "#fff", bgcolor: "#2E3252", borderRadius: 1 }}
                                onClick={() => handleOpenAddFeaturedTalk(row?.original)}
                            >
                                Scheduled Dates
                            </Button>
                        )}
                    </Box>
                );
            },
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
                            <FaRegTrashCan color="#FF3400" />
                        </IconButton>
                    </Box>
                );
            },
        },
    ];

    console.log("featuredTalkData >>>>>>:", featuredTalkData);

    const table = useMaterialReactTable({
        columns,
        data: featuredTalkData || [],
        enableRowOrdering: true,
        enableSorting: false,
        enableColumnActions: false,
        enablePagination: false,
        // muiRowDragHandleProps: ({ table }) => ({

        // }),
        muiRowDragHandleProps: ({ row, table }: any) => {
            const SH_id = row?.original?.scheduledTalkId?._id; // Access nested data directly via row.getValue
            console.log("SH_id >>>>>>:", SH_id, row);

            return {
                style: {
                    cursor: !SH_id ? "grab" : "not-allowed", // Disable dragging for rows without `_id`
                },
                onDragStart: !SH_id ? undefined : (e) => e.preventDefault(), // Prevent drag start for disabled rows

                onDragEnd: async () => {
                    const { draggingRow, hoveredRow } = table?.getState();
                    if (hoveredRow && draggingRow) {
                        const reorderedData = [...featuredTalkData];
                        const [movedRow] = reorderedData?.splice(draggingRow?.index, 1);
                        console.log("movedRow", movedRow);

                        reorderedData?.splice((hoveredRow as any)?.index, 0, movedRow);
                        const getNewArrayOfIds = reorderedData?.map((reorderedDataItem: any) => {
                            return reorderedDataItem?._id;
                        });
                        setFeaturedTalkData(reorderedData);
                        const response = await changePositionReq({ position: getNewArrayOfIds });
                    }
                },
            };
        },
    });

    return (
        <Box>
            <Box sx={{ display: "flex", justifyContent: "end", gap: 1 }}>
                <Button sx={{ p: 1.5, color: "#fff", bgcolor: "#2E3252", borderRadius: 1 }} onClick={handleOpenSendNotification}>
                    Send Notification
                </Button>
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

export default HomeFeatured;

HomeFeatured.showLayout = false;
