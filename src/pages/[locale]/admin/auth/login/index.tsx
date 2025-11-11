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
import { useRouteRedirect } from "@/utils/hooks/useRouteRedirect";
import { useLoginMutation } from "@/pages/api/auth";
import Authentication from "..";
import { isStatusInclude } from "@/utils/validation/response";
import LoadingButton from "@mui/lab/LoadingButton";
import { i18nConfig } from "../../../../../../i18n";

export async function getStaticPaths() {
    return {
        paths: i18nConfig.locales.map((locale: string) => ({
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

const { LOGIN } = API.ADMIN;

const Login = (props: Props) => {
    const [isMounted, setIsMounted] = useState(false);
    const messages = useMessages();
    const pathname = usePathname();
    const pathSegments = pathname?.split("/");
    const { redirect } = useRouteRedirect();
    const [loginReq, { isLoading: submittingForm }] = useLoginMutation();

    useEffect(() => {
        setIsMounted(true);
    }, []);

    const form = useForm({
        defaultValues: defaultAdminLogin,
        resolver: yupResolver(Validation.LOGIN(messages)),
    });

    const { handleSubmit } = form;

    const onSubmit = async (dataValue: any) => {
        console.log(dataValue);
        const response = await loginReq(dataValue);
        console.log("response >>>>>:", response);
        if (isStatusInclude(response?.data?.status)) {
            sessionStorage.setItem("isLoggedIn", "true");
            sessionStorage.setItem("userid", response?.data?.data?.[0]._id);
            sessionStorage.setItem("username", response?.data?.data?.[0].username);
            redirect("/admin/dashboard");
        }
    };

    return (
        <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            minHeight="100vh"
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
                        <InputItem form={form} name={LOGIN.USER_NAME} placeholder={"User Name"} title="User Name" />
                    </Box>
                    <Box height={"110px"}>
                        <InputItem form={form} type={"password"} name={LOGIN.PASSWORD} placeholder={"Password"} title="Password" />
                    </Box>
                    <LoadingButton
                        loading={submittingForm}
                        loadingPosition="start"
                        variant="contained"
                        type="submit"
                        sx={{ marginTop: 2, mx: "auto", display: "block", px: 4, py: 1, background: "#56BAED" }}
                    >
                        Log in
                    </LoadingButton>
                    {/* <Button variant="contained" type="submit" sx={{ marginTop: 2, mx: "auto", display: "block", px: 4, py: 1, background: "#56BAED" }}> Log in</Button> */}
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
                    <Link href={`/${pathSegments?.[1]}/admin/auth/forgotPassword`} style={{ color: "#92badd" }}>
                        Forgot Password?
                    </Link>
                </Box>
            </Paper>
        </Box>
    );
};

export default Login;

Login.getLayout = function getLayout(page: JSX.Element) {
    return <Authentication>{page}</Authentication>;
};
