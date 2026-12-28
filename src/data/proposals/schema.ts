export interface ProposalTier {
  id: string;
  name: string;
  badge?: string;
  recommended?: boolean;
  price: string;
  timeline: string;
  summary: string;
  deliverables: string[];
}

export interface ProposalMilestone {
  stage: string;
  percentage: string;
  timing: string;
  details: string;
}

export interface ProposalConfig {
  slug: string;
  clientName: string;
  clientCompany: string;
  projectTitle: string;
  preparedDate: string;
  validUntil: string;
  summary: string;
  goals: string[];
  tiers: ProposalTier[];
  milestones: ProposalMilestone[];
  clientInputs: string[];
  nextSteps: string[];
}
