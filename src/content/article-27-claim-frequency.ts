// New article: how-often-to-claim-and-restake-atom-rewards-fee-break-even-by-stake-size
// Category: APR / APY Education
// Format matches the exact ContentBlock schema from src/types.ts.
//
// ARTICLE METADATA (for articles.ts):
// title: 'How Often Should You Claim and Restake ATOM? A Fee Break-Even Guide by Stake Size'
// slug: 'how-often-to-claim-and-restake-atom-rewards-fee-break-even-by-stake-size'
// date: 'December 10, 2026'
// author: 'ATOM Staking Calculator Team'
// readTime: '10 min read'
// category: 'APR / APY Education'
// seoTitle: 'ATOM Claim Frequency: Fee Break-Even by Stake Size'
// seoDescription: 'How often should you claim and restake ATOM? See fee break-even tables for stakes from 50 to 10,000 ATOM.'
// ogImage: '' (uses site default)
// featured: false
//
// Bolt: verify export name pattern against an existing article's import in
// EducationPage.tsx before naming it. Append metadata to articles.ts array
// (do not re-read or re-print other articles). Create content file at
// src/content/how-often-to-claim-and-restake-atom-rewards-fee-break-even-by-stake-size.ts
// Wire EducationPage.tsx via ArticleBody. Run npm run build:prerender.
//
// This article links to these existing slugs. Confirm every one exists in
// articles.ts before wiring, and tell me which are missing (if any) instead of
// guessing or removing links:
//   how-to-claim-atom-staking-rewards-when-and-whether-to-restake
//   staking-apr-vs-apy-mathematics-of-compounding-atom
//   does-daily-compounding-increase-atom-staking-rewards
//   cosmos-validator-commission-explained-how-it-affects-atom-rewards
//   how-to-use-the-atom-staking-calculator-complete-walkthrough
//   atom-staking-scenarios-100-1000-10000-atom-rewards
//   atom-staking-tax-implications-and-reporting-guide
//   why-atom-staking-rewards-change-inflation-bonded-ratio-apr
//   how-to-set-up-keplr-wallet-for-atom-staking-2026
//   common-atom-staking-mistakes-and-how-to-avoid-them
//
// WORD COUNT: Insert this content exactly as written. Do not pad, shorten, or
// paraphrase to hit any particular number. Report the honest actual count.

import { ContentBlock } from '../types';

export const howOftenToClaimAndRestakeAtomRewards: ContentBlock[] = [
  {
    type: 'intro',
    text: 'Every claim of your ATOM staking rewards costs a network fee, and restaking them costs another. Claim and restake too rarely and your rewards sit idle instead of compounding. Do it too often and the fees eat the gain. Most guides stop at it depends. This one puts numbers on it. Using a single, clearly labelled set of assumptions, it shows what a claim-and-restake cycle costs, how quickly your rewards pay that cost back, and which rhythm makes sense for stakes from 50 to 10,000 ATOM. The short version is that the answer is far less stressful than it sounds.'
  },
  {
    type: 'callout',
    variant: 'quick-take',
    label: 'Quick Take',
    text: 'Claiming alone does not earn you more. Only restaking does. With a hypothetical fee of 0.01 ATOM per claim-and-restake cycle, stakes up to about 500 ATOM do well with a monthly rhythm, larger stakes gain a little from weekly, and daily is not worth the effort at any size.'
  },
  {
    type: 'heading',
    level: 2,
    icon: 'help-circle',
    text: '1. Claiming and Restaking Are Two Different Things'
  },
  {
    type: 'paragraph',
    text: 'When you stake, your delegation earns rewards that build up as a pending balance. Claiming moves that pending balance into your spendable wallet balance. It does not make the pending rewards grow any faster. Restaking is the second step: you delegate the claimed ATOM, so it begins earning rewards of its own. Only that second step produces compounding.'
  },
  {
    type: 'paragraph',
    text: 'Two points from the Cosmos SDK distribution documentation matter for timing. First, the documentation describes rewards as stored against your delegation until you withdraw them and does not describe any expiry, so waiting to claim does not cost you the rewards themselves. Second, it states that whenever tokens are bonded, unbonded, or redelegated on an existing delegation, a full withdrawal of the rewards takes place. In practice, changing a delegation pays out your pending rewards at the same time, which is worth knowing before you move your stake.'
  },
  {
    type: 'internal-link',
    prefix: 'For the step-by-step process of claiming in a wallet, see our guide on',
    linkText: 'how to claim ATOM staking rewards',
    suffix: '.',
    articleSlug: 'how-to-claim-atom-staking-rewards-when-and-whether-to-restake'
  },
  {
    type: 'heading',
    level: 2,
    icon: 'trending-up',
    text: '2. Why Frequency Only Matters When You Restake'
  },
  {
    type: 'paragraph',
    text: 'If you never restake, claiming daily, monthly, or once a year gives you the same total rewards, because the stake that earns them never changes. If you do restake, each cycle adds the rewards earned so far to your stake, so the next period earns slightly more. The more often you do it, the more compounding you capture, with sharply diminishing returns. The table below uses a 15% APR with a 5% validator commission, which nets 14.25% a year, and ignores fees for now.'
  },
  {
    type: 'table',
    headers: ['Restake rhythm', 'Effective yearly rate before fees', 'Extra compared with once a year'],
    rows: [
      ['Once a year', '14.25%', 'None'],
      ['Quarterly', '15.03%', '+0.78 points'],
      ['Monthly', '15.22%', '+0.97 points'],
      ['Weekly', '15.29%', '+1.04 points'],
      ['Daily', '15.31%', '+1.06 points']
    ],
    highlightColumn: 0
  },
  {
    type: 'paragraph',
    text: 'The last row is the striking one. Restaking every single day instead of once a year adds just over one percentage point to your yearly rate, and that is before a single fee is paid. Going from monthly to daily adds about 0.09 points. That is the entire prize for perfect timing, which is why fees, not compounding, decide the question.'
  },
  {
    type: 'internal-link',
    prefix: 'For the maths behind these effective rates, see our guide to',
    linkText: 'APR vs APY for ATOM staking',
    suffix: '.',
    articleSlug: 'staking-apr-vs-apy-mathematics-of-compounding-atom'
  },
  {
    type: 'internal-link',
    prefix: 'For a closer look at the daily case, read',
    linkText: 'does daily compounding increase ATOM staking rewards',
    suffix: '.',
    articleSlug: 'does-daily-compounding-increase-atom-staking-rewards'
  },
  {
    type: 'heading',
    level: 2,
    icon: 'calculator',
    text: '3. What One Claim and Restake Cycle Costs'
  },
  {
    type: 'paragraph',
    text: 'Network fees on the Cosmos Hub are paid in ATOM, and they vary with your wallet, its gas settings, and network conditions, so there is no single true number. This guide uses one hypothetical fee of 0.005 ATOM per transaction. Restaking normally takes two steps, a claim and then a delegation, so one cycle is assumed to cost 0.01 ATOM. Some wallets bundle the steps and some do not, and claiming from several validators at once can cost more than claiming from one, so use the fee your own wallet shows before you confirm.'
  },
  {
    type: 'paragraph',
    text: 'Against that cost, here is what different stakes earn. The figures are a simple daily share of the 14.25% net rate.'
  },
  {
    type: 'table',
    headers: ['Stake', 'Rewards per day', 'Rewards per 30 days', 'Time for rewards to cover one cycle'],
    rows: [
      ['50 ATOM', '0.020 ATOM', '0.59 ATOM', 'about 12 hours'],
      ['100 ATOM', '0.039 ATOM', '1.17 ATOM', 'about 6 hours'],
      ['500 ATOM', '0.195 ATOM', '5.86 ATOM', 'about 1.2 hours'],
      ['1,000 ATOM', '0.390 ATOM', '11.7 ATOM', 'about 37 minutes'],
      ['5,000 ATOM', '1.95 ATOM', '58.6 ATOM', 'about 7 minutes'],
      ['10,000 ATOM', '3.90 ATOM', '117 ATOM', 'about 4 minutes']
    ],
    highlightColumn: 0
  },
  {
    type: 'paragraph',
    text: 'Read the last column as a sense of scale. On a 1,000 ATOM stake, one cycle is covered by well under an hour of rewards. The fee only becomes a real question for small stakes or for very frequent restaking.'
  },
  {
    type: 'internal-link',
    prefix: 'For how commission produces the 14.25% net rate used here, see our guide on',
    linkText: 'validator commission',
    suffix: '.',
    articleSlug: 'cosmos-validator-commission-explained-how-it-affects-atom-rewards'
  },
  {
    type: 'heading',
    level: 2,
    icon: 'zap',
    text: '4. The Break-Even Test: Pending Rewards Against the Fee'
  },
  {
    type: 'paragraph',
    text: 'A simple test tells you whether a restake is worth it right now, whatever your stake size. Restaking puts your pending rewards to work at the net annual rate, so the question is how many days of that extra earning it takes to repay the cycle fee.'
  },
  {
    type: 'formula',
    text: 'Days to earn back the fee = cycle fee ÷ (pending rewards × net annual rate ÷ 365)'
  },
  {
    type: 'paragraph',
    text: 'With the hypothetical 0.01 ATOM fee and the 14.25% net rate, the payback depends only on how much you are restaking:'
  },
  {
    type: 'table',
    headers: ['Pending rewards you restake', 'Days to earn back a 0.01 ATOM cycle'],
    rows: [
      ['0.1 ATOM', 'about 256 days'],
      ['0.5 ATOM', 'about 51 days'],
      ['1 ATOM', 'about 26 days'],
      ['2 ATOM', 'about 13 days'],
      ['5 ATOM', 'about 5 days'],
      ['10 ATOM', 'about 3 days']
    ],
    highlightColumn: 0
  },
  {
    type: 'paragraph',
    text: 'A reasonable rule of thumb is to restake once the payback is a few weeks or less, which in this illustration means pending rewards of roughly 1 ATOM or more. If your fee is higher, the threshold rises in proportion, and if it is lower, the threshold falls. This is a guide, not a rule, and the exact threshold you choose matters much less than avoiding the habit of restaking tiny amounts again and again.'
  },
  {
    type: 'calculator-cta',
    prefix: 'To test these numbers against your own stake and rate, try the',
    suffix: '.'
  },
  {
    type: 'internal-link',
    prefix: 'If you would like a guided tour first, read',
    linkText: 'how to use the ATOM staking calculator',
    suffix: '.',
    articleSlug: 'how-to-use-the-atom-staking-calculator-complete-walkthrough'
  },
  {
    type: 'heading',
    level: 2,
    icon: 'chart-bar',
    text: '5. How Much of Your Rewards the Fee Takes'
  },
  {
    type: 'paragraph',
    text: 'Another way to see the same thing is the fee as a share of the rewards you restake each time. The table uses the same 0.01 ATOM cycle fee and a 30-day month.'
  },
  {
    type: 'table',
    headers: ['Stake', 'Weekly', 'Monthly', 'Quarterly'],
    rows: [
      ['50 ATOM', '7.32%', '1.71%', '0.56%'],
      ['100 ATOM', '3.66%', '0.85%', '0.28%'],
      ['500 ATOM', '0.73%', '0.17%', '0.06%'],
      ['1,000 ATOM', '0.37%', '0.09%', '0.03%'],
      ['5,000 ATOM', '0.07%', '0.02%', '0.01%'],
      ['10,000 ATOM', '0.04%', '0.01%', 'under 0.01%']
    ],
    highlightColumn: 0
  },
  {
    type: 'paragraph',
    text: 'Fee share is a blunt measure. A 7% share on a 50 ATOM stake sounds heavy, but it is 7% of about a tenth of an ATOM. Keep the absolute amounts in view, which is what the next section does.'
  },
  {
    type: 'heading',
    level: 2,
    icon: 'check-circle',
    text: '6. A Sensible Rhythm by Stake Size'
  },
  {
    type: 'paragraph',
    text: 'The next table puts compounding and fees together. For each rhythm it shows the yearly gain in ATOM compared with restaking only once a year, after paying the fees for every restake in between. Higher is better.'
  },
  {
    type: 'table',
    headers: ['Stake', 'Quarterly', 'Monthly', 'Weekly', 'Daily'],
    rows: [
      ['100 ATOM', '+0.75', '+0.86', '+0.53', '-2.58'],
      ['500 ATOM', '+3.87', '+4.73', '+4.70', '+1.67'],
      ['1,000 ATOM', '+7.77', '+9.58', '+9.92', '+6.98'],
      ['5,000 ATOM', '+38.96', '+48.32', '+51.63', '+49.47'],
      ['10,000 ATOM', '+77.94', '+96.75', '+103.77', '+102.57']
    ],
    highlightColumn: 0
  },
  {
    type: 'paragraph',
    text: 'Two patterns stand out. On small stakes, monthly is the peak. Weekly already loses ground, and daily loses money outright on 100 ATOM, because 364 restakes cost 3.64 ATOM in fees against about 1 ATOM of extra compounding. On large stakes, weekly comes out on top, but daily is only slightly behind, so there is no reason to go that far. Choosing monthly instead of weekly on 10,000 ATOM gives up about 7 ATOM a year in this illustration.'
  },
  {
    type: 'table',
    headers: ['Stake', 'Sensible rhythm', 'Why'],
    rows: [
      ['Up to about 100 ATOM', 'Quarterly or monthly', 'Even the ideal rhythm adds under 1 ATOM a year, so keep it simple'],
      ['About 500 ATOM', 'Monthly', 'Monthly and weekly are almost equal, and monthly is less work'],
      ['About 1,000 ATOM', 'Monthly or weekly', 'Weekly adds about 0.3 ATOM a year over monthly'],
      ['5,000 ATOM and above', 'Weekly or monthly', 'Weekly adds about 3 ATOM a year over monthly at 5,000 ATOM and about 7 at 10,000'],
      ['Any size', 'Not daily', 'Daily does not beat weekly at any size in these illustrations']
    ],
    highlightColumn: 0
  },
  {
    type: 'internal-link',
    prefix: 'For longer-term reward examples at three stake sizes, see our guide to',
    linkText: 'ATOM staking scenarios for 100, 1,000 and 10,000 ATOM',
    suffix: '.',
    articleSlug: 'atom-staking-scenarios-100-1000-10000-atom-rewards'
  },
  {
    type: 'heading',
    level: 2,
    icon: 'clock',
    text: '7. What Can Change the Answer'
  },
  {
    type: 'bullet-list',
    items: [
      { label: 'The fee you actually pay.', text: 'If your fee is double the illustration, the break-even pending amount doubles with it. If it is half, the amount halves.' },
      { label: 'The rate you actually earn.', text: 'Rewards move with inflation, the bonded ratio, and your validator\'s commission. A lower rate lengthens every payback period, and a higher rate shortens it.' },
      { label: 'How many validators you use.', text: 'Claiming from several validators at once is possible in many wallets, but the fee can be higher than for one. A split stake can justify a slower rhythm.' },
      { label: 'Tax and bookkeeping.', text: 'In some countries staking rewards count as income when they are paid out, and each claim creates a record you may need to keep. Rules differ widely, so check yours.' },
      { label: 'Your own attention.', text: 'A rhythm you will actually keep beats a perfect one you abandon after two months.' }
    ]
  },
  {
    type: 'internal-link',
    prefix: 'For why the rate itself moves, see our guide on',
    linkText: 'why ATOM staking rewards change',
    suffix: '.',
    articleSlug: 'why-atom-staking-rewards-change-inflation-bonded-ratio-apr'
  },
  {
    type: 'internal-link',
    prefix: 'For how claims can matter at tax time, read our guide to',
    linkText: 'ATOM staking tax implications',
    suffix: '.',
    articleSlug: 'atom-staking-tax-implications-and-reporting-guide'
  },
  {
    type: 'heading',
    level: 2,
    icon: 'check-circle',
    text: '8. A Simple Routine You Can Follow'
  },
  {
    type: 'bullet-list',
    items: [
      { label: 'Pick one rhythm for your stake size.', text: 'Use the table above as a starting point: monthly for most stakes, weekly only if your stake is large and you do not mind the routine.' },
      { label: 'Check the fee before you confirm.', text: 'Your wallet shows the fee. Put it into the payback formula and restake only when the payback is a few weeks or less.' },
      { label: 'Keep a small reserve of liquid ATOM.', text: 'Do not restake your last few ATOM. You need some unstaked ATOM to pay the fees on future transactions such as redelegating or unstaking.' },
      { label: 'Skip a round when the pending amount is tiny.', text: 'If rewards have not reached your threshold, let them keep accruing. The documentation describes no expiry on pending rewards.' },
      { label: 'Keep a simple record.', text: 'Note the date and amount of each claim so that tax time is easy.' },
      { label: 'Review every few months.', text: 'Re-check your validator, its commission, and the fee you pay. Change your rhythm if any of them has moved a lot.' }
    ]
  },
  {
    type: 'internal-link',
    prefix: 'If you have not set up a staking wallet yet, start with our guide to',
    linkText: 'setting up a Keplr wallet for ATOM staking',
    suffix: '.',
    articleSlug: 'how-to-set-up-keplr-wallet-for-atom-staking-2026'
  },
  {
    type: 'heading',
    level: 2,
    icon: 'help-circle-violet',
    text: '9. Common Mistakes With Claim Frequency'
  },
  {
    type: 'bullet-list',
    items: [
      { label: 'Claiming without restaking.', text: 'Claiming alone does not compound. If you do not plan to restake, there is no reason to claim often.' },
      { label: 'Restaking every day.', text: 'Daily adds a fee for roughly 0.02 percentage points more than weekly, and it loses money on small stakes.' },
      { label: 'Restaking tiny amounts.', text: 'In the illustration, a pending balance of 0.1 ATOM takes about 256 days to repay a 0.01 ATOM cycle.' },
      { label: 'Spending the fee reserve.', text: 'Restaking everything can leave you without the ATOM needed to pay your next fee.' },
      { label: 'Chasing perfect timing.', text: 'On a 1,000 ATOM stake, the gap between monthly and weekly is about a third of an ATOM a year.' },
      { label: 'Forgetting the paper trail.', text: 'Frequent claims create many records. Keep notes as you go instead of rebuilding them later.' }
    ]
  },
  {
    type: 'internal-link',
    prefix: 'For the wider list of beginner pitfalls, see our guide on',
    linkText: 'common ATOM staking mistakes',
    suffix: '.',
    articleSlug: 'common-atom-staking-mistakes-and-how-to-avoid-them'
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
        question: 'How often should I claim my ATOM staking rewards?',
        answer: 'Claiming itself does not change how much you earn. If you restake, a monthly rhythm suits most stakes up to about 500 ATOM, and weekly or monthly suits larger ones, based on a hypothetical fee of 0.01 ATOM per claim-and-restake cycle. Check the fee your wallet actually shows.'
      },
      {
        question: 'Do staking rewards expire if I do not claim them?',
        answer: 'The Cosmos SDK documentation describes rewards as stored against your delegation until they are withdrawn and does not describe any expiry. Waiting does not cost you the rewards, although unclaimed rewards are not compounding either.'
      },
      {
        question: 'Does claiming rewards compound them?',
        answer: 'No. Claimed rewards sit in your wallet until you delegate them. Only after you restake do they begin earning rewards of their own.'
      },
      {
        question: 'Is it worth restaking small amounts of rewards?',
        answer: 'Use the payback test. With a hypothetical 0.01 ATOM fee and a 14.25% net rate, restaking 1 ATOM repays the fee in about 26 days, while restaking 0.1 ATOM takes about 256 days. Small amounts are usually better left to accumulate.'
      },
      {
        question: 'Is restaking every day worth it?',
        answer: 'In these illustrations, no. Daily restaking adds about 0.02 percentage points over weekly before fees, and after fees it loses money on a 100 ATOM stake.'
      },
      {
        question: 'Do I have to claim before I redelegate or unstake?',
        answer: 'Usually not. The documentation states that changing an existing delegation triggers a full withdrawal of the pending rewards on it. Check your wallet confirmation screen to see what it will do.'
      }
    ]
  },
  {
    type: 'key-takeaways',
    items: [
      'Claiming alone does not compound. Only restaking puts your rewards back to work.',
      'Pending rewards do not expire according to the Cosmos SDK documentation, so there is no rush to claim.',
      'Perfect timing is worth about one extra percentage point a year at most, which is why fees decide the question.',
      'Restake when the payback on the fee is a few weeks or less. In the illustration that means about 1 ATOM or more pending.',
      'Monthly suits most stakes up to about 500 ATOM, weekly or monthly suits larger ones, and daily is not worth it at any size.',
      'Check your real fee and keep a small reserve of liquid ATOM for future transactions.'
    ]
  },
  {
    type: 'callout',
    variant: 'disclaimer',
    text: 'This article is for educational purposes only and does not constitute financial or tax advice. The fee, the 15% APR, and the 5% commission used in the illustrations are hypothetical, and real fees and rewards vary by wallet, validator, and network conditions. Check the figures your wallet shows before you act on any calculation here. Never share your recovery phrase with anyone.'
  }
];
