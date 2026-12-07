// New article: what-happens-when-a-cosmos-validator-is-jailed-what-atom-stakers-should-do
// Category: Risk & Safety
// Format matches the exact ContentBlock schema from src/types.ts.
//
// ARTICLE METADATA (for articles.ts):
// title: 'What Happens When Your Cosmos Validator Is Jailed? What ATOM Stakers Should Do'
// slug: 'what-happens-when-a-cosmos-validator-is-jailed-what-atom-stakers-should-do'
// date: 'December 7, 2026'
// author: 'ATOM Staking Calculator Team'
// readTime: '11 min read'
// category: 'Risk & Safety'
// seoTitle: 'Jailed Cosmos Validator: What ATOM Stakers Should Do'
// seoDescription: 'Your validator was jailed. See what jailing means for your ATOM, what it costs, and when to wait or redelegate.'
// ogImage: '' (uses site default)
// featured: false
//
// Bolt: verify export name pattern against an existing article's import in
// EducationPage.tsx before naming it. Append metadata to articles.ts array
// (do not re-read or re-print other articles). Create content file at
// src/content/what-happens-when-a-cosmos-validator-is-jailed-what-atom-stakers-should-do.ts
// Wire EducationPage.tsx via ArticleBody. Run npm run build:prerender.
//
// This article links to these existing slugs. Confirm every one exists in
// articles.ts before wiring, and tell me which are missing (if any) instead of
// guessing or removing links:
//   atom-staking-risks-slashing-and-unbonding-period-explained
//   how-to-choose-the-right-cosmos-validator-5-core-metrics
//   how-to-redelegate-atom-switch-validators-without-losing-rewards
//   how-to-unstake-atom-step-by-step-undelegating-guide
//   how-to-claim-atom-staking-rewards-when-and-whether-to-restake
//   cosmos-validator-commission-explained-how-it-affects-atom-rewards
//   best-atom-validators-cosmos-staking-2026
//   can-you-lose-money-staking-atom
//   common-atom-staking-mistakes-and-how-to-avoid-them
//
// WORD COUNT: Insert this content exactly as written. Do not pad, shorten, or
// paraphrase to hit any particular number. Report the honest actual count.

import { ContentBlock } from '../types';

export const whatHappensWhenACosmosValidatorIsJailed: ContentBlock[] = [
  {
    type: 'intro',
    text: 'Sooner or later, many ATOM stakers open their wallet and see a warning next to their validator: jailed. The word sounds alarming, and it is natural to wonder whether your ATOM is lost, frozen, or about to be taken. In most cases it is none of those. This guide explains what jailing actually is, the difference between a jailing for downtime and one for double signing, what it does and does not do to your stake and your rewards, what a jailing realistically costs you in ATOM, and how to decide whether to wait for your validator to return or move your stake somewhere else.'
  },
  {
    type: 'callout',
    variant: 'quick-take',
    label: 'Quick Take',
    text: 'A jailed validator is removed from the active set, so it stops signing blocks and your rewards through it should not be expected to keep growing. Your ATOM is not locked by the jailing itself. You can usually redelegate to another validator without waiting through the 21-day unbonding period.'
  },
  {
    type: 'heading',
    level: 2,
    icon: 'help-circle',
    text: '1. What "Jailed" Means on the Cosmos Hub'
  },
  {
    type: 'paragraph',
    text: 'The Cosmos Hub is secured by a set of validators that take turns proposing and signing blocks. To stay in that active set, a validator has to be online and behave correctly. When a validator breaks the rules, the network can respond in two ways at the same time. It can slash, which means permanently burning a small share of the stake behind that validator. And it can jail the validator, which means removing it from the active set so that it stops taking part in consensus.'
  },
  {
    type: 'paragraph',
    text: 'Jailing is best thought of as a timeout rather than a punishment on its own. A jailed validator does not sign blocks, does not count toward the network\'s voting power, and is no longer treated as one of the validators securing the chain. What happens next depends on why it was jailed.'
  },
  {
    type: 'internal-link',
    prefix: 'For the wider picture of how slashing and the unbonding period fit together, see our guide on',
    linkText: 'ATOM staking risks',
    suffix: '.',
    articleSlug: 'atom-staking-risks-slashing-and-unbonding-period-explained'
  },
  {
    type: 'heading',
    level: 2,
    icon: 'clock',
    text: '2. The Two Reasons a Validator Gets Jailed'
  },
  {
    type: 'paragraph',
    text: 'There are two main causes, and they are very different in seriousness. Telling them apart is the single most useful thing you can do when you see the warning, because it decides how worried you should be.'
  },
  {
    type: 'table',
    headers: ['What to compare', 'Downtime', 'Double signing'],
    rows: [
      ['What happened', 'The validator was offline or failed to sign blocks for too long', 'The validator signed two different blocks at the same height'],
      ['Typical cause', 'Server outage, software problem, bad upgrade, network trouble', 'Running the same signing key on two machines, or a serious fault or attack'],
      ['Slash on the Hub', 'Very small, documented as 0.01%', 'Much larger, documented as 5%'],
      ['Can the validator return?', 'Yes, by sending an unjail transaction once the jail period is over', 'No. The Hub documentation says the validator cannot unjail'],
      ['How common', 'Fairly common over time across the validator set', 'Rare']
    ],
    highlightColumn: 0
  },
  {
    type: 'paragraph',
    text: 'The figures in the table come from the Cosmos Hub validator documentation and can be changed by on-chain governance, so treat them as the rules at the time of writing and check the current values if the exact number matters to you. Jailing for downtime is a liveness penalty. Double signing is a safety fault, which is why the network treats it so much more severely.'
  },
  {
    type: 'heading',
    level: 3,
    text: 'How Much Downtime Does It Take?'
  },
  {
    type: 'paragraph',
    text: 'The Hub\'s documentation describes downtime jailing as a validator missing more than 95% of the last 10,000 blocks, a window that works out to roughly 19 hours at the Hub\'s block time. In plain terms, a validator is not jailed for a brief hiccup. It has to be mostly absent for most of a day. That is a useful detail when you read validator track records, because a validator that has been jailed even once has had a serious operational failure rather than a blip.'
  },
  {
    type: 'heading',
    level: 2,
    icon: 'zap',
    text: '3. What Jailing Does to Your Stake'
  },
  {
    type: 'paragraph',
    text: 'This is the part most stakers worry about, so it is worth being precise. Jailing itself does not move, lock, or destroy your ATOM. Your delegation stays recorded against that validator. What changes is the validator\'s status, and with it two things you care about: the small slash that may apply, and whether your rewards continue.'
  },
  {
    type: 'bullet-list',
    items: [
      { label: 'Your delegation stays in place.', text: 'You remain delegated to the jailed validator unless you choose to move. Nothing is automatically unstaked on your behalf.' },
      { label: 'Delegators share the slash.', text: 'The Hub documentation states that delegators are slashed in proportion to their delegated stake. For a downtime jailing that is a very small percentage, but it does apply to you as well as to the operator.' },
      { label: 'You are not locked in.', text: 'You can redelegate to another validator while your current one is jailed. Keplr\'s help pages list a jailed validator as one of the reasons to switch.' },
      { label: 'Rewards should not be expected to keep growing.', text: 'Staking rewards are paid out through validators that are in the active set. While yours is jailed, your pending balance should not be expected to keep building at the usual rate.' },
      { label: 'What you already earned is still yours.', text: 'Rewards that had accrued before the jailing remain in your pending balance and can be claimed as usual.' }
    ]
  },
  {
    type: 'callout',
    variant: 'quick-take-warning',
    label: 'Quick Take',
    text: 'Do not unstake in a hurry. Unstaking from a jailed validator starts the full 21-day unbonding period, during which your ATOM earns nothing. Redelegating usually keeps your stake earning without that wait, so it is normally the better first move if you decide not to stay.'
  },
  {
    type: 'internal-link',
    prefix: 'To see how unstaking differs from switching, read our guide on',
    linkText: 'how to unstake ATOM',
    suffix: '.',
    articleSlug: 'how-to-unstake-atom-step-by-step-undelegating-guide'
  },
  {
    type: 'heading',
    level: 2,
    icon: 'calculator',
    text: '4. What a Jailing Costs in ATOM'
  },
  {
    type: 'paragraph',
    text: 'There are two separate costs to keep apart. The first is the slash, a one-off percentage taken from your stake. The second is the reward you fail to earn for as long as your ATOM sits behind a validator that is not in the active set. For a downtime jailing, the second cost is usually the larger one, and it grows with every day you wait.'
  },
  {
    type: 'example-calculation',
    introText: 'Illustration of the one-off slash, using the documented Hub percentages of 0.01% for downtime and 5% for double signing. Your actual loss depends on the parameters in force at the time.',
    rows: [
      { rate: '100 ATOM staked: downtime slash / double-sign slash', net: '0.01 ATOM / 5 ATOM', color: 'emerald' },
      { rate: '1,000 ATOM staked: downtime slash / double-sign slash', net: '0.1 ATOM / 50 ATOM', color: 'cyan' },
      { rate: '10,000 ATOM staked: downtime slash / double-sign slash', net: '1 ATOM / 500 ATOM', color: 'amber' }
    ],
    footnote: 'A downtime slash is close to negligible at every size. A double-sign slash is a real loss, which is why a double-signing validator is not one to wait for.'
  },
  {
    type: 'paragraph',
    text: 'Now the cost that builds up over time. The next illustration assumes a stake that would normally earn 15% APR with a 5% validator commission, which nets 14.25% a year, and asks how much reward you give up for each day you stay behind a jailed validator.'
  },
  {
    type: 'table',
    headers: ['Time spent jailed', '100 ATOM', '1,000 ATOM', '10,000 ATOM'],
    rows: [
      ['1 day', '0.04 ATOM', '0.39 ATOM', '3.9 ATOM'],
      ['3 days', '0.12 ATOM', '1.17 ATOM', '11.7 ATOM'],
      ['7 days', '0.27 ATOM', '2.73 ATOM', '27.3 ATOM'],
      ['14 days', '0.55 ATOM', '5.47 ATOM', '54.7 ATOM'],
      ['30 days', '1.17 ATOM', '11.7 ATOM', '117 ATOM']
    ],
    highlightColumn: 0
  },
  {
    type: 'paragraph',
    text: 'These are illustrative figures based on a simple daily share of a 14.25% net annual rate. They are not a forecast, and real rewards change with the bonded ratio and inflation. The point is the shape of the cost. A single day of lost rewards is small, a month is not, and the amount scales directly with the size of your stake.'
  },
  {
    type: 'internal-link',
    prefix: 'For how commission shapes the net rate used above, see our guide on',
    linkText: 'validator commission',
    suffix: '.',
    articleSlug: 'cosmos-validator-commission-explained-how-it-affects-atom-rewards'
  },
  {
    type: 'calculator-cta',
    prefix: 'To see what a few lost days would mean for your own stake, try the',
    suffix: '.'
  },
  {
    type: 'heading',
    level: 2,
    icon: 'trending-up',
    text: '5. Wait or Move? A Practical Way to Decide'
  },
  {
    type: 'paragraph',
    text: 'There is no single correct answer, and a calm approach beats a fast one. The questions below, taken in order, cover most cases.'
  },
  {
    type: 'table',
    headers: ['Situation', 'A sensible response'],
    rows: [
      ['Jailed for double signing', 'Move your stake. The validator cannot return, and the slash is large'],
      ['Jailed for downtime, the operator has explained it and is back within a day or two', 'Waiting is reasonable, particularly if the validator has a long clean record'],
      ['Jailed for downtime and there is no communication', 'Lean toward moving. Silence is a warning sign in its own right'],
      ['Jailed more than once in a short period', 'Move. Repeated failures point to weak operations'],
      ['A very small stake, jailed for a short time', 'Either choice is fine. The cost of waiting is tiny, and so is the fee to move']
    ],
    highlightColumn: 0
  },
  {
    type: 'heading',
    level: 3,
    text: 'Is the Fee a Reason to Hesitate?'
  },
  {
    type: 'paragraph',
    text: 'Usually not. Redelegating is a single on-chain transaction with a small network fee. Using the same hypothetical fee of 0.005 ATOM per transaction, that fee is equal to about three hours of normal rewards on a 100 ATOM stake, and far less than that on a larger one. The fee should never be the thing that keeps you behind a validator that is clearly in trouble. The real costs of moving are different, and they are covered in the next section.'
  },
  {
    type: 'internal-link',
    prefix: 'For the full step-by-step process of switching, follow our guide on',
    linkText: 'how to redelegate ATOM',
    suffix: '.',
    articleSlug: 'how-to-redelegate-atom-switch-validators-without-losing-rewards'
  },
  {
    type: 'heading',
    level: 2,
    icon: 'check-circle',
    text: '6. What to Do If You Decide to Move'
  },
  {
    type: 'bullet-list',
    items: [
      { label: 'Confirm the reason first.', text: 'Open a block explorer such as Mintscan and look at your validator\'s status and history. A downtime jailing and a double-sign look very different there, and the validator\'s own channels often explain what happened.' },
      { label: 'Choose the replacement carefully.', text: 'Do not simply pick whoever is at the top of a list. Check uptime, commission, and how the operator communicates before you delegate.' },
      { label: 'Keep a little liquid ATOM.', text: 'Redelegating needs a network fee, so make sure you have some unstaked ATOM available to pay it.' },
      { label: 'Redelegate rather than unstake.', text: 'Switching keeps your stake earning. Unstaking starts the 21-day wait with no rewards.' },
      { label: 'Expect a cooldown.', text: 'On the Hub, after you redelegate, you generally cannot redelegate that stake again for 21 days, so make the first move a good one.' },
      { label: 'Claim and review afterwards.', text: 'Check that your rewards from the old validator were paid out and that the new delegation shows up as expected.' }
    ]
  },
  {
    type: 'internal-link',
    prefix: 'To choose a better validator than the one you are leaving, use the checks in our guide on',
    linkText: 'how to choose a Cosmos validator',
    suffix: '.',
    articleSlug: 'how-to-choose-the-right-cosmos-validator-5-core-metrics'
  },
  {
    type: 'heading',
    level: 2,
    icon: 'clock',
    text: '7. What Happens When the Validator Comes Back'
  },
  {
    type: 'paragraph',
    text: 'After a downtime jailing, the validator\'s operator has to send an unjail transaction once the jail period has passed. The Cosmos SDK documentation describes the rules for this: the validator must still exist with stake of its own behind it, must be jailed, must not have been permanently excluded for double signing, and the jail time must be over. The jail period has been published at around ten minutes in Hub parameters, though the wait that matters in practice is how long the operator takes to notice and act.'
  },
  {
    type: 'paragraph',
    text: 'Once it is unjailed, the validator can re-enter the active set if it still has enough stake to qualify. Delegators who stayed delegated to it are then back in the active set and start earning again. A validator that returns is not automatically a validator worth keeping, though. If you stayed, treat the incident as new information and look at whether the operator communicated well, fixed the cause, and has an otherwise clean record.'
  },
  {
    type: 'paragraph',
    text: 'A validator that falls out of the active set can also be a validator whose total stake has dropped below the cut-off, which is a different situation from jailing. Wallets and explorers usually label the two separately, so check which one applies to yours.'
  },
  {
    type: 'heading',
    level: 2,
    icon: 'chart-bar',
    text: '8. How to Lower the Chance It Happens to You'
  },
  {
    type: 'paragraph',
    text: 'You cannot prevent a validator from being jailed, but you can reduce how often it affects you and how much it costs when it does.'
  },
  {
    type: 'bullet-list',
    items: [
      { label: 'Read the validator\'s history.', text: 'Check for past jailings and look at long-term uptime, not just last week.' },
      { label: 'Spread your stake.', text: 'Splitting a larger stake across two or three validators means one jailing affects only a part of it.' },
      { label: 'Be wary of unusually low commission.', text: 'Operators who cut costs to the bone may also cut corners on infrastructure.' },
      { label: 'Follow your validator\'s announcements.', text: 'Most operators post about upgrades and outages. Knowing early lets you act before days of rewards are lost.' },
      { label: 'Check in periodically.', text: 'A quick look at your staking screen every few weeks catches a jailed validator before it becomes a long-running problem.' }
    ]
  },
  {
    type: 'internal-link',
    prefix: 'For validators that have been reviewed on uptime and commission, see our guide to the',
    linkText: 'best ATOM validators',
    suffix: '.',
    articleSlug: 'best-atom-validators-cosmos-staking-2026'
  },
  {
    type: 'heading',
    level: 2,
    icon: 'help-circle-violet',
    text: '9. Common Mistakes When a Validator Is Jailed'
  },
  {
    type: 'bullet-list',
    items: [
      { label: 'Panic unstaking.', text: 'It starts the 21-day wait and stops your rewards for no good reason. Redelegating is usually the better move.' },
      { label: 'Ignoring it for months.', text: 'A jailed validator that never returns leaves your stake earning nothing for as long as you leave it there.' },
      { label: 'Treating all jailings alike.', text: 'A brief downtime event and a double-signing fault are not the same thing.' },
      { label: 'Trusting messages from strangers.', text: 'People sometimes contact stakers after a jailing with links to "recover" or "claim" funds. Your wallet and your validator list are the only places you need, and nobody needs your recovery phrase.' },
      { label: 'Choosing the replacement in a rush.', text: 'Moving to a validator with an unclear record just swaps one risk for another.' }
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
    type: 'internal-link',
    prefix: 'To understand how realistic it is to lose money while staking, read',
    linkText: 'can you lose money staking ATOM',
    suffix: '.',
    articleSlug: 'can-you-lose-money-staking-atom'
  },
  {
    type: 'internal-link',
    prefix: 'And once you have moved, remember that your old rewards still need claiming, as explained in our guide to',
    linkText: 'claiming ATOM staking rewards',
    suffix: '.',
    articleSlug: 'how-to-claim-atom-staking-rewards-when-and-whether-to-restake'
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
        question: 'What does it mean when a Cosmos validator is jailed?',
        answer: 'It means the validator has been removed from the active set for breaking a network rule, most often by being offline too long. It stops signing blocks, and it may face a small slash. Your ATOM is not locked by the jailing itself.'
      },
      {
        question: 'Do I lose my ATOM if my validator is jailed?',
        answer: 'Not all of it. Delegators share a slash in proportion to their stake. For a downtime jailing the documented Hub figure is 0.01%, and for double signing it is 5%. Neither takes your whole stake.'
      },
      {
        question: 'Do I still earn staking rewards while my validator is jailed?',
        answer: 'You should not expect to. Rewards are paid through validators in the active set, so your pending balance should stop growing at the usual rate while the validator is out. Rewards you earned before the jailing remain claimable.'
      },
      {
        question: 'Should I unstake or redelegate if my validator is jailed?',
        answer: 'In most cases redelegating is the better choice. Unstaking triggers the 21-day unbonding period with no rewards, while redelegating moves your stake to another validator without that wait.'
      },
      {
        question: 'Can a jailed validator come back?',
        answer: 'After a downtime jailing, yes. The operator can send an unjail transaction once the jail period has passed. After double signing, the Hub documentation says the validator cannot unjail.'
      },
      {
        question: 'How long does a validator stay jailed?',
        answer: 'The fixed jail period has been published at around ten minutes in Hub parameters, but the real length depends on how quickly the operator notices and sends the unjail transaction. It can be minutes or days.'
      }
    ]
  },
  {
    type: 'key-takeaways',
    items: [
      'Jailing removes a validator from the active set. It does not lock or take your ATOM by itself.',
      'Downtime jailing is common and the documented slash is very small. Double signing is rare and far more serious.',
      'Delegators share any slash in proportion to their stake, so the effect on you is small in a downtime case.',
      'The bigger cost of waiting is lost rewards, which grow with every day and scale with the size of your stake.',
      'Redelegating usually avoids the 21-day wait that unstaking triggers, so it is normally the better move if you leave.',
      'Check why the validator was jailed, how the operator responded, and whether it has been jailed before.'
    ]
  },
  {
    type: 'callout',
    variant: 'disclaimer',
    text: 'This article is for educational purposes only and does not constitute financial advice. Slashing percentages, jail periods, and other network parameters are set by on-chain governance and can change, so check the current values before you rely on them. The reward and fee figures in the illustrations are hypothetical. Never share your recovery phrase with anyone.'
  }
];
