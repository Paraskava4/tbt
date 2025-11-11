import React, { useState, useEffect } from "react";
import { Box, TextField, Button, Paper } from "@mui/material";
import { keyframes } from "@emotion/react";
import Image from "next/image";
import Link from "next/link";

import App_Logo from "@/assets/ToolboxTalksAppIcon.png";
import { useForm } from "react-hook-form";
import { defaultAdminLogin } from "@/utils/constants/api/defaultValue";
import { yupResolver } from "@hookform/resolvers/yup";
import { Validation, useMessages } from "@/utils/validation/validation";
import { InputItem } from "@/components/forms";
import { API } from "@/utils/constants/api/schemas";
import { usePathname } from "next/navigation";
import { useForgetPasswordMutation } from "@/pages/api/auth";
import LoadingButton from "@mui/lab/LoadingButton";
import SaveIcon from "@mui/icons-material/Save";
import Authentication from "..";

type Props = {};

export const moveDown = keyframes`
  0% {
    transform: translateY(-100%);
    opacity: 0;
  }
  100% {
    transform: translateY(0);
    opacity: 1;
  }
`;

const { RESET_PASSWORD } = API.ADMIN;

const ForgotPassword = (props: Props) => {
    const [isMounted, setIsMounted] = useState(false);
    const messages = useMessages();
    const pathname = usePathname();
    const pathSegments = pathname?.split("/");
    const [forgotPasswordReq, { isLoading: submittingForm }] = useForgetPasswordMutation();

    useEffect(() => {
        setIsMounted(true);
    }, []);

    const form = useForm({
        defaultValues: defaultAdminLogin,
        resolver: yupResolver(Validation.RESET_PASSWORD(messages)),
    });

    const {
        handleSubmit,
        formState: { errors },
    } = form;

    const onSubmit = async (dataValue: any) => {
        const response = await forgotPasswordReq(dataValue);
        console.log("response >>>>>>:", response);
    };

    return (
        <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            minHeight="100vh"
            bgcolor={"#DCDDDE"}
            sx={{
                animation: isMounted ? `${moveDown} 1s ease-out forwards` : "none",
            }}
        >
            <Paper elevation={0} sx={{ pt: 4, width: "100%", maxWidth: 400, borderRadius: "10px" }}>
                <Box sx={{ display: "flex", justifyContent: "center" }}>
                    <Image src={App_Logo} width={150} height={150} alt="App logo" />
                </Box>
                <Box component={"form"} sx={{ p: 4 }} onSubmit={handleSubmit(onSubmit)}>
                    <Box height={"110px"}>
                        <InputItem form={form} name={RESET_PASSWORD.EMAIL} placeholder={"Email"} title="Email" />
                    </Box>
                    <LoadingButton
                        loading={submittingForm}
                        loadingPosition="start"
                        variant="contained"
                        type="submit"
                        sx={{ marginTop: 2, mx: "auto", display: "block", px: 4, py: 1, background: "#56BAED" }}
                    >
                        Reset Password
                    </LoadingButton>
                </Box>
                <Box
                    sx={{
                        textAlign: "center",
                        p: 2,
                        py: 3,
                        borderTop: "1px solid #dce8f1",
                        backgroundColor: "#F6F6F6",
                        borderRadius: "0 0 10px 10px",
                    }}
                >
                    Already have an account?{" "}
                    <Link href={`/${pathSegments?.[1]}/admin/auth/login`} style={{ color: "#92badd" }}>
                        Login
                    </Link>
                </Box>
            </Paper>
        </Box>
    );
};

export default ForgotPassword;

ForgotPassword.getLayout = function getLayout(page: JSX.Element) {
    return <Authentication>{page}</Authentication>;
};
