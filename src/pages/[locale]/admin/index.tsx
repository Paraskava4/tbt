import React, { useEffect, useState } from "react";
import AdminLayout from "@/layouts/admin";
import { useRouteRedirect } from "@/utils/hooks/useRouteRedirect";
import { usePathname, useRouter } from "next/navigation";

type Props = {};

const Admin = (props: Props) => {
    const [userid, setUserid] = useState<string | null>(null);
    const { redirect } = useRouteRedirect();
    const router = useRouter();
    const pathname = usePathname();

    const pathSegments = pathname?.split("/");

    useEffect(() => {
        // Ensure this runs only on the client-side
        const storedUserid = sessionStorage.getItem("userid");
        const logOut = (storedUserId: any) => {
            console.log("storedUserid", storedUserId);

            if (!storedUserId) {
                redirect("/admin/auth/login");
            } else {
                // Set userid if found
                redirect("/admin/dashboard");
                setUserid(storedUserId);
            }
        };
        logOut(storedUserid);
    }, [router, pathSegments, userid]);

    return <div>Admin</div>;
};

export default Admin;

Admin.getLayout = function getLayout(page: JSX.Element) {
    return <AdminLayout>{page}</AdminLayout>;
};

import { i18nConfig } from "../../../../i18n";

export async function getStaticPaths() {
    return {
        paths: i18nConfig.locales.map((locale) => ({
            params: { locale },
        })),
        fallback: false,
    };
}

export const getStaticProps = async () => {
    if (process.env.EXCLUDE_ADMIN === "true") return { notFound: true } as const;
    return { props: {} } as const;
};
