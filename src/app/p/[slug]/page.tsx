import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InteractiveProposal } from "@/components/InteractiveProposal";
import { getAllProposals, getProposalBySlug } from "@/data/proposals";
import { SITE_CONFIG } from "@/data/site-config";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllProposals().map((proposal) => ({ slug: proposal.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const proposal = getProposalBySlug(slug);

  if (!proposal) {
    return {
      title: "Proposal Not Found",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: `Proposal for ${proposal.clientCompany} | ${SITE_CONFIG.shortName}`,
    description: proposal.projectTitle,
    alternates: { canonical: `${SITE_CONFIG.url}/p/${proposal.slug}` },
    openGraph: {
      title: `Project Proposal — ${proposal.clientCompany}`,
      description: proposal.projectTitle,
      url: `${SITE_CONFIG.url}/p/${proposal.slug}`,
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

export default async function ProposalPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const proposal = getProposalBySlug(slug);

  if (!proposal) {
    notFound();
  }

  return <InteractiveProposal proposal={proposal} />;
}
