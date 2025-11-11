import { actions } from "@/redux/store";
import { Box, InputAdornment, TextField } from "@mui/material";
import { GridSearchIcon } from "@mui/x-data-grid";
import React, { useEffect, useState } from "react";

type Props = {
    data?: any;
    name?: string;
    onChange?: any;
    InputProps?: any;
    sx?: any;
};

const SearchInput = ({ data, name, onChange, InputProps, sx }: Props) => {
    const [searchText, setSearchText] = useState("");
    const [filteredData, setFilteredData] = useState([]);

    useEffect(() => {
        switch (name) {
            case SearchNames.ADD_FEATURED_TALK:
                setFilteredData(() => {
                    if (!filteredData) return data;
                    return data.filter((FEATURED_TALK: any) => {
                        return FEATURED_TALK?.title?.toLowerCase().includes(searchText?.toLowerCase());
                    });
                });
                console.log("SearchInput data", searchText, data);
                break;
            case SearchNames.TALKS:
                setFilteredData(() => {
                    if (!filteredData) return data;
                    return data.filter((FEATURED_TALK: any) => {
                        const title = FEATURED_TALK?.title?.toLowerCase().includes(searchText?.toLowerCase());
                        const libraryId = FEATURED_TALK?.libraryId?.join(", ")?.toLowerCase().includes(searchText?.toLowerCase());
                        const categoryId = FEATURED_TALK?.categoryId?.join(", ")?.toLowerCase().includes(searchText?.toLowerCase());
                        const tagId = FEATURED_TALK?.tagId?.join(", ")?.toLowerCase().includes(searchText?.toLowerCase());

                        // categoryId

                        return title || libraryId || categoryId || tagId;
                    });
                });
                console.log("SearchInput data", searchText, data);
                break;
            default:
                break;
        }
    }, [searchText]);

    useEffect(() => {
        console.log("filteredData >>:", filteredData);
        name && SearchNames.ADD_FEATURED_TALK && actions.search.setFeaturedTalkListData(filteredData);
        name && SearchNames.TALKS && actions.search.setTalksListData(filteredData);
    }, [filteredData]);

    return (
        <Box>
            <TextField
                value={searchText}
                fullWidth
                placeholder="Search"
                onChange={(e) => {
                    setSearchText(e.target.value);
                    onChange(e.target.value);
                }}
                InputProps={InputProps}
                sx={sx}
                style={{ height: "20px", padding: "0px" }}
            />
        </Box>
    );
};

export default SearchInput;

export const SearchNames = {
    ADD_FEATURED_TALK: "ADD_FEATURED_TALK",
    TALKS: "TALKS",
};
