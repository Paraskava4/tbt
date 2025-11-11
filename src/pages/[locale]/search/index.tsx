import React, { useEffect, useState } from "react";
import { Box, Button, TextField, Typography, useTheme } from "@mui/material";
import Grid from "@mui/material/Grid2";
import { useRouter as useNextRouter } from "next/router";

import Layout from "../../_layout";
import TagButton from "@/components/commonBtn/tagButton";
import { useGetCategoryWithTagApiQuery } from "@/pages/api/categorywithtag";
import { isStatusInclude } from "@/utils/validation/response";
import { actions } from "@/redux/store";
import { i18nConfig } from "../../../../i18n";
import { languageDetector } from "@/utils/lib/languageDetector";
import { useI18n } from "@/utils/hooks/useI18n";
import { useGetTalksFromTagsQuery } from "@/pages/api/gettalksfromtags";
import parse from "html-react-parser";

export async function getStaticPaths() {
    return {
        paths: i18nConfig.locales.map((locale) => ({
            params: { locale },
        })),
        fallback: false,
    };
}

export async function getStaticProps({ params }: { params: { locale: string } }) {
    return {
        props: {
            locale: params.locale,
        },
    };
}

const Search = () => {
    const [categoryWithTag, setCategoryWithTagGet] = useState([]);
    const [searchText, setSearchText] = useState("");
    const [desc, setDesc] = useState("");
    const theme: any = useTheme();
    const nextRouter = useNextRouter();
    const { t } = useI18n();
    const locale: any = i18nConfig.locales.includes(String(nextRouter.query.locale)) ? String(nextRouter.query.locale) : languageDetector.detect();

    const { data: categoryWithTagGet } = useGetCategoryWithTagApiQuery({ userId: process.env.NEXT_PUBLIC_USER_ID, language: locale });
    const { data: getTalksFromTags } = useGetTalksFromTagsQuery(
        {
            userId: process.env.NEXT_PUBLIC_USER_ID,
            language: locale,
            shortedtype: 2,
        },
        { refetchOnMountOrArgChange: true }
    );

    useEffect(() => {
        if (!isStatusInclude(getTalksFromTags?.status)) return;
        const filterData = getTalksFromTags?.data.map((item: any) => {
            console.log("item.description", item.description);
            return item.description;
        });
        setDesc(filterData);
    }, [getTalksFromTags]);

    console.log("get all", desc);

    useEffect(() => {
        if (!isStatusInclude(categoryWithTagGet?.status)) return;
        setCategoryWithTagGet(categoryWithTagGet?.data);
    }, [categoryWithTagGet]);

    const handleOpenSearchData = (searchData: any) => actions.modal.openSearch({ ...searchData, open: true });

    const handleSubmitSearch = (e: any) => {
        e.preventDefault();
        if (searchText) {
            handleOpenSearchData({ searching: searchText });
        }
    };

    return (
        <Box py={4} px={2}>
            <Typography variant="h1" color={theme?.palette?.primary?.dark}>
                {t("search_page.title")}
            </Typography>
            <Box my={3} display={"flex"} width={{ xs: "100%", lg: "50%" }} gap={2} component={"form"} onSubmit={(e) => handleSubmitSearch(e)}>
                <TextField
                    fullWidth
                    InputProps={{
                        sx: { borderRadius: "0px" },
                    }}
                    onChange={(e) => {
                        setSearchText(e.target.value);
                    }}
                    value={searchText}
                />
                <Button type="submit" sx={{ background: theme?.palette?.warning?.main, px: 3 }}>
                    <Typography>{t("search_page.title")}</Typography>
                </Button>
            </Box>
            <Grid container rowSpacing={4} columnSpacing={{ xs: 1, sm: 2, md: 3 }} mt={4}>
                {categoryWithTag?.map((categoryWithTagItem: any, idx) => {
                    const filteredTags = categoryWithTagItem?.tags?.filter((tag: any) => tag?.name?.toLowerCase().includes(searchText));

                    return (
                        <Grid size={{ xs: 12, sm: 12, md: 6 }} key={idx + 1}>
                            <Box>
                                <Typography variant="h2" color={theme?.palette?.primary?.dark}>
                                    {filteredTags?.length > 0 && categoryWithTagItem?.category?.name}
                                </Typography>
                                {filteredTags?.map((tagsItem: any, idx: any) => {
                                    return (
                                        <React.Fragment key={idx + 1}>
                                            <TagButton
                                                text={tagsItem?.name}
                                                onClick={() => {
                                                    handleOpenSearchData({ ...tagsItem, category: categoryWithTagItem?.category });
                                                }}
                                            />{" "}
                                        </React.Fragment>
                                    );
                                })}
                            </Box>
                        </Grid>
                    );
                })}
            </Grid>
        </Box>
    );
};

export default Search;

Search.getLayout = function getLayout(page: JSX.Element) {
    return <Layout>{page}</Layout>;
};
