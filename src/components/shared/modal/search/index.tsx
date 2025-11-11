import React, { useEffect, useMemo, useState } from "react";
import { Box, Button, Dialog, DialogContent, Grid2, IconButton, Slide, Typography, useTheme } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useRouter as useNextRouter } from "next/router";

import { actions } from "@/redux/store";
import CommonModal from "@/components/commonModal/commonModal";
import { TransitionProps } from "@mui/material/transitions";
import { useGetTalksFromTagsQuery } from "@/pages/api/gettalksfromtags";
import { isStatusInclude } from "@/utils/validation/response";
import CommonCard from "@/components/commonCard";
import { useRouteRedirect } from "@/utils/hooks/useRouteRedirect";
import { i18nConfig } from "../../../../../i18n";
import { languageDetector } from "@/utils/lib/languageDetector";
import { Close } from "@mui/icons-material";

type Props = {};

const Transition = React.forwardRef(function Transition(
    props: TransitionProps & {
        children: React.ReactElement<any>;
    },
    ref: React.Ref<unknown>
) {
    return <Slide direction="up" ref={ref} {...props} />;
});

const Search = (props: Props) => {
    const [talksFromTags, setTalksFromTags] = useState([]);
    const dispatch = useDispatch();
    const { open, data } = useSelector((state: any) => state?.modal?.search);
    const { redirect } = useRouteRedirect();
    const nextRouter = useNextRouter();
    const theme: any = useTheme();

    const locale: any = i18nConfig.locales.includes(String(nextRouter.query.locale)) ? String(nextRouter.query.locale) : languageDetector.detect();

    const handleClose = () => {
        dispatch(actions.modal.closeSearch());
    };

    console.log("data >>>>>>>:", data);
    const { data: getTalksFromTags } = useGetTalksFromTagsQuery(
        {
            userId: process.env.NEXT_PUBLIC_USER_ID,
            language: locale,
            categoryId: data?.category?._id || data?.categoryId,
            tagId: data?._id,
            shortedtype: 2,
            searching: data?.searching,
        },
        { refetchOnMountOrArgChange: true }
    );

    useEffect(() => {
        if (!isStatusInclude(getTalksFromTags?.status)) return;
        console.log("categoryWithTagGet >>>>>>>:", getTalksFromTags);
        setTalksFromTags(getTalksFromTags?.data);
        // const filteredTalks = getTalksFromTags?.data?.filter((talk: any) => {
        //     return talk?.ispublished === 1 && talk?.categoryId?.includes(data?.category?._id);
        // });

        // setTalksFromTags(filteredTalks);
    }, [getTalksFromTags]);

    const handleOnTalkCardClick = useMemo(
        () => (data: any) => {
            console.log("data <><><><>", data);
            const params = { superiorId: data?.superiorId, talksId: data?._id, userId: data?.userId, language: data?.language };
            const queryParams = new URLSearchParams(params).toString();
            // navigation.push(`single-toolbox-talk?${queryParams}`);
            redirect(`/single-toolbox-talk?${queryParams}`);
            handleClose();
        },
        [redirect, handleClose]
    );

    console.log("talksFromTags>>>>>>", talksFromTags);
    return (
        <Dialog
            open={open}
            fullScreen
            onClose={handleClose}
            aria-labelledby="custom-dialog-title"
            TransitionComponent={Transition}
            sx={{ "& .MuiPaper-root": { backgroundColor: "#E3E3E3" } }}
        >
            <Box px={2} pt={2}>
                <Box
                    sx={{ backgroundColor: theme.palette.warning.main, color: theme.palette.primary.light }}
                    justifyContent={"space-between"}
                    display={"flex"}
                    alignItems={"center"}
                    p={2}
                >
                    <Typography variant="h2" sx={{ color: theme.palette.primary.light }}>
                        Search
                    </Typography>
                    <IconButton onClick={handleClose} sx={{ p: 0, m: 0 }}>
                        <Close />
                    </IconButton>
                </Box>
            </Box>
            <DialogContent>
                <Grid2 container rowSpacing={4} columnSpacing={{ xs: 1, sm: 2, md: 3 }} mt={1}>
                    {talksFromTags?.map((talksFromTagsItem: any, idx) => {
                        return (
                            <React.Fragment key={idx + 1}>
                                <Grid2 size={{ xs: 12, sm: 6, md: 4 }}>
                                    <CommonCard
                                        image={talksFromTagsItem?.image}
                                        description={""}
                                        title={talksFromTagsItem?.title}
                                        sx={{ marginBottom: "15px" }}
                                        height={180}
                                        width={100}
                                        imageHeight={100}
                                        onClick={(e: any) => handleOnTalkCardClick(talksFromTagsItem)}
                                    />
                                </Grid2>
                            </React.Fragment>
                        );
                    })}
                </Grid2>
            </DialogContent>
        </Dialog>
    );
};

export default Search;
