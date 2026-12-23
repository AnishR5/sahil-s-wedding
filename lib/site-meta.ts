import type { Metadata } from "next";
import type { Lang, Variant } from "./strings";

/** Page titles and link-preview descriptions for each invitation route. */
const META: Record<Lang, Record<Variant, { title: string; description: string }>> = {
  en: {
    full: {
      title: "Vedika & Sahil: Wedding Invitation",
      description: "You are warmly invited to the wedding celebrations of Vedika & Sahil on 26 & 27 January at The Silk Routee Resort and Spa, Manchar, Pune.",
    },
    varmala: {
      title: "Vedika & Sahil: Shubh Arambh Invitation",
      description: "You are warmly invited to the Shubh Arambh of Vedika & Sahil on 27 January, muhurat 12:38 PM, at The Silk Routee Resort and Spa, Manchar, Pune.",
    },
  },
  hi: {
    full: {
      title: "वेदिका संग साहिल: विवाह निमंत्रण",
      description: "26 एवं 27 जनवरी को The Silk Routee Resort and Spa, मंचर, पुणे में वेदिका संग साहिल के शुभ विवाह में आप सादर आमंत्रित हैं।",
    },
    varmala: {
      title: "वेदिका संग साहिल: शुभ आरंभ निमंत्रण",
      description: "27 जनवरी, शुभ मुहूर्त दोपहर 12:38 बजे, The Silk Routee Resort and Spa, मंचर, पुणे में वेदिका संग साहिल के शुभ आरंभ में आप सादर आमंत्रित हैं।",
    },
  },
};

export function pageMetadata(lang: Lang, variant: Variant): Metadata {
  const m = META[lang][variant];
  return {
    title: m.title,
    description: m.description,
    openGraph: { title: m.title, description: m.description, type: "website", locale: lang === "hi" ? "hi_IN" : "en_IN" },
    twitter: { card: "summary_large_image", title: m.title, description: m.description },
  };
}
