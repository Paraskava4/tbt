import { Box, Button } from "@mui/material";

interface Props {
    text: string;
    bgColor: string;
    color: string;
    fontSize: string;
    width: string | number;
    sx?: object; // Optional prop for additional styles
    [key: string]: any;
}

const CommonBtn = ({ text, bgColor, color, fontSize, width, sx = {}, ...props }: Props) => {
    return (
        <Button
            sx={{
                backgroundColor: bgColor,
                color: color,
                fontSize: fontSize,
                borderRadius: "0",
                width: width,
                ...sx, // Merge additional sx styles here
            }}
            {...props}
        >
            {text}
        </Button>
    );
};

export default CommonBtn;
