import { ReactNode, useEffect } from "react";
import { Box } from "@mui/material";
import { usePathname } from "next/navigation";
import { useSelector } from "react-redux";
import { API } from "@/utils/constants/api/schemas";
import { useRouteRedirect } from "@/utils/hooks/useRouteRedirect";
import { i18nConfig } from "../../../../i18n";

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

interface StepFormLayoutProps {
    children: ReactNode;
}
const { DOCUMENT_TOOLBOX_TALK } = API;

export default function StepFormLayout({ children }: StepFormLayoutProps) {
    const pathname = usePathname();
    const { redirect } = useRouteRedirect();

    const { data: step3 } = useSelector((state: any) => state?.document_step_form?.step3);
    const { data: step2 } = useSelector((state: any) => state?.document_step_form?.step2);
    const { data: step1 } = useSelector((state: any) => state?.document_step_form?.step1);
    useEffect(() => {
        const pathSegments = pathname?.split("/");
        console.log("pathSegments >>>>>>:", pathSegments);
        if (pathSegments?.[3] === "step2") {
            console.log("page is step2", step1?.[DOCUMENT_TOOLBOX_TALK?.STEP1?.PROJECT]);
            if (
                !step1?.[DOCUMENT_TOOLBOX_TALK?.STEP1?.PROJECT] &&
                !step1?.[DOCUMENT_TOOLBOX_TALK?.STEP1?.EMPLOYER] &&
                !step1?.[DOCUMENT_TOOLBOX_TALK?.STEP1?.FIRST_NAME] &&
                !step1?.[DOCUMENT_TOOLBOX_TALK?.STEP1?.LAST_NAME] &&
                !step1?.[DOCUMENT_TOOLBOX_TALK?.STEP1?.ADDRESS] &&
                !step1?.[DOCUMENT_TOOLBOX_TALK?.STEP1?.DATE] &&
                !step1?.[DOCUMENT_TOOLBOX_TALK?.STEP1?.SHIFT] &&
                !step1?.[DOCUMENT_TOOLBOX_TALK?.STEP1?.IN_CREW] &&
                !step1?.[DOCUMENT_TOOLBOX_TALK?.STEP1?.ATTENDING] &&
                !step1?.[DOCUMENT_TOOLBOX_TALK?.STEP1?.SIGNATURE]
            ) {
                redirect(`/document-toolbox-talk/step1`);
            }
        }
    }, [pathname]);
    return (
        <Box>
            <Box>{children}</Box>
        </Box>
    );
}
