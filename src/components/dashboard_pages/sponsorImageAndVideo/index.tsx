import React, { useEffect, useState } from "react";
import { Box, Button, FormLabel } from "@mui/material";
import { MdOutlineAddAPhoto } from "react-icons/md";
import { useForm } from "react-hook-form";
import { defaultSponsorImageVideo } from "@/utils/constants/api/defaultValue";
import { API } from "@/utils/constants/api/schemas";
import { InputItem, Label } from "@/components/forms";
import Image from "next/image";
import { useCreateSponsorDataMutation, useGetSponsorDataQuery, useDeleteSponsorDataMutation } from "@/pages/api/savesponsorImaheAndVideo";
import useSessionStorage from "@/utils/hooks/useSessionStorage";
import { isStatusInclude } from "@/utils/validation/response";
import { prepareFormData } from "@/utils/constants/api/formData";
import Link from "next/link";
import LinkIcon from "@mui/icons-material/Link";
import CancelIcon from "@mui/icons-material/Cancel";
import { position } from "html2canvas/dist/types/css/property-descriptors/position";

type Props = {};

const { SPONSOR_IMAGE_AND_VIDEO } = API.ADMIN;
const SponsorImageAndVideo = (props: Props) => {
    const [selectedPhoto, setSelectedPhoto] = useState(null);
    const [sponsorData, setSponsorDataRes] = useState();
    const userId = useSessionStorage("userid");
    const [saveSponsorDataReq] = useCreateSponsorDataMutation();
    const [deleteSponsorDataReq] = useDeleteSponsorDataMutation();
    const { data: sponsorDataRes } = useGetSponsorDataQuery({ userId: userId }, { skip: !userId, refetchOnFocus: true });

    useEffect(() => {
        if (!isStatusInclude(sponsorDataRes?.status)) return;
        setSponsorDataRes(sponsorDataRes?.data);
    }, [sponsorDataRes]);

    const form = useForm({
        defaultValues: defaultSponsorImageVideo,
        // resolver: yupResolver(Validation.DOCUMENT_TOOLBOX_TALK_STEP1(messages)),
    });

    const {
        handleSubmit,
        setValue,
        control,
        watch,
        formState: { errors },
        reset,
        register,
    } = form;

    useEffect(() => {
        console.log("sponsorData..image >>>>>:", (sponsorData as any)?.image?.image);
        setValue(SPONSOR_IMAGE_AND_VIDEO?.IMAGE, (sponsorData as any)?.image?.image);
        setValue(SPONSOR_IMAGE_AND_VIDEO?.IMAGE_LINK, (sponsorData as any)?.imagelink?.imagelink);
        setValue(SPONSOR_IMAGE_AND_VIDEO?.SAVE_EMBED_VIDEO, (sponsorData as any)?.video?.video);
        setSelectedPhoto((sponsorData as any)?.image?.image);
    }, [sponsorData, setValue]);

    const handlePhotoSelect = async (event: any) => {
        const file = event.target.files[0];
        if (file) {
            const payload = {
                image: file,
                userId: userId,
            };
            const imgUploade = prepareFormData(payload);
            const response = await saveSponsorDataReq(imgUploade);
            console.log("response >>>>>>:", response);
        }
        setSelectedPhoto(file);
    };

    const onSubmit = async (data: any) => {
        console.log("data", data);
        // prepareFormData({ data });

        // const response = await saveSponsorDataReq(
        //     prepareFormData({ image: data?.image, imagelink: data?.image_link, video: data?.save_embed_video, userId: userId })
        // );
        // console.log("response >>>>>:", response);

        const payload = {
            imagelink: data?.image_link,
            video: data?.save_embed_video,
            userId: userId,
        };

        const formData = prepareFormData(payload);

        if (selectedPhoto) {
            formData?.append("image", selectedPhoto);
        }

        try {
            const response = await saveSponsorDataReq(formData);
            console.log("response >>>>>:", response);
        } catch (error) {
            console.error("Error uploading sponsor data:", error);
        }
    };

    const handleDelete = async () => {
        try {
            console.log("Attempting to delete image...");
            const response = await deleteSponsorDataReq({ sponsorId: (sponsorData as any)?.image?._id });
            console.log("Image deleted successfully", response);
        } catch (error) {
            console.error("Error deleting image:", error);
        }
    };

    console.log("watch", watch());

    return (
        <Box>
            <Box component={"form"} onSubmit={handleSubmit(onSubmit)}>
                <Label htmlFor="photoInput" title="Select Image" />

                <Box
                    className="header-image"
                    sx={{
                        width: { xs: "100%", md: "500px" },
                        border: "1px solid #E4E4E4",
                        borderRadius: "4px",
                        display: "flex",
                        justifyContent: "center",
                        position: "relative",
                    }}
                >
                    <FormLabel htmlFor="photoInput">
                        {selectedPhoto ? (
                            <Link href={`${watch()?.image_link}`} target="_blank" rel="noopener noreferrer">
                                <Image
                                    src={typeof selectedPhoto === "string" ? selectedPhoto : URL.createObjectURL(selectedPhoto)}
                                    alt="Selected"
                                    {...register(SPONSOR_IMAGE_AND_VIDEO.IMAGE)}
                                    width={300}
                                    height={200}
                                    style={{ objectFit: "contain" }}
                                />
                            </Link>
                        ) : (
                            <Box textAlign={"center"} height={200} display={"flex"} alignItems={"center"} sx={{ cursor: "pointer" }}>
                                <Box fontSize={20}>
                                    <MdOutlineAddAPhoto className="add-photo-icon" />
                                    <p className="select-image-text">Add Photo</p>
                                </Box>
                            </Box>
                        )}
                    </FormLabel>
                    <Box sx={{ position: "absolute", top: "-15px", right: "-15px", zIndex: "7", cursor: "pointer" }} onClick={handleDelete}>
                        <CancelIcon sx={{ fontSize: "40px" }} />
                    </Box>
                </Box>

                <input
                    id="photoInput"
                    type="file"
                    accept="image/*"
                    {...register(SPONSOR_IMAGE_AND_VIDEO.IMAGE_LINK)}
                    onChange={handlePhotoSelect}
                    style={{ display: "none", margin: "5px", cursor: "pointer" }}
                />
                <Box my={5}>
                    <InputItem form={form} name={SPONSOR_IMAGE_AND_VIDEO.IMAGE_LINK} title="Link" />
                </Box>
                {/* <Box my={2}>
                    <Button variant="contained" type="submit">
                        Save Link
                    </Button>
                </Box> */}
            </Box>
            <Box component={"form"} onSubmit={handleSubmit(onSubmit)} mt={2}>
                <InputItem multiline rows={5} form={form} name={SPONSOR_IMAGE_AND_VIDEO.SAVE_EMBED_VIDEO} title="Save Embed Video" />
                {/* {watch()?.save_embed_video && <>{watch()?.save_embed_video}</>} */}
                {watch()?.save_embed_video && (
                    <Box
                        component="div"
                        sx={{
                            width: "100%",
                            height: { xs: "300px", md: "400px" },
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            iframe: {
                                width: "100%",
                                height: "100%",
                            },
                            mt: 2,
                        }}
                        dangerouslySetInnerHTML={{ __html: watch()?.save_embed_video }}
                    />
                )}
                <Box my={2}>
                    <Button variant="contained" type="submit">
                        Save Link
                    </Button>
                </Box>
            </Box>
        </Box>
    );
};

export default SponsorImageAndVideo;

SponsorImageAndVideo.showLayout = false;
