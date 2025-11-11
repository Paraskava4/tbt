import React, { useEffect, useState } from "react";
import Authentication from "..";
import { Box, Button, Paper, keyframes } from "@mui/material";
import Image from "next/image";
import { InputItem } from "@/components/forms";
import { useForm } from "react-hook-form";
import { defaultAdminLogin } from "@/utils/constants/api/defaultValue";
import { Validation, useMessages } from "@/utils/validation/validation";
import { yupResolver } from "@hookform/resolvers/yup";
import { useCreateNewPasswordMutation, useLoginMutation } from "@/pages/api/auth";
import { useRouteRedirect } from "@/utils/hooks/useRouteRedirect";
import { usePathname, useSearchParams } from "next/navigation";
import { isStatusInclude } from "@/utils/validation/response";
import App_Logo from "@/assets/ToolboxTalksAppIcon.png";
import { API } from "@/utils/constants/api/schemas";
import Link from "next/link";

type Props = {};

const { NEW_RESET_PASSWORD } = API.ADMIN;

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
const Reset_Password = (props: Props) => {
    const [isMounted, setIsMounted] = useState(false);
    const messages = useMessages();
    const pathname = usePathname();
    const pathSegments = pathname?.split("/");
    const { redirect } = useRouteRedirect();
    const searchParams = useSearchParams();
    const idMember = searchParams.get("idMember");
    const reset = searchParams.get("reset");

    console.log("idMember >>>>>:", idMember);

    const [createNewPasswordReq] = useCreateNewPasswordMutation();

    useEffect(() => {
        setIsMounted(true);
    }, []);

    const form = useForm({
        defaultValues: defaultAdminLogin,
        resolver: yupResolver(Validation.NEW_RESET_PASSWORD(messages)),
    });

    const { handleSubmit } = form;

    const onSubmit = async (dataValue: any) => {
        const response = await createNewPasswordReq({
            confirmpassword: dataValue?.[NEW_RESET_PASSWORD?.CONFIRM_PASSWORD],
            id: idMember,
            newpassword: dataValue?.[NEW_RESET_PASSWORD?.NEW_PASSWORD],
        });
        if (response?.data?.status) {
            redirect("/admin/auth/login");
        }
        // console.log("response >>>>>:", response);
    };

    useEffect(() => {
        if (reset === "false") {
            redirect(`/${pathSegments?.[1]}/admin/auth/login`);
        }
    }, [reset]);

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
                        <InputItem form={form} type={"password"} name={NEW_RESET_PASSWORD.NEW_PASSWORD} placeholder={"New Password"} title="New Password" />
                    </Box>
                    <Box height={"110px"}>
                        <InputItem
                            form={form}
                            type={"password"}
                            name={NEW_RESET_PASSWORD.CONFIRM_PASSWORD}
                            placeholder={"Confirm Password"}
                            title="Confirm Password"
                        />
                    </Box>
                    <Button variant="contained" type="submit" sx={{ marginTop: 2, mx: "auto", display: "block", px: 4, py: 1, background: "#56BAED" }}>
                        Save
                    </Button>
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
                    <Link href={`/${pathSegments?.[1]}/admin/auth/login`} style={{ color: "#92badd" }}>
                        Cancel
                    </Link>
                </Box>
            </Paper>
        </Box>
    );
};

export default Reset_Password;

Reset_Password.getLayout = function getLayout(page: JSX.Element) {
    return <Authentication>{page}</Authentication>;
};
