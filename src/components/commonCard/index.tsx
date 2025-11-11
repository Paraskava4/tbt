import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import CardActionArea from "@mui/material/CardActionArea";
import { useTheme } from "@emotion/react";

import imagePlaceholder from "@/assets/cardImagePlaceholder.png";
import Image from "next/image";
import { Box } from "@mui/material";

interface props {
    image: string;
    description: string;
    title: string;
    sx?: object;
    height: string | number;
    onClick?: any;
    width?: number;
    imageHeight?: number;
}

const CommonCard = ({ image, description, title, sx, height, onClick, width, imageHeight }: props) => {
    const theme: any = useTheme();

    return (
        <Card style={{ background: "#fff", borderRadius: 0, ...sx }}>
            <CardActionArea onClick={onClick}>
                <Box height={height} display={"flex"} justifyContent={"center"} alignItems={"center"}>
                    {image ? (
                        <Image
                            src={image ? image : imagePlaceholder}
                            alt={""}
                            width={width}
                            height={imageHeight}
                            style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        />
                    ) : (
                        <Image src={imagePlaceholder} alt={""} width={width} />
                    )}
                </Box>
                {/* <CardMedia component="img" image={image === "" || null ? imagePlaceholder : image} alt={"image"} /> */}
                {title && (
                    <CardContent sx={{ background: theme?.palette?.primary?.light }}>
                        <Typography gutterBottom variant="h5" component="div" textAlign={"center"}>
                            {title}
                        </Typography>
                    </CardContent>
                )}
                {description && (
                    <CardContent sx={{ background: theme?.palette?.primary?.light }}>
                        <Typography variant="body2" sx={{ color: "text.secondary" }}>
                            {description}
                        </Typography>
                    </CardContent>
                )}
            </CardActionArea>
        </Card>
    );
};

export default CommonCard;
