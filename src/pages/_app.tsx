import "@/styles/globals.scss";
import type { AppProps } from "next/app";
import Layout from "@/pages/_layout";

import commonEN from "../../public/locales/en/common.json";
import commonES from "../../public/locales/es/common.json";
import commonFR from "../../public/locales/fr/common.json";
import commonUR from "../../public/locales/ru/common.json";
import I18nProvider from "next-translate/I18nProvider";
import { i18nConfig } from "../../i18n";

const namespaces: Record<string, any> = {
    en: commonEN,
    es: commonES,
    fr: commonFR,
    ru: commonUR,
};

export const getNamespace = (lang: string) => {
    return namespaces[lang] || commonEN; // Default to English if language is not found
};

export default function App({ Component, pageProps, router }: AppProps) {
    // Determine the current language from the URL or fallback to default
    const lang = i18nConfig.locales.includes(router.query.locale as string) ? String(router.query.locale) : i18nConfig.defaultLocale;

    const namespace = getNamespace(lang);

    // Check if the component requires layout or not
    const showLayout = (Component as any).showLayout !== false; // Default to true unless explicitly set to false

    const getLayout =
        (Component as any).getLayout ||
        ((page: JSX.Element) => {
            return showLayout ? <Layout>{page}</Layout> : page;
        });

    return (
        <I18nProvider lang={lang} namespaces={{ common: namespace }}>
            {getLayout(<Component {...pageProps} />)}
        </I18nProvider>
    );
}
