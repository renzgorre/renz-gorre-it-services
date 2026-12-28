import type { ProposalConfig } from "./schema";
import { SAMPLE_CLIENT_PROPOSAL } from "./sample-client";

export * from "./schema";

/**
 * Register every client proposal here.
 * Each entry automatically builds as an unindexed (`noindex, nofollow`) route at `/p/<slug>`.
 */
export const PROPOSALS: ProposalConfig[] = [
  SAMPLE_CLIENT_PROPOSAL,
];

export function getAllProposals(): ProposalConfig[] {
  return PROPOSALS;
}

export function getProposalBySlug(slug: string): ProposalConfig | undefined {
  return PROPOSALS.find((proposal) => proposal.slug === slug);
}
