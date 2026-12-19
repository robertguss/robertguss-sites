export interface CorporateTier {
  id: 'premier' | 'partner' | 'backer';
  name: string;
  priceMonthly: number;
  priceLabel: string;
  slotsLimit: number;
  summary: string;
  perks: string[];
}

export interface IndividualTier {
  name: string;
  priceMonthly: number;
  priceLabel: string;
  perks: string[];
}

export interface ActiveSponsor {
  name: string;
  tier: 'premier' | 'partner' | 'backer';
  url: string;
  tagline: string;
  logoSvg?: string;
}

export const sponsorUrls = {
  githubSponsors: 'https://github.com/sponsors/robertguss',
  contactEmail: 'robert@robertguss.com',
  sponsorsPage: 'https://robertguss.com/sponsors',
} as const;

export const corporateTiers: CorporateTier[] = [
  {
    id: 'premier',
    name: 'Premier / Title',
    priceMonthly: 3000,
    priceLabel: '$3,000/mo',
    slotsLimit: 2,
    summary: 'For engineering teams relying on Rain, Mo, Dana, Trusted TS, Keel, Recon, or CodeKnife in production and wanting direct roadmap influence.',
    perks: [
      'Top-tier logo placement on robertguss.com and all 7 project docs sites',
      'Featured logo in all flagship GitHub READMEs',
      'Monthly 1-on-1 architecture & roadmap sync',
      'Priority bug fixes and feature triage',
      'Pay via Stripe, Invoice / ACH, or GitHub Sponsors',
    ],
  },
  {
    id: 'partner',
    name: 'Partner',
    priceMonthly: 1500,
    priceLabel: '$1,500/mo',
    slotsLimit: 5,
    summary: 'For data and platform companies adopting single-binary Rust tooling across teams.',
    perks: [
      'Prominent logo on robertguss.com/sponsors and project landing pages',
      'Logo in all 7 documentation site footers and flagship READMEs',
      'Quarterly technical check-in call',
      'Priority issue triage',
      'Pay via Stripe, Invoice / ACH, or GitHub Sponsors',
    ],
  },
  {
    id: 'backer',
    name: 'Backer',
    priceMonthly: 500,
    priceLabel: '$500/mo',
    slotsLimit: 10,
    summary: 'For teams that depend on Rain, Mo, Dana, Trusted TS, Keel, Recon, or CodeKnife and want visible open-source support.',
    perks: [
      'Company logo & link on robertguss.com/sponsors and docs footers',
      'Monthly maintainer engineering update',
      'Pay via Invoice / ACH or GitHub Sponsors',
    ],
  },
];

export const individualTiers: IndividualTier[] = [
  {
    name: 'Supporter',
    priceMonthly: 5,
    priceLabel: '$5/mo',
    perks: [
      'Sponsor badge on GitHub',
      'Monthly engineering & release dispatch',
      'Helps fund CI runners, benchmarks, and formal verification',
    ],
  },
  {
    name: 'Insider',
    priceMonthly: 25,
    priceLabel: '$25/mo',
    perks: [
      'Everything in Supporter',
      'Name listed on robertguss.com/sponsors (optional)',
      'Early notes on pre-1.0 language & runtime releases',
    ],
  },
  {
    name: 'Pro Backer',
    priceMonthly: 100,
    priceLabel: '$100/mo',
    perks: [
      'Everything in Insider',
      'Priority Q&A on GitHub issues and architecture discussions',
      'Direct support for keeping every core tool 100% open source',
    ],
  },
];

export const activeSponsors: ActiveSponsor[] = [];
