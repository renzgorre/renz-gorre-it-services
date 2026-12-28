import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CommercialPreviewTemplate } from "@/components/CommercialPreviewTemplate";
import { ResortPreview } from "@/components/ResortPreview";
import { getAllPreviews, getPreviewBySlug } from "@/data/previews";
import { SITE_CONFIG } from "@/data/site-config";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPreviews().map((preview) => ({ slug: preview.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const preview = getPreviewBySlug(slug);

  if (!preview) {
    return {
      title: "Preview Not Found",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: `${preview.businessName} — Website Preview`,
    description: preview.subheadline,
    alternates: { canonical: `${SITE_CONFIG.url}/preview/${preview.slug}` },
    openGraph: {
      title: `${preview.businessName} — Website Preview`,
      description: preview.subheadline,
      url: `${SITE_CONFIG.url}/preview/${preview.slug}`,
      type: "website",
    },
    robots: {
      index: false,
      follow: false,
      googleBot: {
        index: false,
        follow: false,
      },
    },
  };
}

export default async function ProspectPreviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const preview = getPreviewBySlug(slug);

  if (!preview) {
    notFound();
  }

  if (preview.industry === "resort") return <ResortPreview config={preview} />;
  return <CommercialPreviewTemplate config={preview} />;
}
