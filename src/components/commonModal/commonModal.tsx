import * as React from "react";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { IconButton } from "@mui/material";
import { Close } from "@mui/icons-material";
import { SxProps, Theme } from "@mui/system";

// Define the types for the props
interface CommonModalProps {
    open?: any;
    title?: string;
    width?: "xs" | "sm" | "md" | "lg" | "xl"; // MUI's maxWidth options
    onClose?: () => void;
    children?: React.ReactNode;
    sx?: SxProps<Theme>; // Optional sx prop for custom styles
    fullScreen?: boolean; // Add fullScreen prop to the interface
    TransitionComponent?: any;
}

const CommonModal = ({ open, title, width = "md", onClose, children, sx, fullScreen, TransitionComponent, ...props }: CommonModalProps) => {
    return (
        <Dialog
            open={open}
            onClose={onClose}
            aria-labelledby="custom-dialog-title"
            maxWidth={width} // controls max width
            fullWidth={true} // forces the Dialog to take the full width up to maxWidth
            sx={sx}
            fullScreen={fullScreen}
            {...props}
            TransitionComponent={TransitionComponent}
        >
            <DialogTitle
                id="custom-dialog-title"
                sx={{
                    display: "flex",
                    alignItems: "center",
                    fontWeight: 800,
                }}
            >
                {title}
            </DialogTitle>
            <IconButton
                aria-label="close"
                onClick={onClose}
                sx={{
                    position: "absolute",
                    right: 8,
                    top: 8,
                }}
            >
                <Close />
            </IconButton>
            <DialogContent>{children}</DialogContent>
        </Dialog>
    );
};

export default CommonModal;
