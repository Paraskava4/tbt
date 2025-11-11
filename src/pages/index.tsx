import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { usePageFound } from "@/utils/hooks/usePageFound";
import { useRouteRedirect } from "@/utils/hooks/useRouteRedirect";

function Home() {
    // const [session, setSession] = useState(null);
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const { redirect } = useRouteRedirect();
    const isPageFound = usePageFound();

    const pathSegments = pathname?.split("/");
    useEffect(() => {
        if (pathname === "/" || pathSegments?.[1] === "" || pathSegments?.[1] === null || !isPageFound) {
            console.log("session1", pathname);
            redirect(`/home`);
        } else {
            if (searchParams.toString()) {
                console.log("session2", pathname, `/${pathname}?${searchParams.toString()}`);
                redirect(`${pathname}?${searchParams.toString()}`); // or `true`
            } else {
                console.log("session3", pathname, `/${pathname}?${searchParams.toString()}`);
                router.push(`${pathname}?${searchParams.toString()}`);
            }
        }
    }, [router, pathname, searchParams, pathSegments]);

    return null;
}
export default Home;
