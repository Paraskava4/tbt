import react, { useMemo } from "react";
import { useSelector } from "react-redux";
import { HiOutlineExclamationCircle } from "react-icons/hi";
import { actions } from "@/redux/store";
import { IoClose } from "react-icons/io5";
import CommonModal from "@/components/commonModal/commonModal";
import { Box, Button, Dialog, DialogContent, DialogTitle, IconButton, Typography } from "@mui/material";
import { Close } from "@mui/icons-material";
import InfoIcon from "@mui/icons-material/Info";
import { useDeleteFeaturedTalkMutation } from "@/pages/api/homeFeatured";
import { useDeleteResourceTalkMutation } from "@/pages/api/resourceTalks";
import { useDeleteLibraryDataMutation } from "@/pages/api/librarydata";
import { useDeleteCategoryDataMutation } from "@/pages/api/category";
import { useDeleteTagDataMutation } from "@/pages/api/tag";
import { useDeleteTalksDataMutation } from "@/pages/api/talks";
const DeleteModal = ({ data }: any) => {
    const { id, type, confirmationMessage = "" } = data || {};
    const { data: modalData, open } = useSelector((state: any) => state?.modal?.delete || "");

    const [deleteFeaturedTalkReq, { isLoading: isDeleteFeaturedTalk }] = useDeleteFeaturedTalkMutation();
    const [deleteResourceTalkReq, { isLoading: isDeleteResourceTalk }] = useDeleteResourceTalkMutation();
    const [deleteLibraryDataReq, { isLoading: isDeleteLibraryData }] = useDeleteLibraryDataMutation();
    const [deleteCategoryDataReq, { isLoading: isDeleteCategoryData }] = useDeleteCategoryDataMutation();
    const [deleteDeleteTagData, { isLoading: isDeleteTagData }] = useDeleteTagDataMutation();
    const [deleteDeleteTalkData, { isLoading: isDeleteTalkData }] = useDeleteTalksDataMutation();

    console.log("modalData >>>>>:", modalData);

    const deleteFunctionsArrOne: any = [];
    const deleteFunctionsArrTwo: any = [];
    const deleteArrLoadingOne: any = [
        type,
        isDeleteFeaturedTalk,
        isDeleteResourceTalk,
        isDeleteLibraryData,
        isDeleteCategoryData,
        isDeleteTagData,
        isDeleteTalkData,
    ];
    const deleteArrLoadingTwo: any = [];
    const dependencyArr = [...deleteFunctionsArrOne, ...deleteFunctionsArrTwo, ...deleteArrLoadingOne, ...deleteArrLoadingTwo];

    const deleteData: any = useMemo(() => {
        switch (type) {
            case "HOME_FEATURED_TALK":
                return {
                    delete: deleteFeaturedTalkReq,
                    loading: isDeleteFeaturedTalk,
                    message: "Home featured talk",
                };
            case "HOME_RESOURCE_TALK":
                return {
                    delete: deleteResourceTalkReq,
                    loading: isDeleteResourceTalk,
                    message: "Home Resource talk",
                };
            case "LIBRARY":
                return {
                    delete: deleteLibraryDataReq,
                    loading: isDeleteLibraryData,
                    message: `library ${modalData?.name}`,
                };
            case "CATEGORY":
                return {
                    delete: deleteCategoryDataReq,
                    loading: isDeleteCategoryData,
                    message: `category ${modalData?.name}`,
                };
            case "TAGS":
                return {
                    delete: deleteDeleteTagData,
                    loading: isDeleteTagData,
                    message: `tag ${modalData?.name}`,
                };
            case "TALKS":
                return {
                    delete: deleteDeleteTalkData,
                    loading: isDeleteTalkData,
                    message: `talk ${modalData?.title}`,
                };
            default:
                break;
        }
    }, dependencyArr);

    const handleDelete = async () => {
        const response: any =
            type === "LIBRARY"
                ? await deleteData.delete({ libraryId: modalData?._id })
                : type === "CATEGORY"
                ? await deleteData.delete({ categoryId: modalData?._id, language: modalData?.language })
                : type === "TAGS"
                ? await deleteData.delete({ tagId: modalData?._id, language: modalData?.language })
                : type === "TALKS"
                ? await deleteData.delete({ userId: modalData?.userId, talksId: modalData?._id })
                : await deleteData.delete({ userId: modalData?.userId, talksId: modalData?._id });
        // isStatusInclude(response?.data?.status, deleteData?.message + " Deleted Successfully");
        console.log("response", response);

        handleClose();
    };

    const handleClose = () => actions.modal.closeDelete();

    return (
        // <Dialog open={open} onClose={handleClose} title={`Delete ${deleteData?.message}`}>
        //     <Box>
        //         {/* <Typography variant="h6">{`${confirmationMessage || `Delete ${deleteData?.message}`}`}</Typography> */}
        //         <Typography sx={{ p: 0, m: 0, fontSize: "1rem" }}>
        //             {`${confirmationMessage || `Are you sure you want to delete this ${deleteData?.message} ?`}`}{" "}
        //         </Typography>
        //         <Box mt={2}>
        //             <Button variant="contained" onClick={handleClose} sx={{ mr: 1 }}>
        //                 Cancel
        //             </Button>
        //             <Button variant="contained" onClick={handleDelete}>
        //                 Delete
        //             </Button>
        //         </Box>
        //     </Box>
        // </CommonModal>
        <Dialog open={open} onClose={handleClose}>
            <DialogTitle
                id="custom-dialog-title"
                sx={{
                    display: "flex",
                    alignItems: "center",
                    fontWeight: 800,
                }}
            >
                <InfoIcon sx={{ mr: 1 }} /> {`Delete ${deleteData?.message}`}
            </DialogTitle>
            <IconButton
                aria-label="close"
                onClick={handleClose}
                sx={{
                    position: "absolute",
                    right: 8,
                    top: 8,
                }}
            >
                <Close />
            </IconButton>
            <DialogContent sx={{ p: 0, m: 0, px: 3, pb: 3 }}>
                <Box>
                    <Typography sx={{ p: 0, m: 0, fontSize: "1.5rem" }}>
                        {`${confirmationMessage || `Are you sure you want to delete this ${deleteData?.message} ?`}`}{" "}
                    </Typography>
                    <Box mt={3}>
                        <Button variant="contained" onClick={handleClose} sx={{ mr: 1 }}>
                            Cancel
                        </Button>
                        <Button variant="contained" sx={{ color: "#fff", bgcolor: "#E98B3E" }} onClick={handleDelete}>
                            Delete
                        </Button>
                    </Box>
                </Box>
            </DialogContent>
        </Dialog>
    );
};

export default DeleteModal;
