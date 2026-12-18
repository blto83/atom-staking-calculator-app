// New article: how-to-unstake-latom-veno-finance-liquid-atom-wait-fees-and-exit-options
// Category: APR / APY Education
// Format matches the exact ContentBlock schema from src/types.ts.
//
// ARTICLE METADATA (for articles.ts):
// title: 'How to Unstake LATOM on Veno Finance: Wait Time, Fees, and Exit Options'
// slug: 'how-to-unstake-latom-veno-finance-liquid-atom-wait-fees-and-exit-options'
// date: 'December 18, 2026'
// author: 'ATOM Staking Calculator Team'
// readTime: '9 min read'
// category: 'APR / APY Education'
// seoTitle: 'Unstake LATOM on Veno: Wait Time, Fees, Exit Options'
// seoDescription: 'How to unstake LATOM from Veno Finance: the up-to-24-day wait, 0.2% fee, the claim NFT, and faster exit options.'
// ogImage: '' (uses site default)
// featured: false
//
// Bolt: verify export name pattern against an existing article's import in
// EducationPage.tsx before naming it. Append metadata to articles.ts array
// (do not re-read or re-print other articles). Create content file at
// src/content/how-to-unstake-latom-veno-finance-liquid-atom-wait-fees-and-exit-options.ts
// Wire EducationPage.tsx via ArticleBody. Run npm run build:prerender.
//
// This article links to these existing slugs. Confirm every one exists in
// articles.ts before wiring, and tell me which are missing (if any) instead of
// guessing or removing links:
//   atom-liquid-staking-vs-native-staking-pros-cons-risks
//   how-to-unstake-atom-step-by-step-undelegating-guide
//   atom-staking-risks-slashing-and-unbonding-period-explained
//   can-you-lose-money-staking-atom
//   cosmos-hub-proposal-1063-atom-issuance-cut-what-it-means-for-staking-rewards
//   how-to-choose-the-right-cosmos-validator-5-core-metrics
//   common-atom-staking-mistakes-and-how-to-avoid-them
//   how-to-use-the-atom-staking-calculator-complete-walkthrough
//   self-custody-vs-exchange-staking-atom-which-is-safer
//   how-to-set-up-keplr-wallet-for-atom-staking-2026
//
// WORD COUNT: Insert this content exactly as written. Do not pad, shorten, or
// paraphrase to hit any particular number. Report the honest actual count.

import { ContentBlock } from '../types';

export const howToUnstakeLatomVenoFinance: ContentBlock[] = [
  {
    type: 'intro',
    text: 'Liquid ATOM, or LATOM, is the receipt token you get when you stake ATOM through Veno Finance. It is popular with people who want staking rewards to compound automatically, but getting out is different from unstaking ATOM directly on the Cosmos Hub. There is a burn step, a claim NFT, a batch schedule and a withdrawal fee, and there is a second route that skips the wait altogether by selling the token. This guide explains how both exits work, what each one costs in time and ATOM, and what to check before you press confirm. It is based on Veno\'s own documentation as we read it in mid-December 2026. This site is not affiliated with Veno Finance.'
  },
  {
    type: 'callout',
    variant: 'quick-take',
    label: 'Quick Take',
    text: 'According to Veno\'s documentation, unstaking burns your LATOM, costs a 0.2% withdrawal fee and takes up to 24 days: 21 days of Cosmos Hub unbonding plus batches processed every 3 days. You receive an NFT that represents your claim, and whoever holds it at the end can collect the ATOM. Selling LATOM on a market is faster but is priced by the market, not by Veno, and trading volume can be thin. Always trust the review screen over any guide, including this one.'
  },
  {
    type: 'heading',
    level: 2,
    icon: 'help-circle',
    text: '1. What LATOM Is and How It Works'
  },
  {
    type: 'paragraph',
    text: 'Veno describes LATOM as a liquid staking token for ATOM that lives on Cronos, a separate blockchain. You stake ATOM through Veno and receive LATOM at the latest internal exchange rate. Veno bridges the ATOM to the Cosmos Hub and delegates it to validators that it selects, and it says it auto-compounds the rewards. Instead of paying rewards out to you, the rewards raise the exchange rate, so over time one LATOM becomes redeemable for more ATOM. Veno\'s documentation lists the validator set it uses for ATOM and states that Veno keeps the right to change it.'
  },
  {
    type: 'paragraph',
    text: 'The trade-off against staking directly is that your ATOM sits inside a protocol. You rely on Veno\'s smart contracts, its bridge, its validator choices and its exchange-rate accounting, on top of the normal rules of the Cosmos Hub. That is the central difference to keep in mind throughout this guide.'
  },
  {
    type: 'internal-link',
    prefix: 'For the general comparison, read our guide to',
    linkText: 'liquid staking vs native staking',
    suffix: '.',
    articleSlug: 'atom-liquid-staking-vs-native-staking-pros-cons-risks'
  },
  {
    type: 'heading',
    level: 2,
    icon: 'zap',
    text: '2. Two Ways to Exit and How They Differ'
  },
  {
    type: 'table',
    headers: ['Factor', 'Unstake through Veno', 'Sell LATOM on a market', 'Unstake native ATOM on the Hub'],
    rows: [
      ['Wait', 'Up to 24 days per Veno', 'Minutes, if a buyer exists', '21 days'],
      ['Fee', '0.2% withdrawal fee per Veno, plus network fees', 'Trading fee, slippage, network fees', 'Network fee only'],
      ['Price you get', 'LATOM at the exchange rate when it settles', 'Whatever the market pays', 'Your full delegated ATOM'],
      ['Main risk', 'Protocol and bridge risk during the wait', 'Thin liquidity and price gaps', 'Rewards stop for 21 days'],
      ['Suits you when', 'You are not in a hurry and want full value', 'You need to leave quickly', 'You staked directly']
    ],
    highlightColumn: 0
  },
  {
    type: 'paragraph',
    text: 'None of these is the right answer for everyone. The first is the slow route that returns the full value at the exchange rate. The second is the fast route, where you accept the market price. The third only applies if you staked ATOM yourself, and it is included for comparison.'
  },
  {
    type: 'heading',
    level: 2,
    icon: 'check-circle',
    text: '3. How Unstaking Through Veno Works Step by Step'
  },
  {
    type: 'paragraph',
    text: 'Veno\'s user guide walks through the flow using CRO as its example, and its description of ATOM follows the same pattern: burn the liquid token, receive an NFT, wait, then claim. Screens and labels can change, so use this as a map and not a script.'
  },
  {
    type: 'bullet-list',
    items: [
      { label: 'Open the staking area.', text: 'Go to the unstake section for ATOM and enter the amount of LATOM you want to redeem.' },
      { label: 'Read the review screen.', text: 'It shows the amount you will receive, the withdrawal fee and the expected unlock date. Do not continue unless all three look right.' },
      { label: 'Confirm in your wallet.', text: 'The transaction burns your LATOM and settles it at the exchange rate. Check the network fee your wallet shows.' },
      { label: 'Receive the claim NFT.', text: 'The NFT represents a claimable amount of ATOM as of a specific date. It is held in your wallet.' },
      { label: 'Wait for the unlock date.', text: 'The Cosmos Hub needs 21 days to unbond, and Veno processes unstaking in batches every 3 days, so the total can reach 24 days.' },
      { label: 'Claim with the same wallet.', text: 'Whoever holds the NFT when the wait ends can claim the ATOM, so keep it in the wallet you control until you have claimed.' }
    ]
  },
  {
    type: 'internal-link',
    prefix: 'If you staked directly instead, follow our guide on',
    linkText: 'how to unstake ATOM step by step',
    suffix: '.',
    articleSlug: 'how-to-unstake-atom-step-by-step-undelegating-guide'
  },
  {
    type: 'heading',
    level: 2,
    icon: 'calculator',
    text: '4. What the Wait and the Fee Really Cost'
  },
  {
    type: 'paragraph',
    text: 'Two costs are easy to confuse. The first is the withdrawal fee, which is a flat share of what you redeem. The second is the rewards you do not earn while your ATOM is unbonding, which applies to native staking as well. The table uses a 15% yearly rate as a round illustration. Your real rate differs.'
  },
  {
    type: 'formula',
    text: 'Rewards not earned during the wait ≈ stake × yearly rate × days waiting ÷ 365'
  },
  {
    type: 'table',
    headers: ['Stake redeemed', '0.2% withdrawal fee', 'Rewards not earned over 21 days', 'Rewards not earned over 24 days'],
    rows: [
      ['100 ATOM', '0.2 ATOM', '0.86 ATOM', '0.99 ATOM'],
      ['500 ATOM', '1 ATOM', '4.3 ATOM', '4.9 ATOM'],
      ['1,000 ATOM', '2 ATOM', '8.6 ATOM', '9.9 ATOM'],
      ['10,000 ATOM', '20 ATOM', '86 ATOM', '99 ATOM']
    ],
    highlightColumn: 0
  },
  {
    type: 'paragraph',
    text: 'Compared with unstaking native ATOM, the extra cost of the Veno route in this illustration is the 0.2% fee plus up to 3 more days without rewards, which is about 0.12% of your stake at 15%. Together that is roughly 0.32% of the amount, or about 3.2 ATOM on 1,000 ATOM. It is small, but it is not zero, and it comes in addition to network fees.'
  },
  {
    type: 'calculator-cta',
    prefix: 'To see what the waiting time means for your own stake and rate, try the',
    suffix: '.'
  },
  {
    type: 'heading',
    level: 2,
    icon: 'help-circle-violet',
    text: '5. The Claim NFT: Treat It Like Cash'
  },
  {
    type: 'bullet-list',
    items: [
      { label: 'It is the claim itself.', text: 'Veno states that whoever holds the NFT at the end of the waiting period can claim the ATOM. If you lose access to it or send it away, you lose the claim.' },
      { label: 'It can be traded.', text: 'The documentation says the NFT can be transferred or sold on selected third-party NFT platforms, during or after the wait. That is a possible way to get cash earlier, at a price the buyer sets.' },
      { label: 'Do not approve unknown requests.', text: 'Scammers target NFT holders with fake claim pages and unsolicited offers. Reach Veno only through links from its official documentation or channels, and bookmark them.' },
      { label: 'Keep a note of the unlock date.', text: 'Write down the date and the wallet address so you can claim on time.' }
    ]
  },
  {
    type: 'heading',
    level: 2,
    icon: 'trending-up',
    text: '6. The Selling Route and Its Catch'
  },
  {
    type: 'paragraph',
    text: 'If you cannot wait, you can try to sell LATOM instead of redeeming it. LATOM is a token like any other on its chain, so its market price can differ from what Veno would pay on redemption. Veno\'s own FAQ lists this as exchange rate risk: the market price may temporarily diverge from the value of the ATOM behind it.'
  },
  {
    type: 'paragraph',
    text: 'Depth matters too. A public data page for LATOM that we checked listed total supply of roughly 10,700 tokens and about 1,200 dollars of trading volume in 24 hours. Those figures change and we cannot confirm them for the moment you read this, but they illustrate the point: when volume is small, even a modest sale can move the price against you. Before you rely on this route, check how much liquidity the trading pool actually holds and test with a small amount first.'
  },
  {
    type: 'heading',
    level: 2,
    icon: 'help-circle',
    text: '7. What to Check About Veno Before You Trust It'
  },
  {
    type: 'bullet-list',
    items: [
      { label: 'Smart contract risk.', text: 'Veno\'s FAQ says its core staking contracts were audited independently. It does not give a date or findings on the page we read, so read the audit report yourself and note when it was done.' },
      { label: 'Validator risk.', text: 'ATOM staked through Veno is spread over a set of validators that Veno chooses. If one of them is slashed, the loss would flow into the value behind LATOM.' },
      { label: 'Bridge and chain risk.', text: 'The ATOM is bridged between Cronos and the Cosmos Hub, which adds another system that must work.' },
      { label: 'Unbonding risk.', text: 'You cannot speed up the 21-day Hub unbonding, and your funds are not earning during it.' },
      { label: 'Conflicting details.', text: 'Veno\'s documentation says up to 24 days and a 0.2% fee. Its FAQ says approximately 21 days and lists no fee schedule. Treat the review screen at the moment you unstake as the final word.' }
    ]
  },
  {
    type: 'internal-link',
    prefix: 'To understand how a validator problem can reach you, read',
    linkText: 'ATOM staking risks, slashing and the unbonding period',
    suffix: '.',
    articleSlug: 'atom-staking-risks-slashing-and-unbonding-period-explained'
  },
  {
    type: 'internal-link',
    prefix: 'For the wider question of where your money can go wrong, see',
    linkText: 'can you lose money staking ATOM',
    suffix: '.',
    articleSlug: 'can-you-lose-money-staking-atom'
  },
  {
    type: 'heading',
    level: 2,
    icon: 'clock',
    text: '8. Does the Rate Change Affect LATOM Holders'
  },
  {
    type: 'paragraph',
    text: 'Yes. LATOM earns through the same Cosmos Hub rewards as native staking, so changes to ATOM issuance feed into the exchange rate. Cosmos Hub Proposal 1063 lowered the number of new ATOM minted per block, so reward figures quoted before December 11, 2026 may be out of date, on a protocol page, an app or a third-party site. Check the current figure before you compare a liquid staking rate with anything else.'
  },
  {
    type: 'internal-link',
    prefix: 'For the numbers, read our guide to the',
    linkText: 'Proposal 1063 issuance cut',
    suffix: '.',
    articleSlug: 'cosmos-hub-proposal-1063-atom-issuance-cut-what-it-means-for-staking-rewards'
  },
  {
    type: 'heading',
    level: 2,
    icon: 'check-circle',
    text: '9. Is Staying With LATOM Right for You'
  },
  {
    type: 'table',
    headers: ['Your situation', 'What to consider'],
    rows: [
      ['Long-term holder who values automatic compounding', 'LATOM can suit you if you accept the protocol risks above'],
      ['Might need your ATOM within weeks', 'Plan for up to 24 days, or test the selling route first'],
      ['Wants the simplest, most direct setup', 'Native staking has fewer moving parts'],
      ['Holds a large amount', 'Spread across options and read the audit and validator set first']
    ],
    highlightColumn: 0
  },
  {
    type: 'paragraph',
    text: 'There is no universal answer. What matters is that you know the exit before you enter. If the wait and the fee would bother you on the day you need the money, factor that in now.'
  },
  {
    type: 'internal-link',
    prefix: 'Before choosing validators or products, work through',
    linkText: 'how to choose the right Cosmos validator',
    suffix: '.',
    articleSlug: 'how-to-choose-the-right-cosmos-validator-5-core-metrics'
  },
  {
    type: 'heading',
    level: 2,
    icon: 'help-circle-violet',
    text: '10. Common Mistakes When Exiting Liquid Staking'
  },
  {
    type: 'bullet-list',
    items: [
      { label: 'Selling the NFT by accident.', text: 'Approving a marketplace listing for the claim NFT can give away your claim.' },
      { label: 'Ignoring the review screen.', text: 'The fee, amount and unlock date appear before you confirm. Read them every time.' },
      { label: 'Expecting an instant exit.', text: 'The 21-day Hub unbonding applies whichever app you use.' },
      { label: 'Assuming one LATOM equals one ATOM.', text: 'The exchange rate changes over time, so the amounts differ.' },
      { label: 'Using a lookalike website.', text: 'Always start from the official documentation and never share your recovery phrase.' },
      { label: 'Selling a large amount at once in a thin market.', text: 'Test with a small amount and watch the price impact.' }
    ]
  },
  {
    type: 'internal-link',
    prefix: 'For the wider list of beginner pitfalls, see',
    linkText: 'common ATOM staking mistakes',
    suffix: '.',
    articleSlug: 'common-atom-staking-mistakes-and-how-to-avoid-them'
  },
  {
    type: 'internal-link',
    prefix: 'To weigh holding your own keys against relying on a platform, read',
    linkText: 'self-custody vs exchange staking',
    suffix: '.',
    articleSlug: 'self-custody-vs-exchange-staking-atom-which-is-safer'
  },
  {
    type: 'internal-link',
    prefix: 'If you want to stake ATOM directly, start with',
    linkText: 'setting up a Keplr wallet for ATOM staking',
    suffix: '.',
    articleSlug: 'how-to-set-up-keplr-wallet-for-atom-staking-2026'
  },
  {
    type: 'internal-link',
    prefix: 'And for a guided tour of the inputs, read',
    linkText: 'how to use the ATOM staking calculator',
    suffix: '.',
    articleSlug: 'how-to-use-the-atom-staking-calculator-complete-walkthrough'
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
        question: 'How long does it take to unstake LATOM?',
        answer: 'Veno\'s documentation says up to 24 days, made up of the 21-day Cosmos Hub unbonding period plus batch processing every 3 days. Its FAQ says approximately 21 days. Check the unlock date on the review screen.'
      },
      {
        question: 'What does it cost to unstake LATOM?',
        answer: 'The documentation states a 0.2% withdrawal fee on the unstaked ATOM, plus the network fees for your transactions. That is 2 ATOM on a 1,000 ATOM redemption.'
      },
      {
        question: 'What is the NFT I receive when I unstake?',
        answer: 'It represents your claimable ATOM as of a specific date. According to Veno, whoever holds it at the end of the waiting period can claim the ATOM, so keep it in your own wallet until you have claimed.'
      },
      {
        question: 'Can I get my ATOM faster than 24 days?',
        answer: 'You can try selling LATOM on a market or selling the claim NFT on a supported platform. Both depend on a buyer and a price you do not control, and trading volume for LATOM can be small.'
      },
      {
        question: 'Does LATOM earn rewards while I wait to unstake?',
        answer: 'Veno says unstaking burns your LATOM and settles it at the exchange rate. The ATOM then unbonds on the Cosmos Hub, where unbonding tokens earn no rewards, so plan for no rewards during the wait.'
      },
      {
        question: 'Is LATOM safe?',
        answer: 'Every product carries risk. LATOM adds smart contract, bridge, validator and market-price risks on top of normal ATOM staking, and Veno itself lists several of them in its FAQ. Read the audit report and decide how much you are comfortable with.'
      }
    ]
  },
  {
    type: 'key-takeaways',
    items: [
      'LATOM is Veno\'s liquid ATOM token on Cronos. It earns through an exchange rate that rises over time instead of paying rewards out.',
      'Unstaking through Veno burns LATOM, costs a 0.2% fee and takes up to 24 days per its documentation. Always confirm on the review screen.',
      'The claim NFT is the claim itself. Keep it in your own wallet and never approve unknown requests.',
      'Selling LATOM is faster but market-priced, and trading volume can be thin, so test with a small amount.',
      'You carry protocol, bridge, validator and market risks in addition to normal staking risks.',
      'Reward figures quoted before December 11, 2026 may predate the Proposal 1063 issuance cut.'
    ]
  },
  {
    type: 'callout',
    variant: 'disclaimer',
    text: 'This article is for educational purposes only and does not constitute financial or tax advice. Details about Veno Finance and LATOM come from the project\'s public documentation and public data pages as we read them in mid-December 2026, and they may change or be inaccurate. This site is not affiliated with Veno Finance and does not endorse any protocol. The fee and reward figures use simplified, hypothetical assumptions. Check the information shown in the app before you act, use only official links, and never share your recovery phrase with anyone.'
  }
];
