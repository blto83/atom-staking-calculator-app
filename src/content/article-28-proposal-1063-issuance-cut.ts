// New article: cosmos-hub-proposal-1063-atom-issuance-cut-what-it-means-for-staking-rewards
// Category: APR / APY Education
// Format matches the exact ContentBlock schema from src/types.ts.
//
// ARTICLE METADATA (for articles.ts):
// title: 'Cosmos Hub Proposal 1063: What the 22% ATOM Issuance Cut Means for Staking Rewards'
// slug: 'cosmos-hub-proposal-1063-atom-issuance-cut-what-it-means-for-staking-rewards'
// date: 'December 14, 2026'
// author: 'ATOM Staking Calculator Team'
// readTime: '9 min read'
// category: 'APR / APY Education'
// seoTitle: 'ATOM Issuance Cut: What Proposal 1063 Means for Stakers'
// seoDescription: 'Cosmos Hub Proposal 1063 cut ATOM issuance by about 22%. See what it means for staking rewards by stake size.'
// ogImage: '' (uses site default)
// featured: false
//
// Bolt: verify export name pattern against an existing article's import in
// EducationPage.tsx before naming it. Append metadata to articles.ts array
// (do not re-read or re-print other articles). Create content file at
// src/content/cosmos-hub-proposal-1063-atom-issuance-cut-what-it-means-for-staking-rewards.ts
// Wire EducationPage.tsx via ArticleBody. Run npm run build:prerender.
//
// This article links to these existing slugs. Confirm every one exists in
// articles.ts before wiring, and tell me which are missing (if any) instead of
// guessing or removing links:
//   why-atom-staking-rewards-change-inflation-bonded-ratio-apr
//   cosmos-validator-commission-explained-how-it-affects-atom-rewards
//   atom-staking-vs-just-holding-is-it-worth-it
//   how-cosmos-hub-governance-works-voting-with-staked-atom
//   how-to-use-the-atom-staking-calculator-complete-walkthrough
//   atom-staking-scenarios-100-1000-10000-atom-rewards
//   how-much-atom-to-make-passive-income
//   staking-apr-vs-apy-mathematics-of-compounding-atom
//   how-often-to-claim-and-restake-atom-rewards-fee-break-even-by-stake-size
//   atom-staking-risks-slashing-and-unbonding-period-explained
//
// WORD COUNT: Insert this content exactly as written. Do not pad, shorten, or
// paraphrase to hit any particular number. Report the honest actual count.

import { ContentBlock } from '../types';

export const cosmosHubProposal1063AtomIssuanceCut: ContentBlock[] = [
  {
    type: 'intro',
    text: 'On December 10, 2026, Cosmos Hub voters passed Proposal 1063, a change that cuts the number of new ATOM minted per block by about 22%. News coverage of the vote reports that it brings ATOM issuance back in line with the 10% inflation ceiling the community approved in 2023, and that gross staking rewards fall as a result. If you stake ATOM, or use a calculator with a rate you set last month, your numbers may now be out of date. This guide explains what changed, why issuance had run above the cap in the first place, what the cut means for your rewards at different stake sizes, and what did not change at all.'
  },
  {
    type: 'callout',
    variant: 'quick-take',
    label: 'Quick Take',
    text: 'As reported, Proposal 1063 lowers ATOM issuance from about 12.8% to about 10% a year, and the gross staking reward rate from about 20.2% to about 15.7% before commission. Your balance, your validator and the 21-day unbonding period are untouched. The drop in your yield is real, but the change in your share of the total supply is much smaller, because less new ATOM also means less dilution.'
  },
  {
    type: 'heading',
    level: 2,
    icon: 'help-circle',
    text: '1. What Proposal 1063 Changed'
  },
  {
    type: 'paragraph',
    text: 'Proposal 1063 changes one setting in the Cosmos Hub minting module, called blocks per year. According to news reports on the vote, it was raised from 4,360,000, a value set by a governance vote in November 2020, to 5,600,000. Cosmos Labs and Cosmos Labs Korea first posted a forum draft on November 30, 2026 suggesting 5,542,000, then updated the figure to 5,600,000 using newer block-time measurements. Reports put the final result at roughly 67.7% yes, 32.2% abstain and under 0.1% no, with turnout of about 60% against a 40% quorum.'
  },
  {
    type: 'paragraph',
    text: 'Two practical points are worth noting. The reports say the change needs no software upgrade and was recorded on chain on December 11, 2026. They also say it does not touch the 7% minimum inflation setting or the 67% target for the share of ATOM staked. Treat the exact figures as reported by news coverage, and confirm anything that matters to you in your wallet or on the governance page.'
  },
  {
    type: 'internal-link',
    prefix: 'For the wider picture of how inflation and the share of staked ATOM drive your rate, read our guide on',
    linkText: 'why ATOM staking rewards change',
    suffix: '.',
    articleSlug: 'why-atom-staking-rewards-change-inflation-bonded-ratio-apr'
  },
  {
    type: 'heading',
    level: 2,
    icon: 'trending-up',
    text: '2. Why Issuance Ran Above the 10% Cap'
  },
  {
    type: 'paragraph',
    text: 'The 10% figure is a nominal, per-year rate. The minting module does not mint once a year. It mints a small amount in every block, and to work out that amount it divides the yearly total by the blocks per year setting. If blocks arrive faster than that setting assumes, more blocks are produced in a year, and more ATOM is minted than the nominal rate intended.'
  },
  {
    type: 'formula',
    text: 'Realized yearly inflation ≈ nominal rate × (actual blocks per year ÷ blocks per year setting)'
  },
  {
    type: 'paragraph',
    text: 'A sample of recent blocks reportedly averaged about 5.63 seconds each, which works out to about 5.6 million blocks a year. Against a setting of 4.36 million, that is roughly 28% more blocks than the module expected. A nominal 10% multiplied by 1.28 gives about 12.8%, which matches the realized figure reported before the vote. With the setting raised to 5.6 million, the two numbers line up and the multiplier is about 1.'
  },
  {
    type: 'table',
    headers: ['Item', 'Before Proposal 1063', 'After Proposal 1063'],
    rows: [
      ['Blocks per year setting', '4,360,000', '5,600,000'],
      ['New ATOM minted per block (relative)', '100', 'about 78'],
      ['Realized yearly issuance', 'about 12.8%', 'about 10%'],
      ['Gross staking rate before commission', 'about 20.2%', 'about 15.7%'],
      ['New ATOM created per year', 'baseline', 'about 15.5 million fewer']
    ],
    highlightColumn: 0
  },
  {
    type: 'paragraph',
    text: 'The after column is an estimate. It assumes block times stay near their recent average and that the share of staked ATOM stays similar. If blocks speed up or slow down again, realized issuance will drift above or below 10% until the setting is adjusted once more.'
  },
  {
    type: 'heading',
    level: 2,
    icon: 'calculator',
    text: '3. What It Means for Your Reward Rate'
  },
  {
    type: 'paragraph',
    text: 'The gross rate is what the network pays staked ATOM before your validator takes commission. To see what you receive, subtract commission. With a 5% commission, the reported gross rates become a net rate of about 19.2% before the vote and about 14.9% after it. The table shows the effect on one year of simple, uncompounded rewards.'
  },
  {
    type: 'table',
    headers: ['Stake', 'Yearly rewards before (about 19.2% net)', 'Yearly rewards after (about 14.9% net)', 'Difference'],
    rows: [
      ['100 ATOM', '19.2 ATOM', '14.9 ATOM', '-4.3 ATOM'],
      ['1,000 ATOM', '192 ATOM', '149 ATOM', '-43 ATOM'],
      ['10,000 ATOM', '1,919 ATOM', '1,492 ATOM', '-427 ATOM']
    ],
    highlightColumn: 0
  },
  {
    type: 'paragraph',
    text: 'These are illustrations built on reported network-wide rates and a 5% commission. Your real rate depends on your validator, its commission and how much ATOM is staked at any moment, so use the rate your wallet shows. Notice that the net rate after the vote, about 14.9%, is close to the round 15% many staking examples use. Our own fee and frequency guides use 15% with a 5% commission, so their conclusions barely move.'
  },
  {
    type: 'internal-link',
    prefix: 'For how your validator\'s cut changes the net figure, see our guide on',
    linkText: 'validator commission',
    suffix: '.',
    articleSlug: 'cosmos-validator-commission-explained-how-it-affects-atom-rewards'
  },
  {
    type: 'heading',
    level: 2,
    icon: 'chart-bar',
    text: '4. Why the Headline Drop Overstates the Real Change'
  },
  {
    type: 'paragraph',
    text: 'A staking rate is measured in ATOM, but what matters to a long-term holder is ownership: the share of the total supply you hold. Newly minted ATOM dilutes everyone, and it pays stakers. When issuance falls, stakers earn fewer new ATOM, but every holder is diluted less. A simple way to see the combined effect is to compare your growth with the growth of the whole supply.'
  },
  {
    type: 'formula',
    text: 'Change in your share of supply = (1 + your net rate) ÷ (1 + supply growth) - 1'
  },
  {
    type: 'table',
    headers: ['Holder', 'Before (12.8% issuance)', 'After (10% issuance)'],
    rows: [
      ['Staker (net rate about 19.2% then 14.9%)', 'share grows about 5.7%', 'share grows about 4.5%'],
      ['Unstaked holder', 'share shrinks about 11.3%', 'share shrinks about 9.1%']
    ],
    highlightColumn: 0
  },
  {
    type: 'paragraph',
    text: 'Under these simplified assumptions, the yearly yield for a staker drops by about 4.3 percentage points, but the staker\'s share of supply changes by only about 1.2 points. The gap between staking and not staking narrows from about 17 points to about 13.6. Staking still comes out ahead in this illustration, and the key assumption is that the share of staked ATOM and the commission stay the same. The model ignores the community pool, fees and price moves, so treat it as a way to understand direction rather than a forecast.'
  },
  {
    type: 'internal-link',
    prefix: 'To weigh staking against leaving ATOM in your wallet, read',
    linkText: 'is ATOM staking worth it compared with just holding',
    suffix: '.',
    articleSlug: 'atom-staking-vs-just-holding-is-it-worth-it'
  },
  {
    type: 'heading',
    level: 2,
    icon: 'check-circle',
    text: '5. What Did Not Change'
  },
  {
    type: 'bullet-list',
    items: [
      { label: 'Your balance and delegation.', text: 'The reports describe no change to existing balances, delegations or staking mechanics. You do not need to restake, redelegate or claim anything because of the vote.' },
      { label: 'Pending rewards.', text: 'Rewards you have already earned stay yours to claim. The change affects how much is minted going forward.' },
      { label: 'The unbonding period.', text: 'Unstaking still takes 21 days, and ATOM you are unbonding still earns no rewards during that time.' },
      { label: 'Validator commission.', text: 'Each validator sets its own commission. Proposal 1063 does not change it.' },
      { label: 'The variable nature of the rate.', text: 'Your rate still moves with the share of staked ATOM and with future governance decisions. It was never fixed.' }
    ]
  },
  {
    type: 'internal-link',
    prefix: 'For the rules that did not change, see our guide to',
    linkText: 'ATOM staking risks, slashing and the unbonding period',
    suffix: '.',
    articleSlug: 'atom-staking-risks-slashing-and-unbonding-period-explained'
  },
  {
    type: 'heading',
    level: 2,
    icon: 'zap',
    text: '6. How to Update Your Own Numbers'
  },
  {
    type: 'bullet-list',
    items: [
      { label: 'Check the rate your wallet shows.', text: 'Look at the estimated rate for your validator in your wallet or a block explorer. It may take time to settle after a parameter change.' },
      { label: 'Replace old assumptions.', text: 'Any projection you saved before December 11 may rest on the old rate. Rerun it with a rate near 15% as a cautious starting point, and try a few lower and higher values.' },
      { label: 'Compare a range, not one number.', text: 'Run your stake at a lower, a middle and a higher rate so you can see how sensitive the result is.' },
      { label: 'Keep fees and timing in view.', text: 'A lower rate lengthens the time rewards take to repay a restaking fee, though only slightly at these rates.' }
    ]
  },
  {
    type: 'calculator-cta',
    prefix: 'To rerun your own projection at the new rate, try the',
    suffix: '.'
  },
  {
    type: 'internal-link',
    prefix: 'If you would like a guided tour of the inputs first, read',
    linkText: 'how to use the ATOM staking calculator',
    suffix: '.',
    articleSlug: 'how-to-use-the-atom-staking-calculator-complete-walkthrough'
  },
  {
    type: 'internal-link',
    prefix: 'For worked examples at three stake sizes, see our guide to',
    linkText: 'ATOM staking scenarios for 100, 1,000 and 10,000 ATOM',
    suffix: '.',
    articleSlug: 'atom-staking-scenarios-100-1000-10000-atom-rewards'
  },
  {
    type: 'internal-link',
    prefix: 'To turn a rate into a monthly income target, see',
    linkText: 'how much ATOM you need to make passive income',
    suffix: '.',
    articleSlug: 'how-much-atom-to-make-passive-income'
  },
  {
    type: 'heading',
    level: 2,
    icon: 'clock',
    text: '7. What Could Change Next'
  },
  {
    type: 'paragraph',
    text: 'Coverage of the vote also mentions further tokenomics discussions on the Hub. It reports a staking incentive proposal, with discussion expected in the week of January 10 and an on-chain vote in the week of January 24, a revenue-linked inflation mechanism tentatively around February 10, and a proposal on asset issuance and distribution in the week of February 24. These dates were described as tentative, and nothing about them is decided. They show that ATOM rewards are shaped by ongoing governance, so a rate that looks stable today can be changed by a future vote.'
  },
  {
    type: 'paragraph',
    text: 'If you stake, you can take part. Staked ATOM carries voting weight, and your validator may vote on your behalf if you do not.'
  },
  {
    type: 'internal-link',
    prefix: 'To learn how voting works and how to use your stake, read',
    linkText: 'how Cosmos Hub governance works',
    suffix: '.',
    articleSlug: 'how-cosmos-hub-governance-works-voting-with-staked-atom'
  },
  {
    type: 'heading',
    level: 2,
    icon: 'help-circle-violet',
    text: '8. Common Misreadings of the Vote'
  },
  {
    type: 'bullet-list',
    items: [
      { label: 'My ATOM was cut by 22%.', text: 'No. The change reduces how much new ATOM is minted each block. Your balance is unchanged.' },
      { label: 'I must act now.', text: 'Nothing in the reports requires you to restake, unstake or switch validators.' },
      { label: 'Lower inflation means a higher price.', text: 'Nothing about the vote promises that. Price depends on many factors, and this article does not forecast the price.' },
      { label: 'My calculator is broken.', text: 'A calculator uses the rate you enter. If your saved rate dates from before the vote, update it.' },
      { label: 'The new rate is permanent.', text: 'Rewards also move with the share of staked ATOM, block times and future governance decisions.' },
      { label: 'Compounding no longer matters.', text: 'It still does, only at a somewhat lower rate. Frequency matters less than most people think, as our compounding guides show.' }
    ]
  },
  {
    type: 'internal-link',
    prefix: 'For how compounding behaves at a given rate, see our guide to',
    linkText: 'APR vs APY for ATOM staking',
    suffix: '.',
    articleSlug: 'staking-apr-vs-apy-mathematics-of-compounding-atom'
  },
  {
    type: 'internal-link',
    prefix: 'And to decide how often to restake at the new rate, read',
    linkText: 'how often to claim and restake ATOM rewards',
    suffix: '.',
    articleSlug: 'how-often-to-claim-and-restake-atom-rewards-fee-break-even-by-stake-size'
  },
  {
    type: 'heading',
    level: 2,
    icon: 'help-circle',
    text: 'Frequently Asked Questions'
  },
  {
    type: 'faq',
    items: [
      {
        question: 'What is Cosmos Hub Proposal 1063?',
        answer: 'It is a governance proposal that raised the blocks per year setting of the minting module from 4,360,000 to 5,600,000, as reported. The effect is to reduce the ATOM minted per block by about 22% so that realized issuance returns to the approved 10% ceiling.'
      },
      {
        question: 'Will my ATOM staking rewards go down?',
        answer: 'Reports estimate the gross staking rate falling from about 20.2% to about 15.7% before commission. Your actual rate depends on your validator and on how much ATOM is staked, so check the estimate in your wallet.'
      },
      {
        question: 'Do I need to do anything with my staked ATOM?',
        answer: 'The reports describe no required action. Balances, delegations and the 21-day unbonding period are unchanged.'
      },
      {
        question: 'Why was ATOM issuance above 10% in the first place?',
        answer: 'The minting module spreads yearly issuance over an assumed number of blocks. Blocks arrived faster than the old setting assumed, so more blocks, and more minting, took place each year than the nominal rate intended.'
      },
      {
        question: 'Does lower inflation mean ATOM staking is no longer worth it?',
        answer: 'Under the simple model in this guide, staking still grows your share of supply faster than not staking, though by a smaller margin. The model ignores price changes and fees, and it is not a forecast.'
      },
      {
        question: 'What rate should I use in a staking calculator now?',
        answer: 'Use the estimate your wallet or a block explorer shows for your validator, and test a range around it. A rate near 15% is a reasonable cautious starting point after the change, but it is not a promise.'
      }
    ]
  },
  {
    type: 'key-takeaways',
    items: [
      'Proposal 1063 raised the blocks per year setting from 4.36 million to 5.6 million, cutting ATOM minted per block by about 22%, as reported.',
      'Issuance had run near 12.8% because blocks arrive faster than the old setting assumed. The change aims to bring it back to the 10% ceiling.',
      'Reported gross staking rates fall from about 20.2% to about 15.7% before commission, roughly 19.2% to 14.9% net at 5% commission.',
      'Less new ATOM also means less dilution, so the change in your share of supply is much smaller than the change in yield.',
      'Balances, delegations, pending rewards and the 21-day unbonding period are unchanged.',
      'Update any saved projection to the new rate and compare a range, because governance can change rewards again.'
    ]
  },
  {
    type: 'callout',
    variant: 'disclaimer',
    text: 'This article is for educational purposes only and does not constitute financial or tax advice. Figures about Proposal 1063 are taken from news coverage of the vote and may be revised, and the rate, supply and dilution calculations use simplified, hypothetical assumptions. Real staking rewards vary by validator, commission and network conditions, and they can change. Check the figures your wallet and the official governance pages show before you act. Never share your recovery phrase with anyone.'
  }
];
