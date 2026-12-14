import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';

interface SEOProps {
    title?: string;
    description?: string;
}

const SEO: React.FC<SEOProps> = ({ title, description }) => {
    const { t, i18n } = useTranslation();
    const currentLang = i18n.language;

    const siteTitle = t('seo.defaultTitle');
    const defaultDescription = t('seo.defaultDescription');

    return (
        <Helmet>
            <html lang={currentLang} />
            <title>{title ? `${title} | ${siteTitle}` : siteTitle}</title>
            <meta name="description" content={description || defaultDescription} />

            {/* Hreflang Tags */}
            <link rel="alternate" hreflang="pt" href="https://ncalvin.github.io/cv/" />
            <link rel="alternate" hreflang="en" href="https://ncalvin.github.io/cv/en" />
            <link rel="alternate" hreflang="es" href="https://ncalvin.github.io/cv/es" />
            <link rel="alternate" hreflang="de" href="https://ncalvin.github.io/cv/de" />
            <link rel="alternate" hreflang="x-default" href="https://ncalvin.github.io/cv/" />
        </Helmet>
    );
};

export default SEO;
