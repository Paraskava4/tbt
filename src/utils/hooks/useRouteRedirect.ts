import { useRouter as useNextRouter } from "next/router";
import { useRouter } from "next/navigation";
import { i18nConfig } from "../../../i18n";
import { languageDetector } from "@/utils/lib/languageDetector";
import { useEffect, useState } from "react";

export const useRouteRedirect = () => {
    const [isClient, setIsClient] = useState(false);
    const router = useRouter();
    const nextRouter = useNextRouter();

    useEffect(() => {
        // This ensures the component is mounted in the client
        setIsClient(true);
    }, []);

    const redirect = (to: string, replace?: boolean) => {
        // if (!isClient) return; // Ensure this is running client-side

        const detectedLng = i18nConfig.locales.includes(String(nextRouter.query.locale))
            ? String(nextRouter.query.locale)
            : languageDetector.detect();

        const normalizedTo = to.startsWith(`/${detectedLng}`) ? to : `/${detectedLng}${to}`;

        if (nextRouter.route === "/404" && normalizedTo.startsWith(`/${detectedLng}`)) {
            router.replace(normalizedTo);
            return;
        }

        if (detectedLng && languageDetector.cache) {
            languageDetector.cache(detectedLng);
        }

        if (replace) {
            router?.replace(normalizedTo);
        } else {
            router?.push(normalizedTo);
        }
    };

    return { redirect };
};
