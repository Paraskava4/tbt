import { Button, useTheme } from "@mui/material";

const TagButton = ({ text, ...props }: any) => {
    const theme = useTheme();

    return (
        <Button
            sx={{
                p: 1,
                marginRight: 1,
                minWidth: "0",
                fontFamily: "BebasNeue, sans-serif",
                fontSize: "22pt",
                background: "#737577",
                fontWeight: 400,
                color: theme.palette.primary.contrastText,
                borderRadius: 0,
                lineHeight: 1,
                mb: 1,
            }}
            {...props}
        >
            {text}
        </Button>
    );
};

export default TagButton;
