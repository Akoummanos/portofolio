import { toValue } from "vue";
import type { MaybeRefOrGetter } from "vue";

type SeoInput = {
  title: string;
  description: string;
  path?: string;
  type?: "website" | "article";
  image?: string;
  publishedTime?: string;
  modifiedTime?: string;
  tags?: string[];
};

const siteUrl = "https://akoum.dev";
const siteName = "akoum.dev";
const defaultImage = "/personal/me.jpg";

export const getSiteUrl = () => siteUrl;

export const absoluteUrl = (path = "/") => {
  if (path.startsWith("http")) return path;
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
};

export const usePortfolioSeo = ({
  title,
  description,
  path = "/",
  type = "website",
  image = defaultImage,
  publishedTime,
  modifiedTime,
  tags = [],
}: SeoInput) => {
  const canonical = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);

  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogType: type,
    ogUrl: canonical,
    ogSiteName: siteName,
    ogImage: imageUrl,
    twitterCard: "summary_large_image",
    twitterTitle: title,
    twitterDescription: description,
    twitterImage: imageUrl,
    articlePublishedTime: publishedTime,
    articleModifiedTime: modifiedTime ?? publishedTime,
    articleTag: tags,
  });

  useHead({
    link: [{ rel: "canonical", href: canonical }],
  });
};

type JsonLdInput = Record<string, unknown> | Record<string, unknown>[];

export const useJsonLd = (data: MaybeRefOrGetter<JsonLdInput>) => {
  useHead({
    script: [
      {
        type: "application/ld+json",
        innerHTML: () => JSON.stringify(toValue(data)),
      },
    ],
  });
};
