import React, { useEffect, useMemo, useRef, useState } from 'react';
import logoUrl from 'container:///mnt/data/src/assets/4bc53d0004b450d0-img-u7536537732205605356-1.png';
import { Shield, ShieldCheck, Zap, Coins, Lock, Flame, Users, Building2, ArrowRight, Check, Sparkles, X, ChevronDown, Bitcoin, QrCode, ExternalLink, Radio, Wallet, BadgeCheck, BookOpen, Languages, Rocket, Landmark, Store, Bot, Cpu, Globe2, Copy, Clock, HeartHandshake, KeyRound, Landmark as LandmarkIcon, Timer, Home, Search, LayoutGrid, Layers, Smartphone, Gift, Droplets, GraduationCap, Code2, TrendingUp, Trophy } from 'lucide-react';

const fmt = (n: number) => new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(n);
const fmt2 = (n: number) => new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(n);
const fmtSats = (btc: number) => new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(Math.round(btc * 100_000_000));
const fmtBtc = (btc: number) => String(Math.round(btc * 100000) / 100000);

type PopId = string | null;
type TierId = 'founder' | 'member' | 'sponsor';

type Tier = {
  id: TierId;
  name: string;
  btc: number;
  cadence: string;
  spots: string;
  perks: string[];
};

const TIERS: Tier[] = [
  { id: 'founder', name: 'FOUNDER ASSOCIATE', btc: 0.01, cadence: 'one-time', spots: '100 spots only', perks: ['Lifetime Member of ZER0 Club', 'NFT 01-100 Founder Member — first 100 NFTs from ZER0 NFT Factory', 'Mining Pro 10x', 'Priority access', 'Name in the manifesto', 'Vote with Vault Power', 'Private group'] },
  { id: 'member', name: 'MEMBER ASSOCIATE', btc: 0.00009, cadence: '/ month', spots: 'Ongoing access', perks: ['Exclusive NFT for Mining Access', 'Mining Pro 2x', 'Vault Power base', 'Unlimited Quantum Score', 'Be Your Own Post-Quantum Bank course', 'Early access to tokens'] },
  { id: 'sponsor', name: 'SPONSOR ASSOCIATE', btc: 0.0015, cadence: '/ month', spots: 'For companies', perks: ['Exclusive Sponsor NFT', 'Sponsor Area: Daily Check-in gamified + Open Mining Screen gamified', 'Logo in the X-Ray', 'Sponsored pool', '1 free token per quarter', 'Post-Quantum Company seal'] },
];

const POP: Record<string, { title: string; body: string[] }> = {
  quantum: { title: 'ML-DSA-65 active', body: ['ZER0 uses dual signatures: ECDSA for compatibility and ML-DSA-65 for quantum resistance.', 'ML-DSA-65 is a lattice-based post-quantum signature standard used by infrastructure preparing for quantum computers.'] },
  harvest: { title: 'Harvest Now, Decrypt Later', body: ['A strategy where an attacker collects encrypted data today, hoping to break it later with a quantum computer.', 'Addresses that already exposed the public key are more exposed to this scenario than addresses that have not revealed it yet.', "Shor's algorithm is the theoretical model that could let a capable enough quantum computer break elliptic-curve signatures."] },
  travada: { title: 'Liquidity locked forever', body: ['In the Factory, initial liquidity is locked when the pair is created.', 'The creator has no function to remove that liquidity.', 'The lock is part of the creation rule, not a later promise.'] },
  shield: { title: 'Shield on every token', body: ['Every token created in the Factory starts with the same concentrated-sell protection rule.', 'Below 1% impact, the fee is 0%.', 'From 1%, the fee follows drop x10, up to a 100% cap at a 10% drop.'] },
  taxa100: { title: '100% fee is not a block', body: ['The 100% fee does not send value to the team.', 'It goes to burn and the liquidity pool, benefiting remaining holders.', 'An honest user can wait and sell gradually. When impact falls, the fee returns to 0%.'] },
  premissa: { title: 'Participation premise', body: ['By creating or buying on ZER0, the participant accepts the public network architecture.', 'Exchanges use an arbitrary 24-hour lock decided by a company.', 'ZER0 uses a transparent on-chain rule, equal for everyone.'] },
  hybrid: { title: 'Hybrid ECDSA + ML-DSA-65', body: ['One signature keeps compatibility with Bitcoin-style tooling. The second signature, ML-DSA-65, is built for the post-quantum threat model.', 'A transaction needs the hybrid pair to be treated as fully protected by the ZER0 rules.'] },
  ratchet: { title: 'Shield ATH Ratchet', body: ['The reference price uses the higher of the 1-hour TWAP and the 24-hour ATH after a 0.1% per hour decay.', 'A sudden dump is measured against that reference, not against a price a seller can manipulate in one trade.'] },
  pocv: { title: 'Ghost Validators — PoCV', body: ['Proof of Computational Validation lets a phone validate small fragments of work.', 'Each validated fragment earns 0.001 ZER0 in the design. Mining is distributed instead of concentrated in warehouses of machines.'] },
  vaultpower: { title: 'Vault Power', body: ['Locking ZER0 increases voting and mining weight. The multiplier is 1 + square root of locked divided by 1,000, capped at 10x.', 'Unlock is instant in the design, so power is earned by commitment, not by being trapped.'] },
  noble: { title: 'Native DEX via Noble IBC', body: ['The design routes ZER0/USDT through Noble IBC so stablecoin liquidity does not depend on one exchange account.', 'The goal is a native pair with transparent on-chain settlement.'] },
  qbtc: { title: 'Quantum Migration Kit and qBTC', body: ['The kit helps a holder move exposure from an ECDSA-only address to a quantum-protected form.', 'qBTC is the migration representation in the design: BTC locked on one side, quantum-protected qBTC usable inside ZER0.'] },
  tokenomics: { title: 'Tokenomics in one line', body: ['1 billion ZER0 total. 700 million for Ghost Mining. 300 million for Treasury.', 'Gas is near zero by design. Fair launch. No team pre-mine in the stated model.'] },
  free: { title: 'Free Lifetime — Ghost Miner', body: ['No deposit required. You earn by validating, not by inviting.', 'No one earns from your deposit because there is no deposit.', 'Mining starts on your phone. Power grows when you validate, check in, and hold honestly.'] },
  'use-mine': { title: 'Ghost Mine', body: ['Validate small fragments of work with your phone.', 'Each validated fragment earns ZER0 in the design. Earnings are small at first and grow with honest, steady participation.'] },
  'use-vault': { title: 'Vault Power', body: ['Lock ZER0 to increase mining power. Unlock is instant in the design.', 'When you unlock, power drops instantly. Power rewards commitment without trapping the holder.'] },
  'use-token': { title: 'Create Token', body: ['Use the Factory to create your own token with a TOKEN/ZER0 pair.', 'Your ZER0 backing is locked in the pool at creation. The creator cannot remove that liquidity.'] },
  'use-services': { title: 'Sell Services', body: ['Accept ZER0 for work, products, or content.', 'No card network in the middle. Settlement follows the public ZER0 rules.'] },
  'use-lp': { title: 'Provide Liquidity', body: ['Add ZER0/USDT to the pool and earn a share of trading fees.', 'Liquidity mining can add extra Ghost rewards in the design. Liquidity can move with price risk — never add more than you can afford to leave in a pool.'] },
  'use-apps': { title: 'Build Apps', body: ['Build on the ZER0 chain and use the same Shield protection.', 'Apps inherit the public sell rule instead of asking users to trust a new promise.'] },
  'use-trade': { title: 'Trade Carefully', body: ['Swap small amounts. Below 1% impact, the Shield fee is 0%.', 'The Shield is protection against concentrated dumps, not a guarantee of profit. Prices can still fall.'] },
  'use-teach': { title: 'Teach & Earn', body: ['Create courses and get paid in ZER0.', 'Teaching spreads honest understanding of the rules — and that understanding is what makes the network stronger.'] },
  'ref-money': { title: 'No money from referrals', body: ['You NEVER earn from what your friend deposits or buys.', 'That is what makes pyramids. ZER0 referral pays no commission on deposits, purchases, or payments.'] },
  'ref-boost': { title: 'Mining Power Boost only', body: ['You earn ONLY a small Mining Power Boost when your friend actually mines and validates blocks.', 'Example: friend mines 10 blocks = you get +0.1x power for 7 days, capped at +1x total.'] },
  'ref-paidby': { title: 'Paid by protocol inflation', body: ['The boost is paid by protocol inflation for validation, not by your friend’s money.', 'Your friend keeps everything they earn. The boost rewards work that secures the network.'] },
  'ref-starter': { title: 'Friend also gets a boost', body: ['Your friend also gets a +0.1x starter boost.', 'Both sides gain from honest mining — not from one side paying the other.'] },
  'ref-depth': { title: 'Max depth: 1 level only', body: ['No levels, no downline, no commission chain.', 'You are rewarded only for people you directly invited who actually mine. Nothing flows upward through layers.'] },
  'ref-sybil': { title: 'Anti-manipulation: Sybil protection', body: ['1 phone = 1 miner. Biometric check, no bots.', 'Fake accounts get power reset. The rule protects honest miners from farms pretending to be many people.'] },
  'ref-goal': { title: 'Goal: more miners, more security', body: ['More miners = more security = stronger network for everyone.', 'Referral exists to grow validation, not to grow deposits.'] },
  'liq-mining': { title: 'Liquidity Mining', body: ['Add ZER0/USDT to the pool, earn ZER0 from fees plus extra Ghost rewards.', 'Rewards follow real liquidity and real time in the pool — not a promised yield.'] },
  'liq-burn': { title: 'Burn-to-LP', body: ['Every Shield tax at 100% sends value to burn and to the liquidity pool.', 'The pool is fed by protection itself, so it never relies on one donor to keep growing.'] },
  'liq-vault': { title: 'Vault-to-Pool', body: ['Part of Vault Power rewards auto-adds to the pool in the design.', 'Long-term holders strengthen the market they use, instead of only extracting from it.'] },
  'liq-creator': { title: 'Creator Lock', body: ['When you create a token, your ZER0 backing is locked in the pool.', 'It cannot be rugged. Every new token becomes new locked liquidity.'] },
  'liq-loyalty': { title: 'Loyalty Pool', body: ['Hold LP 30 / 90 / 180 days and get a power multiplier.', 'Loyalty rewards patience. The longer honest liquidity stays, the stronger the multiplier in the design.'] },
  'liq-micro': { title: 'Micro-LP for Free Miners', body: ['Free miners can convert small mined ZER0 into LP.', 'Start earning fees with cents. No large deposit is needed to participate.'] },
  'liq-milestone': { title: 'Pool Milestones', body: ['When the pool hits 1 BTC, 10 BTC, 100 BTC, all LPs get a bonus airdrop of ZER0 from the burn pool.', 'Milestones are shared wins: the pool grows, and everyone who supplied it shares the celebration.'] },
  'eco-blockchain': { title: 'ZER0 Blockchain — Almost Instant, Almost Zero Cost', body: ['Transactions reach ~2s finality, compared with Bitcoin at ~10 minutes per block.', 'Gas is ~0 by design, compared with high fees on Ethereum during congestion.', 'Built on Cosmos SDK with Go and Rust for hybrid signatures. ML-DSA-65 post-quantum signatures plus Ed25519. Cosmos IBC routes USDT via Noble. Tendermint consensus. Open-source modules, auditable by anyone.', 'If Bitcoin is digital gold, ZER0 is digital cash that actually works daily.'] },
  'eco-wallet': { title: 'ZER0 Wallet — Your Vault, Your Bank, Your Armored Wallet', body: ['Non-custodial. Your seed is you. No email or password leak can hand your money to someone else.', 'Ghost Mining inside the wallet. Vault Power lock and unlock instantly. Token Factory inside. NFT Gallery. DEX inside. Blockstream verification. Labels for every payment.', 'Your bank rents you money. Your wallet IS the bank.'] },
  'eco-ghost': { title: 'Ghost Mining — The Money Printer', body: ['Mine with your phone or any common PC or notebook. No ASIC. No expensive hardware.', 'Almost ZERO energy, compared with ASIC farms that burn energy. Security comes from validation, not brute force.', 'Every benefit in the ecosystem converts to Mining Power. Power increases with Vault lock, daily check-in, and referral-code boost.', 'Use your old notebook to mine ZER0 like early Bitcoin miners. No ASIC. No electricity bill killing you.'] },
  'eco-dex': { title: 'Native DEX ZER0/USDT — Shield', body: ['Drop below 1% = 0% tax. Drop of 1% = 10% tax. Continuous rule: Drop x10. At a 10% drop, tax is 100%.', '100% of sold ZER0 from the tax is burned. BTC from the tax buys ZER0 and adds liquidity.', 'CEX can freeze you. Here, architecture protects you.'] },
  'eco-factory': { title: 'Token Factory ZER0', body: ['Create a token with ZER0 backing locked at creation. Pair TOKEN/ZER0 is created automatically.', 'It cannot be rugged because the backing is locked. The creator earns fees from honest activity.', 'Example: a bakery creates PAO token with locked ZER0 backing — the bakery cannot remove the backing after people buy.'] },
  'eco-dex-tokens': { title: 'Native DEX TOKENS/ZER0', body: ['The same Shield applies to every token. No token can dump more than 10% without the 100% protection tax.', 'The same AutoBurn feeds burn and liquidity, so protection grows with use.'] },
  'eco-nft': { title: 'ZER0 NFT Factory — NFTs That Only Go Up', body: ['Rule as architecture: no NFT can be sold for less than the last paid price OR the original sale price. Always up.', 'Floor price = max(last sale, original mint). That prevents floor dumping and protects creators and collectors.', 'Marketplace / Vitrine NFTs: gallery with gold frames. Royalties go to the creator forever.'] },
  'sponsor-game': { title: 'Sponsor Area — Gamified Visibility', body: ['Daily Check-in: the screen shows sponsor names or logos as buttons. Tap until you find “Check-in Confirmed”.', 'Open Mining Screen: the same sponsor buttons appear. Clicking the logo that shows “Boost 0.1x” gives that boost. Prizes vary.', 'Sponsors get visibility every day, from real miners checking in and mining — not from an ad nobody sees.'] },
  'referral-rule': { title: 'Referral Code — Ghost Mining', body: ['Create an account WITH a referral code and get +0.1x boost. Create WITHOUT a code and mine at base, with no bonus.', 'The boost is paid by the protocol, not from your friend’s money. Capped and sustainable. No pyramid.', 'Like searching for promo codes on socials — you use a code, you get a bonus. Fair for everyone.'] },
  'mining-economics': { title: 'Mining Economics — Healthy and Capped', body: ['Emission follows a halving-like decay, so new supply slows over time.', 'A power boost increases your share of emission, not the infinite supply. Total supply is capped and burn reduces supply.', 'That keeps mining constant, healthy, and profitable for all — no benefit can break the bank.'] },
  explorer: { title: 'ZER0 Explorer — Live Chain', body: ['Same logic as Blockstream Explorer for Bitcoin, but with Shield + Ghost + Vault built-in.', 'Search blocks, transactions, addresses and tokens. The preview on the landing shows only the latest entries. The full view opens here, without leaving the page.', 'All chain data in this showcase is simulated for illustration.'] },
};

const OFFICIAL_TREASURY_ADDRESS = 'bc1q2papnsw0w2ufj6gct8djp4nm5wm0rwghxlq32d';
const DEFAULT_OWNER_PLACEHOLDER = OFFICIAL_TREASURY_ADDRESS;
const FEED_POOL = [
  'New token BREAD created — 200 ZER0 locked',
  'Burn 12.4 ZER0',
  'New Founder joined — 0.01 BTC confirmed',
  'Ghost Miner +0.002 ZER0',
  'LP + $412',
  'New Member joined — 0.00009 BTC confirmed',
  'Burn 8.9 ZER0',
  'New token ORANGE created — 340 ZER0 locked',
  'Ghost Miner +0.004 ZER0',
  'LP + $1,208',
  'New Sponsor joined — 0.0015 BTC confirmed',
  'Buyback + $86',
];

const EXPLORER_BLOCKS = [
  { height: 184210, hash: '0000a91f7c2e4b8d9a3f1c6e8b2d4a5c7e9f0a1b', txs: 142, time: '12s ago', reward: '12.48 ZER0' },
  { height: 184209, hash: '0000b83d9e1a4c6f2b5d7a8c3e9f1a2b4d6c8e0f', txs: 118, time: '1 min ago', reward: '12.48 ZER0' },
  { height: 184208, hash: '0000c72a8d3f5b9e1c4a6d8f0b2e3a5c7d9f1e2a', txs: 167, time: '2 min ago', reward: '12.48 ZER0' },
  { height: 184207, hash: '0000d91b6e2a4c8f3b5d7a9c1e3f5a7b9d1c2e4f', txs: 96, time: '3 min ago', reward: '12.48 ZER0' },
  { height: 184206, hash: '0000e84c7f1b3d5a9e2c4f6a8b0d1e3f5a7c9b2d', txs: 131, time: '4 min ago', reward: '12.48 ZER0' },
  { height: 184205, hash: '0000f93d8a2c4e6b1d3f5a7c9e0b2d4f6a8c1e3a', txs: 154, time: '5 min ago', reward: '12.48 ZER0' },
];
const EXPLORER_TXS = [
  { id: 'a91f7c2e4b8d9a3f1c6e8b2d4a5c7e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3', amount: '12.40 ZER0', type: 'Ghost Mining', shield: '0%' },
  { id: 'b83d9e1a4c6f2b5d7a8c3e9f1a2b4d6c8e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4', amount: '200.00 ZER0', type: 'Factory Lock', shield: '0%' },
  { id: 'c72a8d3f5b9e1c4a6d8f0b2e3a5c7d9f1e2a3b4c5d6e7f8a9b0c1d2e3f4a5b6', amount: '48.20 ZER0', type: 'DEX Swap', shield: '0%' },
  { id: 'd91b6e2a4c8f3b5d7a9c1e3f5a7b9d1c2e4f6a8b0c2d4e6f8a0b1c3d5e7f9a1', amount: '1,250.00 ZER0', type: 'Vault Lock', shield: '0%' },
  { id: 'e84c7f1b3d5a9e2c4f6a8b0d1e3f5a7c9b2d4f6a8b0c1d3e5f7a9b1c3d5e7', amount: '8.90 ZER0', type: 'Burn', shield: '100% fee' },
  { id: 'f93d8a2c4e6b1d3f5a7c9e0b2d4f6a8c1e3a5b7d9f1a3c5e7f9b1d3f5a7c9', amount: '0.01 BTC', type: 'Club Founder', shield: '—' },
];
const EXPLORER_TOKENS = [
  { name: 'BREAD', locked: 200, price: '$1.24', supply: '1,000,000' },
  { name: 'ORANGE', locked: 340, price: '$0.86', supply: '2,400,000' },
  { name: 'VALE', locked: 512, price: '$2.10', supply: '500,000' },
  { name: 'GHOST', locked: 128, price: '$0.42', supply: '5,000,000' },
  { name: 'AVOCA', locked: 764, price: '$3.18', supply: '750,000' },
];
const EXPLORER_RICH = [
  { rank: 1, address: 'bc1q2papnsw0w2ufj6gct8djp4nm5wm0rwghxlq32d', label: 'Club Treasury', balance: '412,480 ZER0' },
  { rank: 2, address: 'bc1q8k7f2m9x4p6q3r5t7v9b1d3f5h7j9k2m4n6p8', label: 'Ghost Vault', balance: '298,120 ZER0' },
  { rank: 3, address: 'bc1q3n5p7r9t2v4x6z8b0d2f4h6j8k0m2n4p6q8r0', label: 'Factory Pool', balance: '184,640 ZER0' },
  { rank: 4, address: 'bc1q9s2d4f6h8j0k2m4n6p8q0r2t4v6x8z0b2d4f6', label: 'DEX Pool', balance: '96,380 ZER0' },
  { rank: 5, address: 'bc1q5t7v9x1z3b5d7f9h1j3k5m7n9p1q3r5t7v9x1', label: 'Burn Address', balance: '17,659 ZER0' },
];

type WpLang = 'EN' | 'PT';
type WpSection = { id: string; enTitle: string; ptTitle: string; en: string[]; pt: string[]; bulletsEn?: string[]; bulletsPt?: string[]; formula?: string; formulaNoteEn?: string; formulaNotePt?: string; quoteEn?: string; quotePt?: string; tooltip?: string };

const WP_SECTIONS: WpSection[] = [
  {
    id: 'abstract', enTitle: 'Abstract', ptTitle: 'Resumo',
    en: ['Bitcoin fell on quantum fear because a single signature scheme became a single point of failure. Banks fail because custody, credit, and permission sit behind closed doors. Rugs kill trust because a creator can remove liquidity after other people believed in the token.', 'ZER0 is a peer-to-peer quantum-proof cash system. It keeps what Bitcoin got right — scarce, borderless, permissionless money — and replaces what broke: the signature, the liquidity trap, and the arbitrary rules set by intermediaries.'],
    pt: ['O Bitcoin caiu pelo medo quântico porque um único esquema de assinatura virou um único ponto de falha. Os bancos falham porque custódia, crédito e permissão ficam atrás de portas fechadas. Os rugs matam a confiança porque um criador pode remover a liquidez depois que outras pessoas acreditaram no token.', 'A ZER0 é um sistema de dinheiro quântico à prova, peer-to-peer. Ela mantém o que o Bitcoin acertou — dinheiro escasso, sem fronteiras e sem permissão — e substitui o que quebrou: a assinatura, a armadilha da liquidez e as regras arbitrárias impostas por intermediários.'],
    quoteEn: 'Do not trust the promise. Read the rule.',
    quotePt: 'Não confie na promessa. Leia a regra.',
  },
  {
    id: 'purpose', enTitle: '1. Purpose', ptTitle: '1. Propósito',
    en: ['Create money that cannot be dumped in one concentrated exit, rugged by its creator, or broken by a quantum computer. Money should be usable by a person, a shop, a company, a machine, and a government transparency program — without asking a bank for permission.', 'The purpose is not a faster casino. It is a cash system where the architecture protects the honest participant even when other participants act selfishly.'],
    pt: ['Criar um dinheiro que não possa ser despejado em uma única saída concentrada, sofrer rug do criador ou ser quebrado por um computador quântico. O dinheiro deve servir para uma pessoa, uma loja, uma empresa, uma máquina e um programa de transparência governamental — sem pedir permissão a um banco.', 'O propósito não é um cassino mais rápido. É um sistema de dinheiro em que a arquitetura protege o participante honesto mesmo quando outros participantes agem de forma egoísta.'],
    bulletsEn: ['Money that survives concentrated selling', 'Tokens that cannot be rugged by design', 'Signatures that prepare for quantum computing'],
    bulletsPt: ['Dinheiro que sobrevive a vendas concentradas', 'Tokens que não podem sofrer rug por design', 'Assinaturas preparadas para a computação quântica'],
  },
  {
    id: 'problem', enTitle: '2. Problem', ptTitle: '2. Problema',
    en: ['The current model stacks four failures on top of each other. Each one alone is serious. Together, they explain why people stop trusting new money.', 'Bitcoin still relies on ECDSA only. Exchanges can impose an arbitrary 24-hour lock decided by a company. Liquidity in many token launches can be removed by the creator. APY promises collapse when new deposits slow down, because the yield was never produced by a real rule.'],
    pt: ['O modelo atual empilha quatro falhas, uma sobre a outra. Cada uma, sozinha, já é grave. Juntas, explicam por que as pessoas deixam de confiar em dinheiro novo.', 'O Bitcoin ainda depende apenas do ECDSA. As exchanges podem impor um bloqueio arbitrário de 24 horas decidido por uma empresa. A liquidez em muitos lançamentos de tokens pode ser removida pelo criador. As promessas de APY desabam quando os novos depósitos diminuem, porque o rendimento nunca foi produzido por uma regra real.'],
    bulletsEn: ['ECDSA only — one signature, one future threat', 'Arbitrary exchange locks — rules set by a company', 'Removable liquidity — the classic rug door', 'APY promises — yield without a sustainable rule'],
    bulletsPt: ['Apenas ECDSA — uma assinatura, uma ameaça futura', 'Bloqueios arbitrários de exchanges — regras de uma empresa', 'Liquidez removível — a porta clássica do rug', 'Promessas de APY — rendimento sem regra sustentável'],
  },
  {
    id: 'solution', enTitle: '3. Solution: ZER0 Chain', ptTitle: '3. Solução: ZER0 Chain',
    en: ['ZER0 combines hybrid signatures, a protective sell rule, distributed validation, locked liquidity, and a native market into one chain. No single feature carries the system. The combination is the system.', 'A user can hold ZER0, earn through Ghost Mining, lock value for Vault Power, trade on the native DEX, create a token with locked liquidity, or migrate legacy exposure through the Quantum Migration Kit.'],
    pt: ['A ZER0 combina assinaturas híbridas, uma regra de venda protetiva, validação distribuída, liquidez travada e um mercado nativo em uma única chain. Nenhum recurso sozinho sustenta o sistema. A combinação é o sistema.', 'O usuário pode guardar ZER0, ganhar com Ghost Mining, travar valor para Vault Power, negociar no DEX nativo, criar um token com liquidez travada ou migrar exposição antiga pelo Quantum Migration Kit.'],
    bulletsEn: ['Hybrid ECDSA + ML-DSA-65 (FIPS 204, NIST Level 3)', 'Shield ATH Ratchet on every trade', 'Ghost Mining and Vault Power', 'Native DEX and Token Factory with locked liquidity'],
    bulletsPt: ['Híbrido ECDSA + ML-DSA-65 (FIPS 204, Nível 3 do NIST)', 'Shield ATH Ratchet em cada negociação', 'Ghost Mining e Vault Power', 'DEX nativo e Token Factory com liquidez travada'],
    tooltip: 'hybrid',
  },
  {
    id: 'technologies', enTitle: '4. Technologies deep dive', ptTitle: '4. Tecnologias em profundidade',
    en: ['Hybrid signatures: ECDSA keeps compatibility. ML-DSA-65 adds lattice-based post-quantum protection under FIPS 204, NIST Level 3. A ZER0 transaction is designed to be verified under the hybrid pair, not under ECDSA alone.', 'Shield ATH Ratchet: the reference price is the maximum of the 1-hour TWAP and the 24-hour ATH after a 0.1% per hour decay. A drop is measured against that reference. The fee is Drop × 10. Below 1% impact, the fee is 0%.', 'Ghost Validators (PoCV): a phone validates fragments. Each fragment earns 0.001 ZER0 in the design. Validation becomes something millions of ordinary devices can do, instead of a race for industrial hardware.', 'Vault Power: locking ZER0 increases weight. Unlock is instant in the design. Power rewards commitment without trapping the holder.', 'Native DEX: ZER0/USDT is designed to settle through Noble IBC, so stablecoin liquidity is native, not borrowed from a single exchange account.', 'Token Factory: backing is 100 + Supply / 10,000. The pair is auto-created. Initial liquidity is locked forever.', 'Quantum Migration Kit: qBTC and ML-DSA stamping bring legacy Bitcoin exposure and Web2 contracts into a quantum-protected form.'],
    pt: ['Assinaturas híbridas: o ECDSA mantém a compatibilidade. O ML-DSA-65 adiciona proteção pós-quântica baseada em reticulados, sob o FIPS 204, Nível 3 do NIST. Uma transação ZER0 foi pensada para ser verificada pelo par híbrido, não apenas pelo ECDSA.', 'Shield ATH Ratchet: o preço de referência é o máximo entre o TWAP de 1 hora e o ATH de 24 horas após um decaimento de 0,1% por hora. A queda é medida contra essa referência. A taxa é Queda × 10. Abaixo de 1% de impacto, a taxa é 0%.', 'Ghost Validators (PoCV): um celular valida fragmentos. Cada fragmento rende 0,001 ZER0 no design. A validação passa a ser algo que milhões de aparelhos comuns podem fazer, em vez de uma corrida por hardware industrial.', 'Vault Power: travar ZER0 aumenta o peso. O destrave é instantâneo no design. O poder recompensa o compromisso sem prender o detentor.', 'DEX nativo: o par ZER0/USDT foi pensado para liquidar via Noble IBC, para que a liquidez em stablecoin seja nativa, e não emprestada de uma única conta de exchange.', 'Token Factory: o lastro é 100 + Supply / 10.000. O par é criado automaticamente. A liquidez inicial fica travada para sempre.', 'Quantum Migration Kit: o qBTC e o carimbo ML-DSA levam a exposição antiga em Bitcoin e contratos Web2 para uma forma protegida contra o quântico.'],
    formula: 'Ref = max(TWAP 1h, ATH 24h × (1 − 0.1%/h))  •  Tax = Drop × 10  •  <1% = 0%',
    formulaNoteEn: 'Vault Power: Multiplier = 1 + √(locked / 1,000), capped at 10×. Factory: Backing = 100 + Supply / 10,000.',
    formulaNotePt: 'Vault Power: Multiplicador = 1 + √(travado / 1.000), limitado a 10×. Factory: Lastro = 100 + Supply / 10.000.',
    tooltip: 'ratchet',
  },
  {
    id: 'anti-rug', enTitle: '5. Anti-Rug by Architecture', ptTitle: '5. Anti-Rug por Arquitetura',
    en: ['Every token created in the Factory inherits the same Shield. Liquidity is locked forever at creation. There is no function for the creator to remove it.', 'If a concentrated seller pushes the price down, the 100% fee does not go to the team. It goes to burn and to the liquidity pool. The honest user can wait and sell gradually. When impact falls, the fee returns to 0%.', 'This is architecture, not an arbitrary exchange rule. An exchange can change a 24-hour lock. A creation rule cannot be renegotiated after other people have bought.'],
    pt: ['Todo token criado na Factory herda o mesmo Shield. A liquidez fica travada para sempre na criação. Não existe função para o criador removê-la.', 'Se um vendedor concentrado empurra o preço para baixo, a taxa de 100% não vai para a equipe. Ela vai para a queima e para o pool de liquidez. O usuário honesto pode esperar e vender aos poucos. Quando o impacto cai, a taxa volta para 0%.', 'Isso é arquitetura, não uma regra arbitrária de exchange. Uma exchange pode mudar um bloqueio de 24 horas. Uma regra de criação não pode ser renegociada depois que outras pessoas já compraram.'],
    quoteEn: 'Protection must be true before anyone trusts it — not after.',
    quotePt: 'A proteção precisa ser verdadeira antes que alguém confie nela — não depois.',
    tooltip: 'shield',
  },
  {
    id: 'tokenomics', enTitle: '6. Tokenomics', ptTitle: '6. Tokenomics',
    en: ['Total supply is 1 billion ZER0. Ghost Mining receives 700 million. Treasury receives 300 million. Gas is near zero by design. The launch is fair, with no team pre-mine in the stated model.', 'The economics are simple on purpose: the network pays the people who validate it, the treasury funds what the network still needs, and no hidden allocation quietly taxes the holder.'],
    pt: ['O supply total é de 1 bilhão de ZER0. O Ghost Mining recebe 700 milhões. A tesouraria recebe 300 milhões. O gas é quase zero por design. O lançamento é justo, sem pré-mineração da equipe no modelo declarado.', 'A economia é simples de propósito: a rede paga quem a valida, a tesouraria financia o que a rede ainda precisa, e nenhuma alocação oculta taxa o detentor em silêncio.'],
    formula: '1,000,000,000 ZER0  •  700M Ghost Mining  •  300M Treasury  •  Gas ≈ 0',
    formulaNoteEn: 'Fair launch. No team pre-mine in the stated model.',
    formulaNotePt: 'Lançamento justo. Sem pré-mineração da equipe no modelo declarado.',
    tooltip: 'tokenomics',
  },
  {
    id: 'replace', enTitle: '7. What we replace', ptTitle: '7. O que substituímos',
    en: ['ZER0 does not ask people to trust a new intermediary. It replaces the job that intermediaries used to do — custody, settlement, issuance, and proof — with rules anyone can read.', 'A person becomes their own bank. A company stamps a contract instead of trusting a PDF. A shop accepts payment without a card network. A token launches without a rug door.'],
    pt: ['A ZER0 não pede que as pessoas confiem em um novo intermediário. Ela substitui o trabalho que os intermediários faziam — custódia, liquidação, emissão e prova — por regras que qualquer pessoa pode ler.', 'Uma pessoa vira o próprio banco. Uma empresa carimba um contrato em vez de confiar em um PDF. Uma loja aceita pagamento sem rede de cartão. Um token nasce sem porta de rug.'],
    bulletsEn: ['Banks → Be your own bank', 'CEX arbitrary locks → transparent on-chain rules', 'APY ponzis → rules with no promised yield', 'Rug-prone memecoins → locked liquidity + Shield', 'Web2 signatures → ML-DSA-65 stamping'],
    bulletsPt: ['Bancos → Seja o próprio banco', 'Bloqueios arbitrários de CEX → regras transparentes on-chain', 'Ponzis de APY → regras sem rendimento prometido', 'Memecoins propensas a rug → liquidez travada + Shield', 'Assinaturas Web2 → carimbo ML-DSA-65'],
  },
  {
    id: 'future', enTitle: '8. Future integrations', ptTitle: '8. Integrações futuras',
    en: ['The roadmap extends the same rules into everyday money. A Quantum Vault protects BTC. Real-world assets become tokens with locked liquidity. Payroll, shops, machines, and connected devices settle in ZER0 without a card network in the middle.', 'The future is not a longer list of features. It is the same architecture, used in more places where trust is currently rented from a company.'],
    pt: ['O roadmap estende as mesmas regras para o dinheiro do dia a dia. Um Quantum Vault protege BTC. Ativos do mundo real viram tokens com liquidez travada. Folha de pagamento, lojas, máquinas e dispositivos conectados liquidam em ZER0 sem uma rede de cartão no meio.', 'O futuro não é uma lista maior de recursos. É a mesma arquitetura, usada em mais lugares onde a confiança hoje é alugada de uma empresa.'],
    bulletsEn: ['Quantum Vault for BTC', 'RWA tokens: farms, real estate, avocado oil', 'Payroll in ZER0', 'POS Vale Vivo for shops', 'AI agents paying each other in ZER0', 'IoT micropayments'],
    bulletsPt: ['Quantum Vault para BTC', 'Tokens RWA: fazendas, imóveis, óleo de abacate', 'Folha de pagamento em ZER0', 'POS Vale Vivo para lojas', 'Agentes de IA pagando entre si em ZER0', 'Micropagamentos IoT'],
    tooltip: 'qbtc',
  },
];

type RoadmapPhase = { id: string; phase: string; titleEn: string; titlePt: string; status: string; progress: number; icon: React.ReactNode; ships: string[]; why: string; replaces: string };
const ROADMAP: RoadmapPhase[] = [
  { id: 'phase-0', phase: 'PHASE 0', titleEn: 'Locked foundation', titlePt: 'Base travada', status: 'DONE', progress: 100, icon: <Lock size={18} />, ships: ['Shield v4', 'Native DEX', 'Ghost Mining', 'Vault Power', 'Factory logic', 'Raio X terminal', 'Quantum-Proof landing'], why: 'The protective rules exist before the network asks anyone to trust it.', replaces: 'Launch-first, fix-later token models.' },
  { id: 'phase-1', phase: 'PHASE 1', titleEn: 'Pre-launch', titlePt: 'Pré-lançamento', status: 'NOW', progress: 55, icon: <Sparkles size={18} />, ships: ['Showcase site', 'Quantum Score', 'Club capture in BTC', 'Whitepaper', 'Community building'], why: 'People can read the rules, test the simulators, and reserve a place before launch.', replaces: 'Closed launches and private allocation announcements.' },
  { id: 'phase-2', phase: 'PHASE 2', titleEn: 'Launch', titlePt: 'Lançamento', status: 'NEXT', progress: 10, icon: <Rocket size={18} />, ships: ['Testnet', 'Audit ML-DSA-65', 'Mainnet', 'Factory live', 'Club live with BTC via Blockstream', 'Ghost Mining live on phones'], why: 'Simulated rules become a live network with independent review before mainnet.', replaces: 'Unaudited launches and exchange-dependent payments.' },
  { id: 'phase-3', phase: 'PHASE 3', titleEn: 'Post-launch innovations', titlePt: 'Inovações pós-lançamento', status: 'PLANNED', progress: 0, icon: <Bot size={18} />, ships: ['Quantum Migration Kit for companies', 'qBTC bridge', 'RWA Factory: farms, real estate, avocado oil', 'ZER0 POS for shops', 'ZER0 Payroll', 'AI Agent Economy', 'IoT micropayments', 'Cross-chain quantum shield', 'ZER0 Card (BTC spend)', 'Government / NGO transparency tool'], why: 'The same architecture moves from trading into work, commerce, and public accountability.', replaces: 'Card fees, payroll intermediaries, opaque grants, and paper proofs.' },
  { id: 'phase-4', phase: 'PHASE 4', titleEn: 'Global replacement', titlePt: 'Substituição global', status: 'VISION', progress: 0, icon: <Globe2 size={18} />, ships: ['Replace banks for everyday custody', 'Replace remittance fees', 'Replace loyalty points', 'Replace ticketing with Vale Vivo', 'Replace crowdfunding with Clube', 'Replace checkout with ZER0'], why: 'When the rule is public and the money is borderless, the old toll booths become optional.', replaces: 'Banks, remittance, loyalty points, ticketing, crowdfunding, and e-commerce checkout.' },
];

async function api(action: string, args: Record<string, unknown>) {
  const res = await fetch("actions", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ action, args }) });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json?.error) throw new Error(json?.error || `Request failed (${res.status})`);
  return json?.data;
}

function Q({ id, onOpen }: { id: string; onOpen: (id: string) => void }) {
  return <button type="button" className="qbtn" aria-label={`Explanation: ${POP[id]?.title ?? id}`} onClick={() => onOpen(id)}>?</button>;
}
function LogoMark({ size = 48 }: { size?: number }) {
  return (
    <span
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        padding: Math.max(2, Math.round(size * 0.04)),
        background: 'linear-gradient(135deg, #FFE27A 0%, #F7931A 45%, #B87300 75%, #FFD977 100%)',
        display: 'inline-flex',
        flexShrink: 0,
      }}
    >
      <img
        src={logoUrl}
        alt=""
        style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover', display: 'block' }}
      />
    </span>
  );
}

function makePaymentId() {
  const n = 1000 + Math.floor(Math.random() * 9000);
  return { id: `ZER0-${n}`, suffix: n };
}
function drawQr(canvas: HTMLCanvasElement | null, text: string) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const size = 25;
  const px = 8;
  canvas.width = size * px;
  canvas.height = size * px;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  let seed = 2166136261;
  for (let i = 0; i < text.length; i++) { seed ^= text.charCodeAt(i); seed = Math.imul(seed, 16777619); }
  const rand = () => { seed = Math.imul(seed ^ (seed >>> 15), 2246822519); seed ^= seed >>> 13; return ((seed >>> 0) % 100) / 100; };
  ctx.fillStyle = '#000000';
  const inFinder = (x: number, y: number) => (x < 7 && y < 7) || (x >= size - 7 && y < 7) || (x < 7 && y >= size - 7);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    if (inFinder(x, y)) continue;
    if (rand() > 0.52) ctx.fillRect(x * px, y * px, px, px);
  }
  const finder = (ox: number, oy: number) => {
    ctx.fillStyle = '#000';
    ctx.fillRect(ox * px, oy * px, 7 * px, 7 * px);
    ctx.fillStyle = '#fff';
    ctx.fillRect((ox + 1) * px, (oy + 1) * px, 5 * px, 5 * px);
    ctx.fillStyle = '#000';
    ctx.fillRect((ox + 2) * px, (oy + 2) * px, 3 * px, 3 * px);
  };
  finder(0, 0); finder(size - 7, 0); finder(0, size - 7);
}

export default function App() {
  const [pop, setPop] = useState<PopId>(null);
  const [addr, setAddr] = useState('');
  const [score, setScore] = useState<number | null>(null);
  const [animated, setAnimated] = useState(false);
  const [tokenName, setTokenName] = useState('BREAD');
  const [supply, setSupply] = useState(1000000);
  const [created, setCreated] = useState(false);
  const [impact, setImpact] = useState(10);
  const [showFaq, setShowFaq] = useState(false);
  const [wpLang, setWpLang] = useState<WpLang>('EN');
  const [explorerOpen, setExplorerOpen] = useState(false);
  const [explorerTab, setExplorerTab] = useState<'blocks' | 'transactions' | 'tokens' | 'addresses' | 'rich'>('blocks');
  const [explorerQuery, setExplorerQuery] = useState('');
  const [explorerPreviewQuery, setExplorerPreviewQuery] = useState('');
  const [explorerAddress, setExplorerAddress] = useState('');

  const [live, setLive] = useState({ price: 9.82, burned: 17659, holders: 5247, vol: 841000, pool: 2430000, buyback: 12400, tokens: 1284, mined: 12480, wallet: 1247.382 });
  const [feed, setFeed] = useState<string[]>(FEED_POOL.slice(0, 5));
  const feedIndex = useRef(5);

  // --- Real BTC capture ---
  const [isAdmin] = useState(() => {
    try { return new URLSearchParams(window.location.search).get('admin') === '1'; } catch { return false; }
  });
  const [ownerAddress, setOwnerAddress] = useState(OFFICIAL_TREASURY_ADDRESS);
  const [ownerInput, setOwnerInput] = useState(OFFICIAL_TREASURY_ADDRESS);
  const [ownerRecordId, setOwnerRecordId] = useState<string | null>(null);
  const [ownerStatus, setOwnerStatus] = useState<string | null>(null);
  const [ownerBusy, setOwnerBusy] = useState(false);
  const [configError, setConfigError] = useState<string | null>(null);

  const [payTier, setPayTier] = useState<Tier | null>(null);
  const [joinName, setJoinName] = useState('');
  const [joinEmail, setJoinEmail] = useState('');
  const [paymentId, setPaymentId] = useState('');
  const [paymentSuffix, setPaymentSuffix] = useState(0);
  const [expiresAt, setExpiresAt] = useState(0);
  const [nowTick, setNowTick] = useState(Date.now());
  const [txid, setTxid] = useState('');
  const [txidOk, setTxidOk] = useState(false);
  const [confirmedOnExplorer, setConfirmedOnExplorer] = useState(false);
  const [payStatus, setPayStatus] = useState<string | null>(null);
  const [payBusy, setPayBusy] = useState(false);
  const [copyMsg, setCopyMsg] = useState<string | null>(null);
  const qrRef = useRef<HTMLCanvasElement | null>(null);
  const addrInputRef = useRef<HTMLInputElement | null>(null);
  const amtInputRef = useRef<HTMLInputElement | null>(null);

  const [associates, setAssociates] = useState<any[]>([]);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [freeMiners, setFreeMiners] = useState<any[]>([]);
  const [freeOpen, setFreeOpen] = useState(false);
  const [freeName, setFreeName] = useState('');
  const [freeEmail, setFreeEmail] = useState('');
  const [freeReferral, setFreeReferral] = useState('');
  const [freeStatus, setFreeStatus] = useState<string | null>(null);
  const [freeBusy, setFreeBusy] = useState(false);
  const [referralName, setReferralName] = useState('');
  const [referralCode, setReferralCode] = useState('');
  const [activeFriends, setActiveFriends] = useState(3);
  const [footerExplorerOpen, setFooterExplorerOpen] = useState(false);
  const [quantumOpen, setQuantumOpen] = useState(false);
  const [migrationOpen, setMigrationOpen] = useState(false);
  const [footerFeedOpen, setFooterFeedOpen] = useState(false);
  const [footerExplorerQuery, setFooterExplorerQuery] = useState('');
  const [lpAmount, setLpAmount] = useState(500);
  const [lpDays, setLpDays] = useState(90);
  const referralCodeRef = useRef<HTMLInputElement | null>(null);

  const founderCount = useMemo(() => associates.filter((r: any) => (r?.value?.tier === 'founder' || r?.value?.tier_name?.includes('FOUNDER'))).length, [associates]);
  const founderSoldOut = founderCount >= 100;
  const exactAmount = useMemo(() => {
    if (!payTier || !paymentSuffix) return payTier ? payTier.btc : 0;
    return payTier.btc + paymentSuffix / 100_000_000;
  }, [payTier, paymentSuffix]);
  const bip21 = useMemo(() => {
    if (!payTier || !ownerAddress) return '';
    return `bitcoin:${ownerAddress}?amount=${exactAmount.toFixed(8)}&label=${paymentId}&message=${encodeURIComponent('ZER0 BLOCKCHAIN ' + payTier.name)}`;
  }, [ownerAddress, exactAmount, paymentId, payTier]);
  const remainingMs = Math.max(0, expiresAt - nowTick);
  const remainingLabel = `${String(Math.floor(remainingMs / 60000)).padStart(2, '0')}:${String(Math.floor((remainingMs % 60000) / 1000)).padStart(2, '0')}`;
  const expired = !!paymentId && remainingMs <= 0;

  useEffect(() => { const t = window.setTimeout(() => setAnimated(true), 120); return () => window.clearTimeout(t); }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setPop(null); setPayTier(null); setExplorerOpen(false); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  useEffect(() => {
    if (!paymentId) return;
    const t = window.setInterval(() => setNowTick(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, [paymentId]);
  useEffect(() => { drawQr(qrRef.current, bip21 || paymentId || 'ZER0'); }, [bip21, paymentId]);

  const reloadAssociates = async () => {
    const data: any = await api("records.list", { collection: "zer0_associates" });
    setAssociates(data?.records ?? []);
  };

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [a, c, f] = await Promise.all([
          api("records.list", { collection: "zer0_associates" }).catch(() => null),
          api("records.list", { collection: "zer0_owner_config" }).catch(() => null),
          api("records.list", { collection: "zer0_free_miners" }).catch(() => null),
        ]);
        if (cancelled) return;
        if (a) setAssociates(a?.records ?? []);
        if (f) setFreeMiners(f?.records ?? []);
        const cfg = (c?.records ?? [])[0];
        if (cfg) {
          setOwnerRecordId(cfg.id);
        }
        // The official treasury address is locked. A stored address never overrides it.
        setOwnerAddress(OFFICIAL_TREASURY_ADDRESS);
        setOwnerInput(OFFICIAL_TREASURY_ADDRESS);
      } catch {
        if (!cancelled) setLoadError("Early associate reservations could not be loaded. The showcase still works.");
      }
    })();
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    const t = window.setInterval(() => {
      setLive(v => ({
        price: Math.max(9.40, Math.min(10.05, v.price + (Math.random() - 0.48) * 0.06)),
        burned: v.burned + Math.floor(Math.random() * 4),
        holders: v.holders + (Math.random() > 0.72 ? 1 : 0),
        vol: v.vol + Math.floor(Math.random() * 900),
        pool: v.pool + Math.floor(Math.random() * 400),
        buyback: v.buyback + Math.floor(Math.random() * 25),
        tokens: v.tokens + (Math.random() > 0.86 ? 1 : 0),
        mined: v.mined + Math.floor(Math.random() * 6),
        wallet: v.wallet + 0.002,
      }));
    }, 1500);
    return () => window.clearInterval(t);
  }, []);

  useEffect(() => {
    const t = window.setInterval(() => {
      const next = FEED_POOL[feedIndex.current % FEED_POOL.length];
      feedIndex.current += 1;
      setFeed(prev => [next, ...prev].slice(0, 6));
    }, 3400);
    return () => window.clearInterval(t);
  }, []);

  const calcScore = () => {
    const a = addr.trim();
    if (!a) return setScore(0);
    if (a.startsWith('1') || a.startsWith('3')) return setScore(42);
    if (a.startsWith('bc1q')) return setScore(68);
    if (a.startsWith('bc1p')) return setScore(74);
    if (a.startsWith('bc1')) return setScore(68);
    return setScore(55);
  };
  const scoreLabel = score === null ? '—' : score === 0 ? 'No address' : score < 50 ? 'High Risk' : score < 75 ? 'Medium' : 'More protected';
  const scoreColor = score === null || score === 0 ? '#a8a8a5' : score < 50 ? '#ff5c5c' : score < 75 ? '#F7931A' : '#D6FF57';

  const lastro = useMemo(() => 100 + supply / 10000, [supply]);
  const liqTokens = useMemo(() => supply * 0.10, [supply]);
  const tax = impact < 1 ? 0 : Math.min(100, impact * 10);
  const receives = 100 - tax;
  const cleanName = (tokenName.trim() || 'BREAD').toUpperCase();

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  const copyFromInput = (ref: React.RefObject<HTMLInputElement>, label: string) => {
    const el = ref.current;
    if (!el) return;
    el.focus();
    el.select();
    try {
      const ok = document.execCommand('copy');
      setCopyMsg(ok ? `${label} copied — paste it into your wallet.` : 'Select the text and copy it manually.');
    } catch { setCopyMsg('Select the text and copy it manually.'); }
  };

  const openPay = (tier: Tier) => {
    if (tier.id === 'founder' && founderSoldOut) return;
    setPayTier(tier); setJoinName(''); setJoinEmail(''); setPaymentId(''); setPaymentSuffix(0);
    setExpiresAt(0); setTxid(''); setTxidOk(false); setConfirmedOnExplorer(false);
    setPayStatus(null); setCopyMsg(null); setPayBusy(false);
  };

  const startPayment = () => {
    if (!payTier) return;
    if (!ownerAddress) { setPayStatus('The owner has not published a BTC receiving address yet. Try again later.'); return; }
    if (joinName.trim().length < 2) { setPayStatus('Enter your name.'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(joinEmail.trim())) { setPayStatus('Enter a valid email.'); return; }
    const p = makePaymentId();
    setPaymentId(p.id); setPaymentSuffix(p.suffix);
    setExpiresAt(Date.now() + 30 * 60 * 1000);
    setNowTick(Date.now());
    setTxid(''); setTxidOk(false); setConfirmedOnExplorer(false);
    setPayStatus('Payment created. Send the exact unique amount — the last digits identify your payment.');
  };

  const regeneratePayment = () => {
    const p = makePaymentId();
    setPaymentId(p.id); setPaymentSuffix(p.suffix);
    setExpiresAt(Date.now() + 30 * 60 * 1000);
    setTxid(''); setTxidOk(false); setConfirmedOnExplorer(false);
    setPayStatus('New Payment ID generated. Use the new exact amount.');
  };

  const handleTxid = (v: string) => {
    setTxid(v.trim());
    const ok = /^[0-9a-fA-F]{64}$/.test(v.trim());
    setTxidOk(ok);
    if (ok) setPayStatus('TXID format looks valid. Open Blockstream Explorer, check the amount, address and confirmations, then tick the confirmation below.');
    else if (v.trim()) setPayStatus('TXID must be 64 hexadecimal characters.');
    else setPayStatus(null);
  };

  const checkPayment = () => {
    if (!txidOk) { setPayStatus(`Paste your TXID to verify manually against the official address ${OFFICIAL_TREASURY_ADDRESS}. Check it on Blockstream Explorer for this address. If Blockstream is offline, the TXID is still your proof — paste it here.`); return; }
    setPayStatus(`TXID recorded. Manual TXID check validates against the official address ${OFFICIAL_TREASURY_ADDRESS} only. Verify amount, address and confirmations on Blockstream Explorer for this address, then tick the confirmation box.`);
  };

  const saveAssociate = async () => {
    if (!payTier || !paymentId) return;
    if (!txidOk) { setPayStatus('Paste your TXID first.'); return; }
    if (!confirmedOnExplorer) { setPayStatus('Tick “I confirmed 3 confirmations on Blockstream Explorer” first.'); return; }
    if (expired) { setPayStatus('This payment expired. Generate a new Payment ID and send again.'); return; }
    setPayBusy(true); setPayStatus(null);
    try {
      await api("records.create", { collection: "zer0_associates", value: { name: joinName.trim(), email: joinEmail.trim(), tier: payTier.id, tier_name: payTier.name, wallet_address: ownerAddress, payment_id: paymentId, payment_btc: Number(exactAmount.toFixed(8)), txid: txid.trim().toLowerCase(), payment_status: "manual_verified_3_conf", created_label: "real_btc_capture" }, idempotency_key: `zer0-${paymentId}` });
      await reloadAssociates();
      setPayStatus(`Access Unlocked — Welcome to the Cause. Spot saved for ${payTier.name} (${paymentId}). Founder counter updated.`);
    } catch (e) {
      setPayStatus(e instanceof Error ? e.message : 'Could not save the reservation. Try again.');
    } finally { setPayBusy(false); }
  };

  const saveOwnerAddress = async () => {
    const v = ownerInput.trim();
    if (v !== OFFICIAL_TREASURY_ADDRESS) { setOwnerStatus('This treasury address is locked. Only the official address shown here can receive Club payments.'); setOwnerInput(OFFICIAL_TREASURY_ADDRESS); return; }
    setOwnerBusy(true); setOwnerStatus(null); setConfigError(null);
    try {
      if (ownerRecordId) {
        await api("records.replace", { collection: "zer0_owner_config", id: ownerRecordId, value: { btc_address: v, updated_label: "owner_config" } });
      } else {
        const created: any = await api("records.create", { collection: "zer0_owner_config", value: { btc_address: v, updated_label: "owner_config" }, idempotency_key: `zer0-owner-config-${v}` });
        if (created?.id) setOwnerRecordId(created.id);
      }
      setOwnerAddress(v);
      setOwnerStatus('BTC receiving address saved. All payments go to that address.');
    } catch (e) {
      setConfigError(e instanceof Error ? e.message : 'Could not save the address.');
      setOwnerStatus(e instanceof Error ? e.message : 'Could not save the address.');
    } finally { setOwnerBusy(false); }
  };

  const referralBoost = Math.min(1, activeFriends * 0.1);
  const referralPower = 1 + referralBoost;
  const loyaltyMultiplier = lpDays >= 180 ? 1.5 : lpDays >= 90 ? 1.25 : lpDays >= 30 ? 1.1 : 1.0;
  const lpSimulatedMonthly = lpAmount * 0.012 * loyaltyMultiplier;

  const generateReferralCode = () => {
    const base = (referralName.trim() || 'ZER0').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8) || 'ZER0';
    const n = 1000 + Math.floor(Math.random() * 9000);
    setReferralCode(`ZER0-${base}-${n}`);
  };

  const saveFreeMiner = async () => {
    if (freeName.trim().length < 2) { setFreeStatus('Enter your name.'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(freeEmail.trim())) { setFreeStatus('Enter a valid email.'); return; }
    setFreeBusy(true); setFreeStatus(null);
    try {
      const key = `zer0-free-${freeEmail.trim().toLowerCase()}`;
      await api("records.create", { collection: "zer0_free_miners", value: { name: freeName.trim(), email: freeEmail.trim(), referral_code_used: freeReferral.trim() || null, tier: "free", tier_name: "FREE LIFETIME - GHOST MINER", vault_power: "1x", status: "active", created_label: "free_ghost_miner" }, idempotency_key: key });
      const data: any = await api("records.list", { collection: "zer0_free_miners" });
      setFreeMiners(data?.records ?? []);
      setFreeStatus(`Mining started — welcome, ${freeName.trim()}. Your base Vault Power is 1x. Validate with your phone to earn ZER0 little by little.`);
    } catch (e) {
      setFreeStatus(e instanceof Error ? e.message : 'Could not start free mining. Try again.');
    } finally { setFreeBusy(false); }
  };

  return (
    <div data-safe-area-inset-root style={{ boxSizing: 'border-box', paddingTop: 'var(--safe-area-inset-top)', minHeight: '100vh', background: 'var(--bg)' }} className="overflow-x-clip">
      <div className="border-b border-[#F7931A]/50 bg-[#F7931A] px-3 py-2 text-center text-[11px] font-bold text-black sm:text-[12px]">
        REAL BTC CAPTURE LIVE — ZER0 BLOCKCHAIN. Payments are real Bitcoin. Blockchain parts below remain expository + simulator.
      </div>

      {isAdmin && (
        <section aria-label="Owner configuration" className="border-b border-[#D6FF57]/50 bg-[#141400] px-3 py-3 sm:px-5">
          <div className="mx-auto max-w-[1180px]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-[13px] font-bold text-[#D6FF57]">Owner Config — only visible with ?admin=1</h2>
              <span className="mono text-[10px] text-[#a8a8a5]">No intermediary • No fees to us • Self-custody</span>
            </div>
            <label htmlFor="owner-btc" className="mt-2 block text-[11px] font-bold">BTC Receiving Address — LOCKED • Official Club Treasury</label>
            <div className="mt-1 flex flex-col gap-2 sm:flex-row">
              <input id="owner-btc" type="text" value={ownerInput} onChange={e => setOwnerInput(e.target.value)} placeholder={DEFAULT_OWNER_PLACEHOLDER} readOnly className="min-w-0 flex-1 rounded-lg border border-[#555] bg-[#0c0c0c] px-3 py-2.5 mono text-[12px] [overflow-wrap:anywhere]" />
              <button onClick={saveOwnerAddress} disabled={ownerBusy} className="rounded-lg bg-[#D6FF57] px-4 py-2.5 font-bold text-black disabled:opacity-50">{ownerBusy ? 'Saving…' : 'Save receiving address'}</button>
            </div>
            <p className="mt-1 text-[11px] text-[#c9c9c6]">Official Club Treasury: <span className="mono font-bold text-white [overflow-wrap:anywhere]">{OFFICIAL_TREASURY_ADDRESS}</span> — <a href={`https://blockstream.info/address/${OFFICIAL_TREASURY_ADDRESS}`} target="_blank" rel="noopener" className="font-bold text-[#F7931A] underline">Verify on Blockstream Explorer</a></p>
            <p className="mt-1 text-[11px] font-bold text-[#ff5c5c]">This is the ONLY official address. Always verify it matches Sparrow Receive tab before sending. Never send to any other address claiming to be ZER0 Club.</p>
            <p className="mt-1 text-[11px] text-[#c9c9c6]">All payments go to this locked address. Current: <span className="mono [overflow-wrap:anywhere]">{ownerAddress}</span></p>
            {ownerStatus && <p className="mt-1 text-[11px] text-[#D6FF57]">{ownerStatus}</p>}
            {configError && <p className="mt-1 text-[11px] text-[#ff5c5c]">{configError}</p>}
          </div>
        </section>
      )}

      <header data-safe-area-sticky-top style={{ top: 'var(--safe-area-inset-top)' }} className="sticky z-40 border-b border-[#262626] bg-[#080808]/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1180px] flex-wrap items-center gap-x-3 gap-y-2 px-3 py-2 sm:px-5">
          <a href="#top" className="flex items-center gap-2 min-w-0" aria-label="ZER0 BLOCKCHAIN home"><LogoMark size={48} /><span className="min-w-0 leading-none"><span className="pixel zer0-wordmark block text-[11px] leading-tight">ZERØ BLOCKCHAIN</span><span className="mono block text-[9px] text-[#D6FF57]">@zer0blockchain</span></span></a>
          <span className="chip mono hidden items-center gap-1 text-[10px] text-[#D6FF57] md:flex"><Shield size={11} /> ZER0 BLOCKCHAIN - QUANTUM RESISTANT • ML-DSA-65 <Q id="quantum" onOpen={setPop} /></span>
          <div className="ml-auto flex flex-wrap items-center gap-2">
            <span className="mono text-[11px]">Price <b className="text-[#F7931A]">${fmt2(live.price)}</b></span>
            <span className="chip mono hidden items-center gap-1 text-[10px] text-[#D6FF57] sm:flex"><ShieldCheck size={11} /> Shield ON</span>
            <nav className="flex flex-wrap items-center gap-3 text-[11px] font-semibold"><a href="#cause" className="hover:text-[#F7931A]">Cause</a><a href="#clube" className="hover:text-[#F7931A]">Club</a><a href="#fabrica" className="hover:text-[#F7931A]">Factory</a><a href="#whitepaper" className="hover:text-[#F7931A]">Whitepaper</a><a href="#roadmap" className="hover:text-[#F7931A]">Roadmap</a><a href="#security-secondary" className="text-[10px] font-normal text-[#a8a8a5] hover:text-[#F7931A]">Security</a></nav>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-[1180px] px-4 pb-24 sm:px-6">
        <section id="hub" aria-label="Live ZER0 X-Ray" className="mt-6 overflow-hidden rounded-xl border border-[#F7931A]/40 bg-[#0d0d0d]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#262626] px-3 py-2">
            <span className="flex items-center gap-2 text-[11px] font-bold tracking-[0.18em]"><span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D6FF57] opacity-60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-[#D6FF57]" /></span> ZER0 X-RAY <span className="text-[#a8a8a5]">• LIVE • SIMULATED</span></span>
            <span className="mono text-[10px] text-[#D6FF57]">UPDATED EVERY 1.5s</span>
          </div>
          <div className="space-y-2.5 px-4 py-4 mono text-[10px] leading-relaxed sm:text-[11px]">
            <p className="[overflow-wrap:anywhere]"><b className="text-white">ZER0/USDT ${fmt2(live.price)}</b> <span className="text-[#a8a8a5]">|</span> TWAP <b>$9.90</b> <span className="text-[#a8a8a5]">|</span> ATH <b>$10.00</b> <span className="text-[#a8a8a5]">|</span> REF <b>$9.95</b> <span className="text-[#a8a8a5]">|</span> DROP <b className="text-[#ff5c5c]">-1.31%</b> <span className="text-[#a8a8a5]">|</span> TAX <b className="text-[#F7931A]">13.1%</b></p>
            <p className="[overflow-wrap:anywhere]">SUPPLY <b>{fmt(999982341)}</b> <span className="text-[#a8a8a5]">|</span> BURNED <b className="text-[#ff5c5c]">{fmt(live.burned)}</b> <span className="text-[#a8a8a5]">|</span> BURNED 24h <span className="text-[#a8a8a5]">|</span> MAX <b>1B</b> <span className="text-[#a8a8a5]">|</span> CIRCULATING</p>
            <p className="[overflow-wrap:anywhere]">POOL <b>${fmt2(live.pool / 1000000)}M</b> <span className="text-[#a8a8a5]">|</span> VOL <b>${fmt(live.vol)}</b> <span className="text-[#a8a8a5]">|</span> HOLDERS <b>{fmt(live.holders)}</b> <span className="text-[#a8a8a5]">|</span> BUYBACK <b>${fmt(live.buyback)}</b> <span className="text-[#a8a8a5]">|</span> TOKENS CREATED <b>{fmt(live.tokens)}</b></p>
            <p className="[overflow-wrap:anywhere]">GHOST MINING: MINERS <b>{fmt(live.holders)}</b> <span className="text-[#a8a8a5]">|</span> POWER <b>10,494 frag/s</b> <span className="text-[#a8a8a5]">|</span> MINED TODAY <b>{fmt(live.mined)}</b> <span className="text-[#a8a8a5]">|</span> REMAINING <b>699M</b> <span className="text-[#a8a8a5]">|</span> YOUR WALLET <b className="text-[#D6FF57]">{fmt2(live.wallet)}</b> <span className="text-[#a8a8a5]">|</span> YOUR POWER <b>2.0x</b></p>
          </div>
        </section>

        <section className="grid gap-10 py-14 sm:py-20 lg:grid-cols-[1.25fr_0.75fr] lg:items-center">
          <div>
            <div className="mb-5 flex items-center gap-4">
              <LogoMark size={120} />
              <div className="min-w-0">
                <span className="pixel zer0-wordmark block leading-none" style={{ fontSize: 'clamp(20px, 4.6vw, 34px)' }}>ZERØ BLOCKCHAIN</span>
                <span className="mono mt-2 block text-[11px] font-bold text-[#D6FF57] sm:text-[12px]">Quantum Resistant Blockchain | @zer0blockchain</span>
              </div>
            </div>
            <div className="mb-3 flex flex-wrap gap-2"><span className="chip mono text-[10px] text-[#D6FF57]">ECDSA + ML-DSA-65</span><span className="chip mono text-[10px]">LIQUIDITY LOCKED</span><span className="chip mono text-[10px]">NO RUG BY ARCHITECTURE</span><span className="chip mono text-[10px] text-[#F7931A]">BITCOIN ONLY • GLOBAL • ENGLISH</span><span className="chip mono text-[10px] text-[#D6FF57]">@zer0blockchain</span></div>
            <h1 className="max-w-[760px] font-bold leading-[0.98] tracking-tight" style={{ fontSize: 'clamp(36px, 7vw, 72px)' }}>Bitcoin fell on quantum fear. <span className="pixel zer0-wordmark" style={{ fontSize: 'clamp(24px, 4.6vw, 48px)' }}>ZERØ BLOCKCHAIN</span> <span className="text-[#F7931A]">was born post-quantum.</span></h1>
            <p className="mt-4 max-w-[660px] text-[14px] text-[#c9c9c6] sm:text-[15px]">ECDSA + ML-DSA-65. The same standard used by Cloudflare. Locked liquidity. No rug by architecture. Payments in Bitcoin only.</p>
            <p className="mt-2 max-w-[660px] text-[12px] text-[#D6FF57] font-bold">Real BTC capture is live. Capturing continues after launch. Only Founders are limited to 100.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => scrollTo('security-secondary')} className="rounded-full bg-[#F7931A] px-6 py-3.5 font-bold text-black hover:brightness-110">View Quantum Score</button>
              <button onClick={() => scrollTo('fabrica')} className="rounded-full border border-white/25 bg-white/5 px-6 py-3.5 font-bold hover:border-[#F7931A]">Create my Token</button>
              <button onClick={() => scrollTo('clube')} className="rounded-full border border-[#D6FF57]/60 px-6 py-3.5 font-bold text-[#D6FF57] hover:bg-[#D6FF57] hover:text-black">Join ZER0 BLOCKCHAIN</button>
            </div>
            <div className="mt-6 grid max-w-[660px] grid-cols-3 gap-2">
              {[{ v: 'ML-DSA-65', l: 'Post-quantum signature' }, { v: '100%', l: 'Liquidity locked' }, { v: '0% / 100%', l: 'Shield by impact' }].map(x => (
                <div key={x.l} className="card p-3"><div className="mono text-[13px] font-bold text-[#D6FF57]">{x.v}</div><div className="mt-1 min-w-0 text-[10px] leading-snug text-[#a8a8a5] [overflow-wrap:anywhere]">{x.l}</div></div>
              ))}
            </div>
          </div>
          <div className="card overflow-hidden">
            <div className="flex items-center justify-between border-b border-[#262626] px-4 py-3"><span className="mono text-[10px] tracking-widest text-[#a8a8a5]">PANEL / SHIELD</span><span className="flex items-center gap-1 text-[10px] font-bold text-[#D6FF57]"><span className="h-2 w-2 rounded-full bg-[#D6FF57]" /> ACTIVE</span></div>
            <div className="p-4">
              <div className="text-[11px] text-[#a8a8a5]">Network Quantum Score</div>
              <div className="mt-1 flex items-end gap-2"><span className="text-[48px] font-bold leading-none text-[#D6FF57]">92</span><span className="mb-1 text-[11px] font-bold">/ 100</span></div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#262626]"><div className="h-full rounded-full bg-[#D6FF57]" style={{ width: '92%' }} /></div>
              <div className="mt-4 space-y-2 text-[11px]">
                {[['Liquidity locked', 'Yes'], ['Shield on every token', 'Yes'], ['Creator removes liquidity', 'No']].map(([a, b]) => (
                  <div key={a} className="flex justify-between border-b border-[#262626] pb-2"><span className="text-[#a8a8a5]">{a}</span><b className={b === 'No' ? 'text-[#ff5c5c]' : 'text-[#D6FF57]'}>{b}</b></div>
                ))}
              </div>
              <button onClick={() => scrollTo('anti-rug')} className="mt-4 flex w-full items-center justify-center gap-1 rounded-full border border-[#F7931A] py-2 font-bold text-[#F7931A]">How Anti-Rug works <ArrowRight size={13} /></button>
            </div>
          </div>
        </section>

        <section id="cause" className="border-t border-[#262626] py-16 sm:py-20">
          <div><div className="mono text-[10px] tracking-[0.2em] text-[#F7931A]">CO-FOUNDER MANIFEST</div><h2 className="mt-2 max-w-[760px] text-[32px] font-bold leading-tight sm:text-[40px]">CO-FOUNDER MANIFEST — Why ZER0 Exists</h2></div>
          <p className="mt-3 max-w-[820px] text-[14px] leading-relaxed text-[#e6e6e2]">ZER0 came to life when I met Bitcoin in 2016. Since then, I studied and tested blockchain architectures, but nothing as disruptive as Bitcoin. After rugs, lost money, holding too long, selling too early, hacked contracts, fake liquidity, illusory yields, smart-contract loopholes — ZER0 BLOCKCHAIN was created to solve all of it and open new routes to prosperity. ZER0 BLOCKCHAIN is the engine. The ecosystem is built around it. The Club supports it.</p>
          <p className="mt-3 max-w-[820px] text-[14px] leading-relaxed text-[#e6e6e2]">Plus quantum computing threatening blockchain and Web2 security — ZER0 BLOCKCHAIN solves that too. But the biggest challenge is governments and banks that don&apos;t want to lose control over your money. ZER0 BLOCKCHAIN is built so any person or company can live and work without depending on banks. ZER0 BLOCKCHAIN is the engine. The ecosystem is built around it. The Club supports it.</p>
          <p className="mt-3 max-w-[820px] text-[14px] leading-relaxed text-[#e6e6e2]">Now it&apos;s time to launch ZER0 BLOCKCHAIN. A unique blockchain that is the engine of a new economy — the ZER0 Ecosystem, built around ZER0 BLOCKCHAIN. An ecosystem to generate wealth and abundance, more freedom and control over your own money. Maximum benefit, minimum impact.</p>
          <p className="mt-3 max-w-[820px] text-[12px] text-[#a8a8a5]">You are not buying a token. You are supporting ZER0 BLOCKCHAIN and a cause: freedom, self-custody, no banks, no arbitrary locks. ZER0 BLOCKCHAIN is the engine. The ecosystem is built around it. The Club supports it. Founders are limited to 100 forever. Members and Sponsors keep joining after launch — the cause never closes.</p>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            <article className="card p-5"><HeartHandshake className="text-[#F7931A]" /><h3 className="mt-3 font-bold">Crypto Freedom</h3><p className="mt-2 text-[11px] leading-relaxed text-[#a8a8a5]">Money that moves without asking permission. Borderless, censorship-resistant, and governed by public rules — not by a company.</p></article>
            <article className="card p-5"><KeyRound className="text-[#D6FF57]" /><h3 className="mt-3 font-bold">Financial Self-Custody</h3><p className="mt-2 text-[11px] leading-relaxed text-[#a8a8a5]">You hold your own keys. No bank holds your balance hostage, no card network decides whether your payment is allowed.</p></article>
            <article className="card p-5"><LandmarkIcon className="text-[#F7931A]" /><h3 className="mt-3 font-bold">Self-Custody of Money and Structures</h3><p className="mt-2 text-[11px] leading-relaxed text-[#a8a8a5]">Custody is not only coins — it is contracts, treasuries, payroll, shops and public funds. Structures should be verifiable, not rented from intermediaries.</p></article>
          </div>
          <p className="mt-4 rounded-xl border border-[#D6FF57]/40 bg-[#D6FF57]/[0.06] p-4 text-[12px]">Capturing continues after launch. Only Founders are limited to 100.</p>
          <p className="mt-2 text-[11px] text-[#a8a8a5]">Portuguese version available for review in Whitepaper — use the EN / PT toggle in the Whitepaper section.</p>
        </section>

        <section id="ecosystem" className="border-t border-[#262626] py-16 sm:py-20">
          <div><div className="mono text-[10px] tracking-[0.2em] text-[#F7931A]">ZER0 ECOSYSTEM</div><h2 className="mt-1 text-[28px] font-bold sm:text-[34px]">ZER0 Ecosystem</h2><p className="mt-2 max-w-[820px] text-[12px] text-[#a8a8a5]">Ecosystem built around ZER0 BLOCKCHAIN: Blockchain + Wallet + Ghost Mining + DEX + Token Factory + NFT Factory + Club + Explorer. One system, one rulebook. Every part is compared with Bitcoin or a traditional bank — tap “?” for the detail behind each card.</p></div>
          <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <article className="card flex flex-col p-4 sm:p-5"><div className="flex items-start justify-between"><span className="flex items-center gap-2 text-[#F7931A]"><Cpu size={20} /><span className="mono text-[10px] text-[#a8a8a5]">2.1</span></span><Q id="eco-blockchain" onOpen={setPop} /></div><h3 className="mt-3 text-[16px] font-bold leading-tight">ZER0 Blockchain — Almost Instant, Almost Zero Cost</h3><ul className="mt-3 space-y-1.5 text-[11px] leading-relaxed text-[#c9c9c6]"><li>• Transactions ~2s finality vs Bitcoin ~10 min</li><li>• Gas ~0 vs Ethereum high fees</li><li>• Cosmos SDK + Go + Rust for hybrid signatures</li><li>• ML-DSA-65 + Ed25519 • Cosmos IBC for USDT via Noble</li><li>• Tendermint consensus • Open-source modules • Auditable</li></ul><p className="mt-3 border-t border-[#262626] pt-3 text-[11px] italic text-[#D6FF57]">“If Bitcoin is digital gold, ZER0 is digital cash that actually works daily.”</p></article>
            <article className="card flex flex-col p-4 sm:p-5"><div className="flex items-start justify-between"><span className="flex items-center gap-2 text-[#D6FF57]"><Wallet size={20} /><span className="mono text-[10px] text-[#a8a8a5]">2.2</span></span><Q id="eco-wallet" onOpen={setPop} /></div><h3 className="mt-3 text-[16px] font-bold leading-tight">ZER0 Wallet — Your Vault, Your Bank, Your Armored Wallet</h3><ul className="mt-3 space-y-1.5 text-[11px] leading-relaxed text-[#c9c9c6]"><li>• Non-custodial — Seed = you • No email / password leak</li><li>• Ghost Mining inside wallet</li><li>• Vault Power lock / unlock instantly</li><li>• Token Factory inside • NFT Gallery • DEX inside</li><li>• Blockstream verification • Labels for every payment</li></ul><p className="mt-3 border-t border-[#262626] pt-3 text-[11px] italic text-[#D6FF57]">“Your bank rents you money. Your wallet IS the bank.”</p></article>
            <article className="card flex flex-col p-4 sm:p-5 border-[#D6FF57]/50"><div className="flex items-start justify-between"><span className="flex items-center gap-2 text-[#D6FF57]"><Zap size={20} /><span className="mono text-[10px] text-[#a8a8a5]">2.3</span></span><Q id="eco-ghost" onOpen={setPop} /></div><h3 className="mt-3 text-[16px] font-bold leading-tight">Ghost Mining — The Money Printer</h3><p className="mt-1 text-[11px] font-bold text-[#D6FF57]">Like Bitcoin in 2009, but with your phone OR your old notebook.</p><ul className="mt-3 space-y-1.5 text-[11px] leading-relaxed text-[#c9c9c6]"><li>• Mine with phone OR any common PC / notebook — no ASIC, no expensive hardware</li><li>• Almost ZERO energy — vs ASIC farms that burn energy</li><li>• Secure by validation, not brute force</li><li>• Every benefit converts to Mining Power</li><li>• Power up with Vault lock • Daily Check-in boost • Referral Code boost</li></ul><p className="mt-3 border-t border-[#262626] pt-3 text-[11px] italic text-[#D6FF57]">“Use your old notebook to mine ZER0 like early Bitcoin miners. No ASIC. No electricity bill killing you.”</p></article>
            <article className="card flex flex-col p-4 sm:p-5"><div className="flex items-start justify-between"><span className="flex items-center gap-2 text-[#F7931A]"><Shield size={20} /><span className="mono text-[10px] text-[#a8a8a5]">2.4</span></span><Q id="eco-dex" onOpen={setPop} /></div><h3 className="mt-3 text-[16px] font-bold leading-tight">Native DEX ZER0/USDT</h3><p className="mt-1 text-[11px] font-bold text-[#F7931A]">Shield AntiDump / AntiRug / AutoBurn / Rebuy + Liquidity</p><ul className="mt-3 space-y-1.5 text-[11px] leading-relaxed text-[#c9c9c6]"><li>• Drop &lt;1% = 0% tax • Drop 1% = 10% tax</li><li>• Continuous: Drop x10 • At 10% drop = 100% tax</li><li>• Burn 100% of sold ZER0</li><li>• BTC from tax buys ZER0 and adds liquidity</li></ul><p className="mt-3 border-t border-[#262626] pt-3 text-[11px] italic text-[#D6FF57]">“CEX can freeze you. Here, architecture protects you.”</p></article>
            <article className="card flex flex-col p-4 sm:p-5"><div className="flex items-start justify-between"><span className="flex items-center gap-2 text-[#F7931A]"><Coins size={20} /><span className="mono text-[10px] text-[#a8a8a5]">2.5 + 2.6</span></span><Q id="eco-factory" onOpen={setPop} /></div><h3 className="mt-3 text-[16px] font-bold leading-tight">Token Factory + Native DEX TOKENS/ZER0</h3><ul className="mt-3 space-y-1.5 text-[11px] leading-relaxed text-[#c9c9c6]"><li>• Create token with ZER0 backing locked</li><li>• Pair TOKEN/ZER0 • Cannot rug — backing locked</li><li>• Creator earns fees</li><li>• Same Shield for all tokens • No token can dump &gt;10%</li><li>• Same AutoBurn</li></ul><p className="mt-3 border-t border-[#262626] pt-3 text-[11px] text-[#c9c9c6]">Example: a bakery creates <b className="text-white">PAO</b> token. <button onClick={() => setPop('eco-factory')} className="font-bold text-[#F7931A] underline">Why it cannot rug</button></p></article>
            <article className="card flex flex-col p-4 sm:p-5 border-[#F7931A]/50"><div className="flex items-start justify-between"><span className="flex items-center gap-2 text-[#F7931A]"><Gift size={20} /><span className="mono text-[10px] text-[#a8a8a5]">2.7</span></span><Q id="eco-nft" onOpen={setPop} /></div><h3 className="mt-3 text-[16px] font-bold leading-tight">ZER0 NFT Factory — NFTs That Only Go Up</h3><p className="mt-1 text-[11px] font-bold text-[#D6FF57]">No NFT can be sold for less than last paid price OR original sale price. Always up.</p><ul className="mt-3 space-y-1.5 text-[11px] leading-relaxed text-[#c9c9c6]"><li>• Floor price = max(last sale, original mint)</li><li>• Prevents floor dumping • Protects creators and collectors</li><li>• Marketplace / Vitrine NFTs: gallery with gold frames</li><li>• Royalties to creator forever</li></ul></article>
          </div>
          <div className="mt-4 rounded-xl border border-[#D6FF57]/50 bg-[#D6FF57]/[0.06] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2"><div><h3 className="text-[14px] font-bold">Mine on PC — Light Miner</h3><p className="mt-1 text-[11px] text-[#c9c9c6]">Download the light miner, run it on any old laptop. Same power as phone, same rewards.</p></div><button onClick={() => setPop('eco-ghost')} className="rounded-full bg-[#D6FF57] px-4 py-2.5 font-bold text-black">How PC Mining works</button></div>
            <p className="mt-2 text-[11px] text-[#a8a8a5]">No ASIC. No expensive hardware. Your old notebook becomes a miner — like Bitcoin in 2009.</p>
          </div>
        </section>

        <section id="clube" className="border-t border-[#262626] py-16 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-3"><div><div className="mono text-[10px] tracking-[0.2em] text-[#F7931A]">02 / COMMUNITY • ZER0 CLUB</div><h2 className="mt-1 text-[28px] font-bold sm:text-[34px]">ZER0 CLUB - Part of the ZER0 Ecosystem</h2></div><span className="chip mono text-[11px] text-[#D6FF57]">BITCOIN ONCHAIN ONLY • NO BANKS • NO CARDS</span></div>
          <p className="mt-2 max-w-[760px] text-[12px] text-[#a8a8a5]">The Club is the community supporting ZER0 Blockchain. ZER0 is not a club. ZER0 is a blockchain and an ecosystem. The Club is one part of it. Real BTC capture. Saved associates: <b className="text-white">{associates.length}</b> • <b className="text-[#F7931A]">{founderCount} / 100 Founders</b>. {loadError ? loadError : 'Choose a tier, enter name + email, send the exact unique amount, then paste your TXID and confirm on Blockstream Explorer.'}</p>
          <p className="mt-1 text-[11px] text-[#D6FF57]">Capturing continues after launch. Only Founders are limited to 100. Members and Sponsors keep joining after launch.</p>
          <div className="mt-3 rounded-xl border border-[#F7931A]/50 bg-[#F7931A]/[0.06] p-3">
            <p className="text-[12px]">Official Club Treasury: <span className="mono font-bold text-white [overflow-wrap:anywhere]">{OFFICIAL_TREASURY_ADDRESS}</span> — <a href={`https://blockstream.info/address/${OFFICIAL_TREASURY_ADDRESS}`} target="_blank" rel="noopener" className="font-bold text-[#F7931A] underline">Verify on Blockstream Explorer</a></p>
            <p className="mt-1 text-[11px] font-bold text-[#ff5c5c]">This is the ONLY official address. Always verify it matches Sparrow Receive tab before sending. Never send to any other address claiming to be ZER0 Club.</p>
            <p className="mt-1 text-[11px] text-[#a8a8a5]">All ZER0 Club membership payments go to this address. Founder 0.01 BTC • Member 0.00009 BTC • Sponsor 0.0015 BTC.</p>
          </div>
          {!ownerAddress && <p className="mt-2 rounded-lg border border-[#F7931A]/50 bg-[#F7931A]/[0.07] p-3 text-[11px]">The owner has not published a BTC receiving address yet. Join will show that notice until the owner saves it (owner view: add ?admin=1 to the URL).</p>}
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {TIERS.map((tier, idx) => {
              const isFounder = tier.id === 'founder';
              const disabled = isFounder && founderSoldOut;
              return (
              <article key={tier.id} className={`card relative overflow-hidden p-5 ${idx === 0 ? 'border-[#F7931A]/70' : ''}`}>
                {idx === 0 && <span className="absolute right-4 top-4 rounded-full bg-[#F7931A] px-2 py-1 text-[10px] font-bold text-black">{founderSoldOut ? 'SOLD OUT' : '100 spots only'}</span>}
                {idx === 0 ? <Users className="text-[#F7931A]" /> : idx === 1 ? <Zap className="text-[#D6FF57]" /> : <Building2 className="text-[#F7931A]" />}
                <h3 className="mt-3 text-[17px] font-bold leading-tight">{tier.name}</h3>
                <p className="mt-1 text-[11px] text-[#a8a8a5]">{isFounder ? `${founderCount} / 100 Founders` : tier.spots}</p>
                <div className="mt-3"><span className="flex items-center gap-1 text-[24px] font-bold"><Bitcoin size={20} className="text-[#F7931A]" />{fmtBtc(tier.btc)} BTC</span><span className="mono text-[11px] text-[#D6FF57]">{fmtSats(tier.btc)} sats</span><span className="text-[12px] text-[#a8a8a5]"> {tier.cadence}</span></div>
                <p className="mt-1 text-[10px] text-[#a8a8a5]">{tier.id === 'member' ? 'For now one-time for early access. Recurring after launch.' : tier.id === 'sponsor' ? 'For now one-time for early access. Recurring after launch.' : 'Lifetime Founder - One-time payment. Lifetime benefits. Limited to 100 forever.'}</p>
                <ul className="mt-4 space-y-2 text-[11px]">{tier.perks.map(x => <li key={x} className="flex gap-2"><Check size={14} className="shrink-0 text-[#D6FF57]" />{x}</li>)}</ul>
                <button onClick={() => openPay(tier)} disabled={disabled} className={`mt-5 w-full rounded-full py-2.5 font-bold disabled:cursor-not-allowed disabled:opacity-40 ${disabled ? 'bg-[#333] text-[#a8a8a5]' : idx === 0 ? 'bg-[#F7931A] text-black' : idx === 1 ? 'border border-white/25' : 'border border-[#D6FF57]/60 text-[#D6FF57]'}`}>{disabled ? 'SOLD OUT — Founders closed' : 'Join with Bitcoin'}</button>
              </article>
              );
            })}
          </div>
          <div className="mt-4 rounded-xl border border-[#D6FF57]/50 bg-[#111] p-4 sm:p-5">
            <div className="flex flex-wrap items-start justify-between gap-2"><div><h3 className="font-bold">Sponsor Area — Gamified Every Day</h3><p className="mt-1 max-w-[760px] text-[11px] text-[#a8a8a5]">Sponsors get visibility every day from real miners, not from an ad nobody sees.</p></div><Q id="sponsor-game" onOpen={setPop} /></div>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              <div className="rounded-lg bg-[#0c0c0c] p-3"><b className="text-[12px] text-[#D6FF57]">Daily Check-in (gamified)</b><p className="mt-1 text-[11px] text-[#c9c9c6]">Check-in screen shows sponsor names / logos as buttons. The user clicks until they find “Check-in Confirmed”.</p></div>
              <div className="rounded-lg bg-[#0c0c0c] p-3"><b className="text-[12px] text-[#D6FF57]">Open Mining Screen (gamified)</b><p className="mt-1 text-[11px] text-[#c9c9c6]">Same sponsor buttons. Clicking the logo that shows “Boost 0.1x” gives that boost. Prizes vary.</p></div>
            </div>
          </div>

          <article aria-label="Free Lifetime Ghost Miner plan" className="mt-4 overflow-hidden rounded-xl border border-[#D6FF57]/60 bg-[#111]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#262626] px-4 py-3 sm:px-5">
              <div className="flex items-center gap-2"><Smartphone size={18} className="text-[#D6FF57]" /><h3 className="text-[17px] font-bold leading-tight">FREE LIFETIME - GHOST MINER</h3></div>
              <span className="rounded-full bg-[#D6FF57] px-3 py-1 text-[11px] font-bold text-black">0 BTC — Forever Free</span>
            </div>
            <div className="grid gap-5 p-4 sm:p-5 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <p className="text-[13px] font-bold text-[#D6FF57]">“Like Bitcoin in 2009, but only with your phone. Fair, scalable, inclusive.”</p>
                <ul className="mt-4 space-y-2 text-[12px]">{['Mining 1x — FREE Lifetime, 0 BTC', 'Phone + PC mining — mine on phone or any old notebook', 'No NFT needed', 'Earn ZER0 little by little just by using wallet', 'No investment needed', 'Vault Power base 1x', 'Daily check-in boost', 'Access to Explorer', 'Access to Community'].map(x => <li key={x} className="flex gap-2"><Check size={15} className="mt-0.5 shrink-0 text-[#D6FF57]" /><span>{x}</span></li>)}</ul>
                <p className="mt-3 text-[11px] text-[#a8a8a5]">Free miners already started: <b className="text-white">{freeMiners.length}</b> • No deposit. No card. No bank.</p>
              </div>
              <div className="rounded-xl bg-[#0c0c0c] p-4">
                <div className="flex items-start justify-between gap-2"><b className="text-[13px]">Start with your phone</b><Q id="free" onOpen={setPop} /></div>
                <p className="mt-2 text-[11px] leading-relaxed text-[#a8a8a5]">You earn by validating, not by inviting. No one earns from your deposit because there is no deposit.</p>
                <button onClick={() => { setFreeOpen(true); setFreeStatus(null); }} className="mt-4 w-full rounded-full bg-[#D6FF57] py-3 font-bold text-black">Start Mining Free</button>
                <p className="mt-2 text-center text-[10px] text-[#a8a8a5]">Takes less than a minute. Forever free.</p>
              </div>
            </div>
          </article>

          <div className="card mt-4 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2"><h3 className="font-bold">Crowdfunding</h3><span className="mono text-[10px] text-[#a8a8a5]">SIMULATED / ILLUSTRATIVE PROGRESS</span></div>
            <div className="mt-4 space-y-4">{[{ t: 'Goal 1 — Audit', v: '$50k', p: 68 }, { t: 'Goal 2 — Testnet', v: '$150k', p: 32 }, { t: 'Goal 3 — Mainnet', v: '$300k', p: 12 }].map(x => (
              <div key={x.t}><div className="flex justify-between text-[11px]"><span><b>{x.t}</b> <span className="text-[#a8a8a5]">• {x.v}</span></span><b className="mono text-[#D6FF57]">{x.p}%</b></div><div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-[#262626]"><div className="h-full rounded-full bg-gradient-to-r from-[#F7931A] to-[#D6FF57] transition-all duration-1000" style={{ width: animated ? `${x.p}%` : '0%' }} /></div></div>
            ))}</div>
          </div>
        </section>

        <section id="uses" className="border-t border-[#262626] py-16 sm:py-20">
          <div><div className="mono text-[10px] tracking-[0.2em] text-[#F7931A]">03A / USES &amp; INCOME</div><h2 className="mt-1 text-[28px] font-bold sm:text-[34px]">What can you do with ZER0? — Uses &amp; Income</h2><p className="mt-2 max-w-[760px] text-[12px] text-[#a8a8a5]">Eight honest ways to use the system. Tap “?” for the rule behind each one. Nothing here promises profit.</p></div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: <Smartphone />, t: 'Ghost Mine', d: 'Earn by validating with phone.', id: 'use-mine' },
              { icon: <Lock />, t: 'Vault Power', d: 'Lock ZER0 to increase mining power, unlock anytime instantly.', id: 'use-vault' },
              { icon: <Coins />, t: 'Create Token', d: 'Use Factory, lock ZER0 as backing, create TOKEN/ZER0.', id: 'use-token' },
              { icon: <Store />, t: 'Sell Services', d: 'Accept ZER0 for work, products, content.', id: 'use-services' },
              { icon: <Droplets />, t: 'Provide Liquidity', d: 'Add to ZER0/USDT pool, earn fees.', id: 'use-lp' },
              { icon: <Code2 />, t: 'Build Apps', d: 'Build on ZER0 chain, use Shield protection.', id: 'use-apps' },
              { icon: <TrendingUp />, t: 'Trade Carefully', d: 'Swap small amounts, Shield protects from dumps.', id: 'use-trade' },
              { icon: <GraduationCap />, t: 'Teach & Earn', d: 'Create courses, get paid in ZER0.', id: 'use-teach' },
            ].map(c => (
              <article key={c.t} className="card flex flex-col p-4"><div className="flex items-start justify-between"><span className="text-[#F7931A]">{c.icon}</span><Q id={c.id} onOpen={setPop} /></div><h3 className="mt-3 text-[14px] font-bold leading-tight">{c.t}</h3><p className="mt-2 text-[11px] text-[#a8a8a5]">{c.d}</p></article>
            ))}
          </div>
        </section>

        <section id="referral" className="border-t border-[#262626] py-16 sm:py-20">
          <div><div className="mono text-[10px] tracking-[0.2em] text-[#F7931A]">REFERRAL CODE — GHOST MINING</div><h2 className="mt-1 text-[28px] font-bold sm:text-[34px]">Referral Code — Ghost Mining</h2><p className="mt-2 max-w-[820px] text-[12px] text-[#a8a8a5]">Create an account <b className="text-white">WITH</b> a referral code → <b className="text-[#D6FF57]">+0.1x boost</b>. Create <b className="text-white">WITHOUT</b> a code → mine at base, no bonus. That is the whole rule — it rewards using a code, without taking anything from your friend.</p></div>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div className="card p-4"><b className="text-[13px] text-[#D6FF57]">With code: +0.1x</b><p className="mt-1 text-[11px] text-[#a8a8a5]">Your new account starts with a small boost. Paid by protocol, not from your friend&apos;s money.</p></div>
            <div className="card p-4"><b className="text-[13px]">Without code: base</b><p className="mt-1 text-[11px] text-[#a8a8a5]">You still mine normally at base power. No penalty — just no bonus.</p></div>
            <div className="card p-4"><b className="text-[13px] text-[#F7931A]">Max referral boost: +1x total</b><p className="mt-1 text-[11px] text-[#a8a8a5]">Capped, sustainable, no pyramid. Anti-Sybil: 1 device = 1 miner.</p></div>
          </div>
          <div className="mt-3 rounded-xl border border-[#262626] bg-[#0c0c0c] p-4 text-[11px] leading-relaxed"><b>Mining economics:</b> Emission controlled by halving-like decay. Power boost increases your share, not infinite supply. Total supply capped. Burn reduces supply. Keeps mining constant, healthy, profitable for all. <button onClick={() => setPop('mining-economics')} className="font-bold text-[#F7931A] underline">How the cap works</button> <span className="text-[#a8a8a5]">• Analogy: like searching for promo codes on socials — you use a code, you get a bonus. Fair for everyone.</span></div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: <ShieldCheck />, t: 'NO money from referrals', d: 'You NEVER earn from what your friend deposits or buys.', id: 'ref-money' },
              { icon: <Zap />, t: 'Mining Power Boost only', d: 'Friend mines 10 blocks = you get +0.1x power for 7 days, capped at +1x.', id: 'ref-boost' },
              { icon: <Coins />, t: 'Paid by protocol inflation', d: 'Boost is paid for validation, not by your friend’s money.', id: 'ref-paidby' },
              { icon: <Gift />, t: 'Friend gets a boost too', d: 'Friend also gets +0.1x starter boost.', id: 'ref-starter' },
              { icon: <Users />, t: 'Max depth: 1 level only', d: 'No levels, no downline, no commission chain.', id: 'ref-depth' },
              { icon: <Smartphone />, t: 'Anti-manipulation', d: 'Sybil protection — 1 phone = 1 miner, biometric check, no bots.', id: 'ref-sybil' },
              { icon: <Globe2 />, t: 'Goal: more security', d: 'More miners = more security = stronger network for everyone.', id: 'ref-goal' },
            ].map(c => (
              <article key={c.t} className="card flex flex-col p-4"><div className="flex items-start justify-between"><span className="text-[#D6FF57]">{c.icon}</span><Q id={c.id} onOpen={setPop} /></div><h3 className="mt-3 text-[14px] font-bold leading-tight">{c.t}</h3><p className="mt-2 text-[11px] text-[#a8a8a5]">{c.d}</p></article>
            ))}
            <article className="card flex flex-col p-4">
              <div className="flex items-start justify-between"><span className="text-[#D6FF57]"><Zap /></span><span className="chip mono text-[10px] text-[#D6FF57]">TRY IT</span></div>
              <h3 className="mt-3 text-[14px] font-bold leading-tight">Your boost, simulated</h3>
              <label htmlFor="active-friends" className="mt-3 text-[11px] font-bold">Friends actually mining: <b className="text-[#D6FF57]">{activeFriends}</b></label>
              <input id="active-friends" type="range" min={0} max={10} step={1} value={activeFriends} onChange={e => setActiveFriends(Number(e.target.value))} className="mt-2 w-full" />
              <p className="mt-2 text-[11px] text-[#a8a8a5]">Boost <b className="text-white">+{referralBoost.toFixed(1)}x</b> • Power <b className="text-white">{referralPower.toFixed(1)}x</b> • Capped at +1x.</p>
            </article>
          </div>
          <div className="card mt-4 grid gap-4 p-4 sm:p-5 lg:grid-cols-2">
            <div>
              <h3 className="font-bold">Make your referral code</h3>
              <p className="mt-1 text-[11px] text-[#a8a8a5]">Your code invites one level only. It never pays on deposits.</p>
              <label htmlFor="referral-name" className="mt-3 block text-[11px] font-bold">Your name or nickname</label>
              <input id="referral-name" type="text" value={referralName} onChange={e => setReferralName(e.target.value)} placeholder="e.g. Ana" className="mt-1 w-full rounded-lg border border-[#333] bg-[#0c0c0c] px-3 py-2.5 text-[12px] [overflow-wrap:anywhere]" />
              <button onClick={generateReferralCode} className="mt-3 rounded-full bg-[#D6FF57] px-4 py-2.5 font-bold text-black">Generate my code</button>
            </div>
            <div>
              <label htmlFor="referral-code" className="text-[11px] font-bold">Your referral code</label>
              <div className="mt-1 flex gap-2">
                <input id="referral-code" ref={referralCodeRef} readOnly value={referralCode} placeholder="Generate a code to see it here" onFocus={e => e.currentTarget.select()} className="min-w-0 flex-1 rounded-lg border border-[#333] bg-[#0c0c0c] px-3 py-2.5 mono text-[12px] [overflow-wrap:anywhere]" />
                <button onClick={() => copyFromInput(referralCodeRef, 'Referral code')} disabled={!referralCode} className="flex shrink-0 items-center gap-1 rounded-lg border border-[#555] px-3 py-2 text-[11px] font-bold disabled:opacity-40"><Copy size={13} /> Copy</button>
              </div>
              {referralCode && <p className="mt-2 text-[11px] text-[#D6FF57]">Share this code. When your friend mines, you both get a small power boost.</p>}
              {copyMsg && <p className="mt-2 text-[11px] text-[#D6FF57]">{copyMsg}</p>}
            </div>
          </div>
        </section>

        <section id="liquidity" className="border-t border-[#262626] py-16 sm:py-20">
          <div><div className="mono text-[10px] tracking-[0.2em] text-[#F7931A]">03C / LIQUIDITY</div><h2 className="mt-1 text-[28px] font-bold sm:text-[34px]">Liquidity Incentives — Pool Grows Forever</h2><p className="mt-2 max-w-[760px] text-[12px] text-[#a8a8a5]">Creative, practical, profitable — and always tied to real work, real locks, or real fees. Tap “?” for each rule.</p></div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: <Droplets />, t: 'Liquidity Mining', d: 'Add ZER0/USDT to pool, earn ZER0 from fees + extra Ghost rewards.', id: 'liq-mining' },
              { icon: <Flame />, t: 'Burn-to-LP', d: 'Every Shield tax at 100% sends value to pool to buy ZER0 and add liquidity.', id: 'liq-burn' },
              { icon: <Lock />, t: 'Vault-to-Pool', d: 'Part of Vault Power rewards auto-adds to pool.', id: 'liq-vault' },
              { icon: <Coins />, t: 'Creator Lock', d: 'When you create a token, your ZER0 backing is locked in pool, cannot rug.', id: 'liq-creator' },
              { icon: <Clock />, t: 'Loyalty Pool', d: 'Hold LP 30 / 90 / 180 days, get power multiplier.', id: 'liq-loyalty' },
              { icon: <Smartphone />, t: 'Micro-LP for Free Miners', d: 'Convert small mined ZER0 into LP and start earning fees with cents.', id: 'liq-micro' },
              { icon: <Trophy />, t: 'Pool Milestones', d: 'Pool hits 1 / 10 / 100 BTC → all LPs get bonus ZER0 airdrop.', id: 'liq-milestone' },
            ].map(c => (
              <article key={c.t} className="card flex flex-col p-4"><div className="flex items-start justify-between"><span className="text-[#F7931A]">{c.icon}</span><Q id={c.id} onOpen={setPop} /></div><h3 className="mt-3 text-[14px] font-bold leading-tight">{c.t}</h3><p className="mt-2 text-[11px] text-[#a8a8a5]">{c.d}</p></article>
            ))}
            <article className="card flex flex-col p-4">
              <div className="flex items-start justify-between"><span className="text-[#F7931A]"><Droplets /></span><span className="chip mono text-[10px] text-[#D6FF57]">SIMULATED</span></div>
              <h3 className="mt-3 text-[14px] font-bold leading-tight">Loyalty check</h3>
              <label htmlFor="lp-amount" className="mt-3 text-[11px] font-bold">Your LP: <b className="text-[#D6FF57]">{fmt(lpAmount)} ZER0</b></label>
              <input id="lp-amount" type="range" min={10} max={10000} step={10} value={lpAmount} onChange={e => setLpAmount(Number(e.target.value))} className="mt-2 w-full" />
              <label htmlFor="lp-days" className="mt-2 text-[11px] font-bold">Held: <b className="text-[#D6FF57]">{lpDays} days</b></label>
              <input id="lp-days" type="range" min={0} max={180} step={1} value={lpDays} onChange={e => setLpDays(Number(e.target.value))} className="mt-2 w-full" />
              <p className="mt-2 text-[11px] text-[#a8a8a5]">Multiplier <b className="text-white">{loyaltyMultiplier.toFixed(2)}x</b> • Simulated monthly <b className="text-white">{fmt2(lpSimulatedMonthly)} ZER0</b>.</p>
            </article>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {[['1 BTC', 'First milestone'], ['10 BTC', 'Second milestone'], ['100 BTC', 'Third milestone']].map(([v, l]) => (
              <span key={v} className="chip mono text-[11px]"><b className="text-[#F7931A]">{v}</b> <span className="text-[#a8a8a5]">{l} → bonus airdrop</span></span>
            ))}
          </div>
        </section>

        <section id="fabrica" className="border-t border-[#262626] py-16 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-3"><div><div className="mono text-[10px] tracking-[0.2em] text-[#F7931A]">03 / SIMULATOR</div><h2 className="mt-1 text-[28px] font-bold sm:text-[34px]">Token Factory</h2></div><span className="chip mono text-[10px] text-[#D6FF57]"><Sparkles size={11} className="mr-1 inline" /> SIMULATION — NO REAL TOKEN IS CREATED</span></div>
          <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_1.15fr]">
            <div className="card p-4 sm:p-5">
              <label htmlFor="token" className="text-[11px] font-bold">Token name</label>
              <input id="token" type="text" value={tokenName} onChange={e => { setTokenName(e.target.value); setCreated(false); }} placeholder="Ex: BREAD" className="mt-2 w-full rounded-lg border border-[#333] bg-[#0c0c0c] px-3 py-3 text-[14px] font-bold [overflow-wrap:anywhere]" />
              <div className="mt-5 flex items-end justify-between"><label htmlFor="supply" className="text-[11px] font-bold">Total supply</label><span className="mono text-[16px] font-bold text-[#F7931A]">{fmt(supply)}</span></div>
              <input id="supply" type="range" min={100000} max={100000000} step={100000} value={supply} onChange={e => { setSupply(Number(e.target.value)); setCreated(false); }} className="mt-2 w-full" />
              <div className="flex justify-between mono text-[10px] text-[#a8a8a5]"><span>100k</span><span>100M</span></div>
              <div className="mt-5 grid grid-cols-2 gap-2 text-[11px]">
                <div className="rounded-lg bg-[#0c0c0c] p-3"><div className="text-[#a8a8a5]">Creation fee</div><b>50 ZER0</b><div className="text-[#a8a8a5]">25 burned + 25 treasury</div></div>
                <div className="rounded-lg bg-[#0c0c0c] p-3"><div className="text-[#a8a8a5]">Pair created</div><b className="[overflow-wrap:anywhere]">{cleanName}/ZER0</b><div className="text-[#a8a8a5]">Liquidity locked</div></div>
              </div>
              <button onClick={() => setCreated(true)} className="mt-4 w-full rounded-full bg-[#F7931A] py-3 font-bold text-black">Create Token (simulated)</button>
              {created && <div className="mt-3 flex items-start gap-2 rounded-lg border border-[#D6FF57]/40 bg-[#D6FF57]/[0.07] p-3 text-[11px]"><Check size={15} className="mt-0.5 shrink-0 text-[#D6FF57]" /><span><b>Simulation ready.</b> {cleanName} with {fmt(supply)} tokens and {fmt2(lastro)} ZER0 locked as backing. No real token was created.</span></div>}
            </div>
            <div className="card p-4 sm:p-5">
              <div className="text-[11px] font-bold text-[#a8a8a5]">LIVE CALCULATION</div>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-[#F7931A]/40 bg-[#F7931A]/[0.06] p-4"><div className="text-[11px] text-[#a8a8a5]">Locked backing</div><div className="mt-1 text-[26px] font-bold leading-none sm:text-[32px]">{fmt2(lastro)} <span className="text-[13px]">ZER0</span></div><div className="mt-2 mono text-[10px] text-[#a8a8a5]">100 + Supply / 10,000</div></div>
                <div className="rounded-xl border border-[#262626] bg-[#0c0c0c] p-4"><div className="text-[11px] text-[#a8a8a5]">Initial liquidity</div><div className="mt-1 text-[26px] font-bold leading-none sm:text-[32px]">{fmt2(lastro)} <span className="text-[13px]">ZER0</span></div><div className="mt-2 mono text-[10px] text-[#a8a8a5]">+ {fmt(liqTokens)} {cleanName}</div></div>
              </div>
              <div className="mt-3 rounded-lg border border-[#262626] p-3 text-[11px]"><b>Example:</b> 1M tokens = <b className="text-[#D6FF57]">200 ZER0 locked</b>. Backing grows with supply and initial liquidity is locked forever.</div>
              <div className="mt-3 space-y-2 text-[11px]">{[['Supply', `${fmt(supply)} ${cleanName}`], ['Backing', `${fmt2(lastro)} ZER0 locked`], ['Initial liquidity', `${fmt2(lastro)} ZER0 + ${fmt(liqTokens)} ${cleanName}`], ['Creation fee', '50 ZER0']].map(([a, b]) => <div key={a} className="flex justify-between gap-3 border-b border-[#262626] pb-2"><span className="text-[#a8a8a5]">{a}</span><b className="text-right [overflow-wrap:anywhere]">{b}</b></div>)}</div>
            </div>
          </div>
        </section>

        <section id="anti-rug" className="border-t border-[#262626] py-16 sm:py-20">
          <div><div className="mono text-[10px] tracking-[0.2em] text-[#F7931A]">04 / ARCHITECTURE</div><h2 className="mt-1 text-[28px] font-bold sm:text-[34px]">Anti-Rug by Architecture</h2><p className="mt-2 max-w-[720px] text-[12px] text-[#a8a8a5]">Protection does not depend on a promise. It is in the creation rule and the sell rule.</p></div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[{ icon: <Lock />, t: 'Liquidity Locked Forever', d: 'Creator CANNOT remove it.', id: 'travada' }, { icon: <Shield />, t: 'Shield on Every Token', d: 'Same rule for every token.', id: 'shield' }, { icon: <Flame />, t: '100% Fee Is NOT a Block', d: 'Goes to Burn + LP.', id: 'taxa100' }, { icon: <Coins />, t: 'Participation Premise', d: 'By creating/buying, you accept the architecture.', id: 'premissa' }].map(c => (
              <article key={c.t} className="card flex flex-col p-4"><div className="flex items-start justify-between"><span className="text-[#F7931A]">{c.icon}</span><Q id={c.id} onOpen={setPop} /></div><h3 className="mt-3 text-[14px] font-bold leading-tight">{c.t}</h3><p className="mt-2 text-[11px] text-[#a8a8a5]">{c.d}</p></article>
            ))}
          </div>
          <div className="card mt-4 grid gap-5 p-4 sm:p-5 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2"><label htmlFor="impact" className="font-bold">Concentrated-sell simulator</label><span className="chip mono text-[11px]">Simulated drop: <b className="text-[#ff5c5c]">-{impact}%</b></span></div>
              <p className="mt-2 text-[11px] text-[#a8a8a5]">If you try to sell everything and cause a price drop:</p>
              <input id="impact" type="range" min={0} max={12} step={0.5} value={impact} onChange={e => setImpact(Number(e.target.value))} className="mt-4 w-full" />
              <div className="flex justify-between mono text-[10px] text-[#a8a8a5]"><span>0%</span><span>1% = fee starts</span><span>10% = 100%</span></div>
              <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-lg bg-[#0c0c0c] p-3"><div className="text-[10px] text-[#a8a8a5]">Fee</div><b className="text-[18px] text-[#ff5c5c]">{fmt2(tax)}%</b></div>
                <div className="rounded-lg bg-[#0c0c0c] p-3"><div className="text-[10px] text-[#a8a8a5]">You receive</div><b className="text-[18px] text-[#D6FF57]">{fmt2(receives)}%</b></div>
                <div className="rounded-lg bg-[#0c0c0c] p-3"><div className="text-[10px] text-[#a8a8a5]">Burn + LP</div><b className="text-[18px]">{fmt2(tax)}%</b></div>
              </div>
            </div>
            <div className="rounded-xl bg-[#0c0c0c] p-4 text-[11px] leading-relaxed">
              <b>Shield Rule</b>
              <ul className="mt-2 space-y-2 text-[#c9c9c6]"><li>• Impact &lt; 1% → <b className="text-[#D6FF57]">0%</b></li><li>• Impact ≥ 1% → <b>Drop x10</b></li><li>• Impact of 10% → <b className="text-[#ff5c5c]">100%</b></li></ul>
              <p className="mt-3 text-[#a8a8a5]">The honest user waits and sells gradually. When impact falls, the fee returns to 0%.</p>
            </div>
          </div>
        </section>

        <section id="whitepaper" className="border-t border-[#262626] py-16 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <div className="mono text-[10px] tracking-[0.2em] text-[#F7931A]">06 / WHITEPAPER • INTEGRATED • NO PDF</div>
              <h2 className="mt-1 max-w-[820px] text-[28px] font-bold leading-tight sm:text-[38px]">ZER0 WHITEPAPER — A Peer-to-Peer Quantum-Proof Cash System</h2>
              <p className="mt-2 max-w-[760px] text-[12px] text-[#a8a8a5]">Written in the spirit of Satoshi: short, verifiable, and focused on the rule — not on the promise. The rest of this site stays in English.</p>
            </div>
            <div className="flex shrink-0 flex-col items-start gap-1.5 sm:items-end">
              <span className="flex items-center gap-1 text-[10px] font-bold text-[#a8a8a5]"><Languages size={13} /> LANGUAGE • WHITE PAPER ONLY</span>
              <div className="flex overflow-hidden rounded-full border border-[#333] bg-[#0c0c0c]" role="group" aria-label="Whitepaper language">
                {(['EN', 'PT'] as WpLang[]).map(l => (
                  <button key={l} type="button" onClick={() => setWpLang(l)} aria-pressed={wpLang === l} className={`px-4 py-2 text-[12px] font-bold ${wpLang === l ? 'bg-[#F7931A] text-black' : 'text-[#c9c9c6] hover:text-white'}`}>{l}</button>
                ))}
              </div>
              <span className="text-[10px] text-[#a8a8a5]">{wpLang === 'EN' ? 'English is the global version.' : 'Português é só para conferência do fundador.'}</span>
            </div>
          </div>

          <div className="mt-5 grid gap-4 lg:grid-cols-[260px_1fr] lg:items-start">
            <aside className="card overflow-hidden lg:sticky" style={{ top: 'calc(var(--safe-area-inset-top) + 58px)' }}>
              <div className="flex items-center gap-2 border-b border-[#262626] px-4 py-3"><BookOpen size={15} className="text-[#F7931A]" /><b className="text-[12px] tracking-wide">Contents</b><span className="ml-auto mono text-[10px] text-[#D6FF57]">v5</span></div>
              <nav className="p-2" aria-label="Whitepaper contents">
                {WP_SECTIONS.map((s, i) => (
                  <button key={s.id} onClick={() => scrollTo(`wp-${s.id}`)} className="flex w-full items-start gap-2 rounded-lg px-2 py-2 text-left text-[11px] hover:bg-white/5">
                    <span className="mono shrink-0 text-[#F7931A]">{String(i).padStart(2, '0')}</span>
                    <span className="min-w-0 [overflow-wrap:anywhere]">{wpLang === 'EN' ? s.enTitle : s.ptTitle}</span>
                  </button>
                ))}
              </nav>
              <div className="border-t border-[#262626] bg-[#0c0c0c] p-4 text-[10px] leading-relaxed text-[#a8a8a5]">
                <b className="text-white">How to read it</b><br />Start with the Abstract, then the formulas in section 4. If a rule is not in the whitepaper, do not assume it exists.
              </div>
            </aside>

            <div className="min-w-0 space-y-4">
              {WP_SECTIONS.map(s => (
                <article key={s.id} id={`wp-${s.id}`} className="card overflow-hidden">
                  <div className="border-b border-[#262626] px-4 py-4 sm:px-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-[19px] font-bold leading-tight sm:text-[22px]">{wpLang === 'EN' ? s.enTitle : s.ptTitle}</h3>
                      {s.tooltip && <Q id={s.tooltip} onOpen={setPop} />}
                    </div>
                  </div>
                  <div className="px-4 py-4 sm:px-6 sm:py-5">
                    {(wpLang === 'EN' ? s.en : s.pt).map((p, i) => <p key={i} className="mt-3 text-[13px] leading-relaxed text-[#d6d6d2] first:mt-0 [overflow-wrap:anywhere]">{p}</p>)}
                    {(wpLang === 'EN' ? s.bulletsEn : s.bulletsPt) && (
                      <ul className="mt-4 space-y-2">{(wpLang === 'EN' ? s.bulletsEn : s.bulletsPt)!.map(b => <li key={b} className="flex gap-2 text-[12px] text-[#c9c9c6]"><Check size={14} className="mt-0.5 shrink-0 text-[#D6FF57]" /><span className="[overflow-wrap:anywhere]">{b}</span></li>)}</ul>
                    )}
                    {s.formula && (
                      <div className="mt-4 rounded-xl border border-[#F7931A]/50 bg-[#F7931A]/[0.07] p-4">
                        <div className="mono text-[11px] font-bold leading-relaxed text-[#F7931A] [overflow-wrap:anywhere]">{s.formula}</div>
                        {(wpLang === 'EN' ? s.formulaNoteEn : s.formulaNotePt) && <p className="mt-2 text-[11px] text-[#c9c9c6]">{wpLang === 'EN' ? s.formulaNoteEn : s.formulaNotePt}</p>}
                      </div>
                    )}
                    {(wpLang === 'EN' ? s.quoteEn : s.quotePt) && (
                      <blockquote className="mt-4 border-l-2 border-[#D6FF57] pl-4 text-[14px] font-bold italic leading-relaxed text-[#D6FF57] [overflow-wrap:anywhere]">“{wpLang === 'EN' ? s.quoteEn : s.quotePt}”</blockquote>
                    )}
                  </div>
                </article>
              ))}
              <div className="flex flex-wrap gap-2">
                <button onClick={() => scrollTo('roadmap')} className="rounded-full bg-[#D6FF57] px-4 py-2.5 font-bold text-black">See what ships next → Roadmap</button>
                <button onClick={() => scrollTo('clube')} className="rounded-full border border-white/25 px-4 py-2.5 font-bold">Join ZER0 BLOCKCHAIN in BTC</button>
              </div>
            </div>
          </div>
        </section>

        <section id="roadmap" className="border-t border-[#262626] py-16 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="mono text-[10px] tracking-[0.2em] text-[#F7931A]">07 / ROADMAP • INTEGRATED TIMELINE</div>
              <h2 className="mt-1 text-[28px] font-bold leading-tight sm:text-[38px]">ROADMAP — From Showcase to Global Money</h2>
              <p className="mt-2 max-w-[760px] text-[12px] text-[#a8a8a5]">Every phase keeps the same promise: the rule is public before the money moves. Later phases replace old models instead of copying them.</p>
            </div>
            <span className="chip mono text-[11px] text-[#D6FF57]">BTC ONLY • ENGLISH • GLOBAL</span>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {ROADMAP.map(p => (
              <button key={p.id} onClick={() => scrollTo(p.id)} className="card p-3 text-left hover:border-[#F7931A]/60">
                <div className="flex items-center justify-between"><span className="text-[#F7931A]">{p.icon}</span><span className="mono text-[9px] font-bold text-[#D6FF57]">{p.status}</span></div>
                <div className="mt-2 mono text-[10px] text-[#a8a8a5]">{p.phase}</div>
                <div className="text-[13px] font-bold leading-tight">{p.titleEn}</div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#262626]"><div className="h-full rounded-full bg-gradient-to-r from-[#F7931A] to-[#D6FF57]" style={{ width: animated ? `${p.progress}%` : '0%' }} /></div>
                <div className="mt-1 mono text-[10px] text-[#a8a8a5]">{p.progress}%</div>
              </button>
            ))}
          </div>

          <div className="relative mt-8 space-y-6 before:absolute before:bottom-2 before:left-[19px] before:top-2 before:w-px before:bg-[#333] sm:before:left-[27px]">
            {ROADMAP.map(p => (
              <article key={p.id} id={p.id} className="card relative ml-10 overflow-hidden p-4 sm:ml-14 sm:p-5">
                <span className="absolute -left-10 top-5 flex h-8 w-8 items-center justify-center rounded-full border border-[#F7931A] bg-[#080808] text-[#F7931A] sm:-left-14 sm:h-10 sm:w-10">{p.icon}</span>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div><span className="mono text-[10px] tracking-[0.18em] text-[#F7931A]">{p.phase}</span><h3 className="mt-1 text-[20px] font-bold leading-tight">{p.titleEn}</h3></div>
                  <span className={`rounded-full px-3 py-1 mono text-[10px] font-bold ${p.status === 'DONE' ? 'bg-[#D6FF57] text-black' : p.status === 'NOW' ? 'bg-[#F7931A] text-black' : 'border border-[#555] text-[#c9c9c6]'}`}>{p.status} • {p.progress}%</span>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#262626]"><div className="h-full rounded-full bg-gradient-to-r from-[#F7931A] to-[#D6FF57] transition-all duration-1000" style={{ width: animated ? `${p.progress}%` : '0%' }} /></div>
                <div className="mt-4 grid gap-4 md:grid-cols-3">
                  <div><div className="flex items-center gap-1 text-[10px] font-bold tracking-widest text-[#a8a8a5]"><Rocket size={12} /> WHAT SHIPS</div><ul className="mt-2 space-y-1.5 text-[11px]">{p.ships.map(x => <li key={x} className="flex gap-2"><span className="text-[#D6FF57]">▸</span><span className="[overflow-wrap:anywhere]">{x}</span></li>)}</ul></div>
                  <div><div className="flex items-center gap-1 text-[10px] font-bold tracking-widest text-[#a8a8a5]"><Landmark size={12} /> WHY IT MATTERS</div><p className="mt-2 text-[11px] leading-relaxed text-[#c9c9c6] [overflow-wrap:anywhere]">{p.why}</p></div>
                  <div><div className="flex items-center gap-1 text-[10px] font-bold tracking-widest text-[#a8a8a5]"><Store size={12} /> HOW IT REPLACES THE OLD MODEL</div><p className="mt-2 text-[11px] leading-relaxed text-[#c9c9c6] [overflow-wrap:anywhere]">{p.replaces}</p></div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div className="card flex gap-3 p-4"><Cpu className="shrink-0 text-[#D6FF57]" /><div><b className="text-[12px]">Machines pay machines</b><p className="mt-1 text-[11px] text-[#a8a8a5]">AI agents and IoT devices settle tiny amounts without a card network.</p></div></div>
            <div className="card flex gap-3 p-4"><Store className="shrink-0 text-[#F7931A]" /><div><b className="text-[12px]">Shops accept ZER0</b><p className="mt-1 text-[11px] text-[#a8a8a5]">POS Vale Vivo brings the same locked-liquidity rule to everyday checkout.</p></div></div>
            <div className="card flex gap-3 p-4"><Globe2 className="shrink-0 text-[#D6FF57]" /><div><b className="text-[12px]">Public money, public proof</b><p className="mt-1 text-[11px] text-[#a8a8a5]">Governments and NGOs can use the same transparent settlement for visible funds.</p></div></div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#262626]">
        <div className="mx-auto max-w-[1180px] px-3 py-6 sm:px-5">
          <div className="grid gap-3 md:grid-cols-2">
            <section aria-label="Explorer - Footer" className="overflow-hidden rounded-xl border border-[#262626] bg-[#111]">
              <button type="button" onClick={() => setFooterExplorerOpen(v => !v)} aria-expanded={footerExplorerOpen} className="flex w-full flex-wrap items-center justify-between gap-2 px-4 py-3 text-left">
                <span className="flex items-center gap-2 text-[13px] font-bold">Explorer — Footer</span>
                <span className="flex items-center gap-2 mono text-[10px] text-[#a8a8a5]">SIMULATED • PREVIEW <ChevronDown size={14} className={footerExplorerOpen ? 'rotate-180' : ''} /></span>
              </button>
              {footerExplorerOpen && (
                <div className="border-t border-[#262626] p-3 sm:p-4">
                  <form onSubmit={(e) => { e.preventDefault(); setExplorerQuery(footerExplorerQuery); setExplorerOpen(true); }} className="flex flex-col gap-2 sm:flex-row">
                    <label htmlFor="footer-explorer-search" className="sr-only">Search by Block / Tx / Address / Token</label>
                    <input id="footer-explorer-search" type="text" value={footerExplorerQuery} onChange={e => setFooterExplorerQuery(e.target.value)} placeholder="Search by Block / Tx / Address / Token (simulated)" className="min-w-0 flex-1 rounded-lg border border-[#333] bg-[#0c0c0c] px-3 py-2.5 text-[12px] [overflow-wrap:anywhere]" />
                    <button type="submit" className="flex shrink-0 items-center justify-center gap-1 rounded-lg bg-[#F7931A] px-4 py-2.5 font-bold text-black"><Search size={14} /> Search</button>
                  </form>
                  <div className="mt-3 grid gap-3 sm:grid-cols-3">
                    <div className="rounded-xl border border-[#262626] bg-[#0c0c0c] p-3"><div className="flex items-center justify-between"><h3 className="text-[12px] font-bold">Latest Blocks</h3><span className="mono text-[10px] text-[#D6FF57]">LIVE</span></div><ul className="mt-2 space-y-2">{EXPLORER_BLOCKS.filter(b => !footerExplorerQuery.trim() || String(b.height).includes(footerExplorerQuery.trim()) || b.hash.toLowerCase().includes(footerExplorerQuery.trim().toLowerCase())).slice(0, 3).map(b => (<li key={b.height} className="border-b border-[#262626] pb-2 last:border-0 last:pb-0"><div className="flex justify-between gap-2"><b className="mono text-[12px]">#{b.height}</b><span className="mono text-[10px] text-[#a8a8a5]">{b.time}</span></div><div className="mono mt-0.5 text-[10px] text-[#a8a8a5] [overflow-wrap:anywhere]">{b.hash.slice(0, 16)}…</div><div className="mt-0.5 text-[10px] text-[#c9c9c6]">{b.txs} Txs</div></li>))}</ul></div>
                    <div className="rounded-xl border border-[#262626] bg-[#0c0c0c] p-3"><div className="flex items-center justify-between"><h3 className="text-[12px] font-bold">Latest Transactions</h3><span className="mono text-[10px] text-[#D6FF57]">LIVE</span></div><ul className="mt-2 space-y-2">{EXPLORER_TXS.filter(t => !footerExplorerQuery.trim() || t.id.toLowerCase().includes(footerExplorerQuery.trim().toLowerCase()) || t.type.toLowerCase().includes(footerExplorerQuery.trim().toLowerCase())).slice(0, 3).map(t => (<li key={t.id} className="border-b border-[#262626] pb-2 last:border-0 last:pb-0"><div className="mono text-[10px] text-[#a8a8a5] [overflow-wrap:anywhere]">{t.id.slice(0, 16)}…</div><div className="mt-0.5 flex justify-between gap-2"><b className="text-[12px]">{t.amount}</b><span className="text-[10px] text-[#c9c9c6]">{t.type}</span></div></li>))}</ul></div>
                    <div className="rounded-xl border border-[#262626] bg-[#0c0c0c] p-3"><div className="flex items-center justify-between"><h3 className="text-[12px] font-bold">Tokens</h3><span className="mono text-[10px] text-[#D6FF57]">LOCKED</span></div><ul className="mt-2 space-y-2">{EXPLORER_TOKENS.filter(t => !footerExplorerQuery.trim() || t.name.toLowerCase().includes(footerExplorerQuery.trim().toLowerCase())).slice(0, 3).map(t => (<li key={t.name} className="border-b border-[#262626] pb-2 last:border-0 last:pb-0"><div className="flex justify-between gap-2"><b className="text-[12px]">{t.name}</b><b className="text-[12px] text-[#D6FF57]">{t.price}</b></div><div className="mt-0.5 text-[10px] text-[#a8a8a5]">{t.locked} ZER0 locked</div></li>))}</ul></div>
                  </div>
                  <button onClick={() => { setExplorerQuery(footerExplorerQuery); setExplorerOpen(true); }} className="mt-4 flex w-full items-center justify-center gap-1 rounded-full bg-[#D6FF57] px-4 py-2.5 font-bold text-black sm:w-auto">Open Full Explorer <ArrowRight size={14} /></button>
                </div>
              )}
            </section>
            <section aria-label="Live Feed - Footer" className="overflow-hidden rounded-xl border border-[#262626] bg-[#111]">
              <button type="button" onClick={() => setFooterFeedOpen(v => !v)} aria-expanded={footerFeedOpen} className="flex w-full flex-wrap items-center justify-between gap-2 px-4 py-3 text-left">
                <span className="text-[13px] font-bold text-[#D6FF57]">Live Feed — Footer</span>
                <span className="flex items-center gap-2 mono text-[10px] text-[#a8a8a5]">SHOW ME THE MONEY • SIMULATED <ChevronDown size={14} className={footerFeedOpen ? 'rotate-180' : ''} /></span>
              </button>
              {footerFeedOpen && (
                <div className="border-t border-[#262626] px-3 py-2">
                  <div className="max-h-[132px] overflow-y-auto py-1">
                    <ul className="space-y-1.5 mono text-[11px]">{feed.map((item, i) => (<li key={`${item}-${i}`} className={`flex gap-2 ${i === 0 ? 'text-white' : 'text-[#a8a8a5]'}`}><span className="text-[#D6FF57]">▸</span><span className="[overflow-wrap:anywhere]">{item}</span><span className="ml-auto shrink-0 text-[#555]">{i === 0 ? 'NOW' : `${(i + 1) * 3}s ago`}</span></li>))}</ul>
                  </div>
                </div>
              )}
            </section>
          </div>
          <section id="security-secondary" aria-label="Security - Secondary" className="mt-3 overflow-hidden rounded-xl border border-[#262626] bg-[#111]">
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3">
              <div><h2 className="text-[14px] font-bold">Security - Secondary</h2><p className="mt-0.5 text-[11px] text-[#a8a8a5]">Proof for skeptics who scroll to the bottom. Collapsed by default.</p></div>
              <span className="mono text-[10px] text-[#a8a8a5]">SECONDARY • PROOF</span>
            </div>
            <div className="grid gap-3 border-t border-[#262626] p-3 sm:p-4 lg:grid-cols-2">
              <article className="card overflow-hidden">
                <div className="flex items-center justify-between gap-2 border-b border-[#262626] px-4 py-3">
                  <h3 className="flex items-center gap-2 text-[13px] font-bold">Quantum Score <Q id="quantum" onOpen={setPop} /></h3>
                  <button type="button" onClick={() => setQuantumOpen(v => !v)} aria-expanded={quantumOpen} className="flex items-center gap-1 rounded-full border border-white/20 px-3 py-1.5 text-[11px] font-bold">{quantumOpen ? 'Collapse' : 'Expand'} <ChevronDown size={14} className={quantumOpen ? 'rotate-180' : ''} /></button>
                </div>
                {quantumOpen && (
                  <div className="p-4">
                    <p className="text-[11px] text-[#a8a8a5]">01 / DIAGNOSIS — Paste a Bitcoin address and see a simulated exposure estimate. The calculation is illustrative.</p>
                    <div className="mt-4 space-y-4">
                      <div className="rounded-xl border border-[#262626] bg-[#0c0c0c] p-4">
                        <label htmlFor="btc" className="text-[11px] font-bold">Bitcoin address</label>
                        <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                          <input id="btc" type="text" value={addr} onChange={e => setAddr(e.target.value)} placeholder="bc1q… or 1… or 3…" className="min-w-0 flex-1 rounded-lg border border-[#333] bg-[#111] px-3 py-2.5 mono text-[12px] [overflow-wrap:anywhere]" />
                          <button onClick={calcScore} className="rounded-lg bg-[#F7931A] px-4 py-2.5 font-bold text-black">Calculate Score</button>
                        </div>
                        <div className="mt-4 flex items-center gap-3">
                          <div className="flex h-[74px] w-[74px] shrink-0 items-center justify-center rounded-full border-4" style={{ borderColor: scoreColor }}><span className="text-[22px] font-bold">{score ?? '—'}</span></div>
                          <div><div className="font-bold" style={{ color: scoreColor }}>{scoreLabel}</div><p className="mt-1 text-[11px] text-[#a8a8a5]">Simulated result, based on the format of the address you entered.</p></div>
                        </div>
                        <div className="mt-4 rounded-lg bg-[#111] p-3 text-[11px] leading-relaxed">
                          {score === null && 'Example: address starting with 1 or 3 → 42. Address bc1q → 68. No address → 0.'}
                          {score === 0 && 'No address, no diagnosis. Paste an address to calculate.'}
                          {score === 42 && 'Score 42 — High Risk. This format has exposed the public key in common uses.'}
                          {score === 68 && 'Score 68 — Medium. A bc1q address has lower exposure than legacy formats, but it is not immune to the quantum scenario.'}
                          {score === 74 && 'Score 74 — More protected than legacy formats. Still, migration is the structural defense.'}
                          {score === 55 && 'Score 55 — Format not recognized. Use a valid Bitcoin address to refine the diagnosis.'}
                        </div>
                        <button onClick={() => setPop('harvest')} className="mt-3 flex items-center gap-1 text-[11px] font-bold text-[#F7931A]">Why does this matter? <span className="qbtn">?</span></button>
                      </div>
                      <div className="overflow-hidden rounded-xl border border-[#262626]">
                        <div className="border-b border-[#262626] px-4 py-3 font-bold">Direct comparison</div>
                        <div className="overflow-x-auto"><table className="w-full min-w-[520px] text-left text-[11px]"><thead><tr className="text-[#a8a8a5]"><th className="px-4 py-3 font-medium">System</th><th className="px-3 py-3 font-medium">Signature</th><th className="px-3 py-3 font-medium">Posture</th></tr></thead><tbody>
                          <tr className="border-t border-[#262626]"><td className="px-4 py-3 font-bold">Bitcoin</td><td className="px-3 py-3">ECDSA only</td><td className="px-3 py-3 text-[#ff5c5c]">Exposed to the quantum scenario</td></tr>
                          <tr className="border-t border-[#262626] bg-[#F7931A]/[0.06]"><td className="px-4 py-3 font-bold text-[#F7931A]">ZER0</td><td className="px-3 py-3">ECDSA + ML-DSA-65</td><td className="px-3 py-3 text-[#D6FF57]">Born post-quantum</td></tr>
                          <tr className="border-t border-[#262626]"><td className="px-4 py-3 font-bold">Cloudflare</td><td className="px-3 py-3">ML-DSA</td><td className="px-3 py-3">Same standard adopted</td></tr>
                        </tbody></table></div>
                        <div className="p-4 text-[11px] text-[#a8a8a5]">The comparison focuses on the signature scheme. It is not a guarantee of absolute security.</div>
                      </div>
                    </div>
                  </div>
                )}
              </article>
              <article className="card overflow-hidden">
                <div className="flex items-center justify-between gap-2 border-b border-[#262626] px-4 py-3">
                  <h3 className="flex items-center gap-2 text-[13px] font-bold">Migration Kit <Q id="qbtc" onOpen={setPop} /></h3>
                  <button type="button" onClick={() => setMigrationOpen(v => !v)} aria-expanded={migrationOpen} className="flex items-center gap-1 rounded-full border border-white/20 px-3 py-1.5 text-[11px] font-bold">{migrationOpen ? 'Collapse' : 'Expand'} <ChevronDown size={14} className={migrationOpen ? 'rotate-180' : ''} /></button>
                </div>
                {migrationOpen && (
                  <div className="p-4">
                    <p className="text-[11px] text-[#a8a8a5]">05 / MIGRATION</p>
                    <div className="mt-4 grid gap-3">
                      <article className="rounded-xl border border-[#262626] bg-[#0c0c0c] p-4"><ShieldCheck className="text-[#D6FF57]" /><h4 className="mt-3 font-bold">For People</h4><p className="mt-2 text-[11px] text-[#a8a8a5]">Lock BTC, mint quantum qBTC.</p><button onClick={() => scrollTo('clube')} className="mt-4 flex items-center gap-1 text-[11px] font-bold text-[#F7931A]">Start migration <ArrowRight size={13} /></button></article>
                      <article className="rounded-xl border border-[#262626] bg-[#0c0c0c] p-4"><Building2 className="text-[#F7931A]" /><h4 className="mt-3 font-bold">For Companies</h4><p className="mt-2 text-[11px] text-[#a8a8a5]">Stamp contracts with ML-DSA-65 anchored on ZER0.</p><button onClick={() => scrollTo('clube')} className="mt-4 flex items-center gap-1 text-[11px] font-bold text-[#F7931A]">Stamp contract <ArrowRight size={13} /></button></article>
                      <article className="rounded-xl border border-[#262626] bg-[#0c0c0c] p-4"><Coins className="text-[#D6FF57]" /><h4 className="mt-3 font-bold">For Other Chains</h4><p className="mt-2 text-[11px] text-[#a8a8a5]">Quantum Shield by ZER0 seal.</p><button onClick={() => scrollTo('clube')} className="mt-4 flex items-center gap-1 text-[11px] font-bold text-[#F7931A]">Request seal <ArrowRight size={13} /></button></article>
                    </div>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#262626] bg-[#111] p-4">
                      <p className="text-[12px]"><b>Manifesto v5 LOCKED</b> <span className="text-[#a8a8a5]">— Public architecture, same rule for everyone.</span></p>
                      <button onClick={() => setShowFaq(v => !v)} className="flex items-center gap-1 rounded-full border border-white/20 px-3 py-2 font-bold">Read key points <ChevronDown size={14} className={showFaq ? 'rotate-180' : ''} /></button>
                    </div>
                    {showFaq && <div className="mt-2 rounded-xl border border-[#262626] bg-[#0c0c0c] p-4 text-[11px] leading-relaxed"><p>1. Liquidity locked at creation.</p><p>2. Same Shield for every token.</p><p>3. A 100% fee goes to Burn + LP, not to the team.</p><p>4. Participating means accepting the architecture.</p></div>}
                  </div>
                )}
              </article>
            </div>
          </section>
        </div>
        <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-4 px-3 py-6 sm:px-5">
          <div className="flex items-center gap-3"><LogoMark size={64} /><span className="leading-none"><b className="pixel zer0-wordmark block text-[13px] leading-tight">ZERØ BLOCKCHAIN</b><span className="mono mt-1 block text-[10px] text-[#D6FF57]">@zer0blockchain</span><span className="mono block text-[10px] text-[#a8a8a5]">ZER0 BLOCKCHAIN - Quantum Resistant Blockchain</span></span></div>
          <nav className="flex flex-wrap gap-4 text-[11px] font-semibold"><a href="#cause" className="hover:text-[#F7931A]">Cause</a><a href="#clube" className="hover:text-[#F7931A]">Club</a><a href="#fabrica" className="hover:text-[#F7931A]">Factory</a><a href="#anti-rug" className="hover:text-[#F7931A]">Anti-Rug</a><a href="#security-secondary" className="hover:text-[#F7931A]">Security</a><a href="#whitepaper" className="hover:text-[#F7931A]">Whitepaper</a><a href="#roadmap" className="hover:text-[#F7931A]">Roadmap</a></nav>
          <div className="max-w-[520px] text-left">
            <p className="mono text-[10px] text-[#a8a8a5]">Manifesto v5 LOCKED • Illustrative simulations • Bitcoin only</p>
            <p className="mt-1 text-[11px]">Official Club Treasury: <span className="mono font-bold text-white [overflow-wrap:anywhere]">{OFFICIAL_TREASURY_ADDRESS}</span> — <a href={`https://blockstream.info/address/${OFFICIAL_TREASURY_ADDRESS}`} target="_blank" rel="noopener" className="font-bold text-[#F7931A] underline">Verify on Blockstream Explorer</a></p>
            <p className="mt-1 text-[10px] font-bold text-[#ff5c5c]">This is the ONLY official address. Always verify it matches Sparrow Receive tab before sending. Never send to any other address claiming to be ZER0 Club.</p>
          </div>
        </div>
      </footer>

      <div aria-hidden="true" className="h-[68px]" />

      <nav aria-label="Bottom navigation" className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#262626] bg-[#080808]/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1180px] items-stretch justify-between px-1 sm:px-5">
          <button type="button" onClick={() => scrollTo('top')} className="flex min-w-0 flex-1 flex-col items-center gap-0.5 px-1 py-2 text-[10px] font-bold text-[#c9c9c6] hover:text-[#F7931A]"><Home size={18} /><span>Home</span></button>
          <button type="button" onClick={() => scrollTo('clube')} className="flex min-w-0 flex-1 flex-col items-center gap-0.5 px-1 py-2 text-[10px] font-bold text-[#c9c9c6] hover:text-[#F7931A]"><Users size={18} /><span>Club</span></button>
          <button type="button" onClick={() => { setExplorerQuery(''); setExplorerTab('blocks'); setExplorerOpen(true); }} className="flex min-w-0 flex-1 flex-col items-center gap-0.5 px-1 py-2 text-[10px] font-bold text-[#D6FF57]"><Search size={18} /><span>Explorer</span></button>
          <button type="button" onClick={() => scrollTo('whitepaper')} className="flex min-w-0 flex-1 flex-col items-center gap-0.5 px-1 py-2 text-[10px] font-bold text-[#c9c9c6] hover:text-[#F7931A]"><BookOpen size={18} /><span>Whitepaper</span></button>
          <button type="button" onClick={() => scrollTo('roadmap')} className="flex min-w-0 flex-1 flex-col items-center gap-0.5 px-1 py-2 text-[10px] font-bold text-[#c9c9c6] hover:text-[#F7931A]"><Rocket size={18} /><span>Roadmap</span></button>
          <button type="button" onClick={() => scrollTo('hub')} className="flex min-w-0 flex-1 flex-col items-center gap-0.5 px-1 py-2 text-[10px] font-bold text-[#c9c9c6] hover:text-[#F7931A]"><LayoutGrid size={18} /><span>Hub</span></button>
        </div>
      </nav>

      {freeOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 pt-[max(1rem,var(--safe-area-inset-top))] pb-6 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="Start Mining Free" onClick={() => setFreeOpen(false)}>
          <div className="min-h-full flex items-center justify-center px-3">
            <div className="w-full max-w-[520px] rounded-2xl border border-[#D6FF57]/50 bg-[#111] p-5 shadow-2xl" onClick={e => e.stopPropagation()}>
              <div className="flex items-start justify-between gap-3"><div><div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.18em] text-[#D6FF57]"><Smartphone size={15} /> FREE LIFETIME — GHOST MINER</div><h2 className="mt-2 text-[20px] font-bold leading-tight">Start Mining Free</h2><p className="mt-1 text-[11px] text-[#a8a8a5]">0 BTC. Forever free. No deposit. You earn by validating, not by inviting.</p></div><button onClick={() => setFreeOpen(false)} aria-label="Close free miner panel" className="rounded-full border border-[#333] p-1.5"><X size={15} /></button></div>
              <label htmlFor="free-name" className="mt-4 block text-[11px] font-bold">Name</label>
              <input id="free-name" type="text" value={freeName} onChange={e => setFreeName(e.target.value)} placeholder="Your name" className="mt-1 w-full rounded-lg border border-[#333] bg-[#0c0c0c] px-3 py-2.5 text-[12px] [overflow-wrap:anywhere]" />
              <label htmlFor="free-email" className="mt-3 block text-[11px] font-bold">Email</label>
              <input id="free-email" type="text" value={freeEmail} onChange={e => setFreeEmail(e.target.value)} placeholder="you@example.com" className="mt-1 w-full rounded-lg border border-[#333] bg-[#0c0c0c] px-3 py-2.5 text-[12px] [overflow-wrap:anywhere]" />
              <label htmlFor="free-referral" className="mt-3 block text-[11px] font-bold">Referral code (optional)</label>
              <input id="free-referral" type="text" value={freeReferral} onChange={e => setFreeReferral(e.target.value)} placeholder="ZER0-XXXX-0000" className="mt-1 w-full rounded-lg border border-[#333] bg-[#0c0c0c] px-3 py-2.5 mono text-[12px] [overflow-wrap:anywhere]" />
              <div className="mt-3 rounded-lg bg-[#0c0c0c] p-3 text-[11px]">Base Vault Power <b className="text-[#D6FF57]">1x</b> • Daily check-in boost • Explorer + Community access.</div>
              <button onClick={saveFreeMiner} disabled={freeBusy} className="mt-4 w-full rounded-full bg-[#D6FF57] py-3 font-bold text-black disabled:opacity-40">{freeBusy ? 'Starting…' : 'Start Mining Free'}</button>
              {freeStatus && <p className="mt-2 text-[11px] text-[#c9c9c6]">{freeStatus}</p>}
              <button onClick={() => setFreeOpen(false)} className="mt-2 w-full text-[11px] font-bold text-[#a8a8a5] underline">Close</button>
            </div>
          </div>
        </div>
      )}

      {pop && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 pt-[max(1rem,var(--safe-area-inset-top))] pb-6 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={POP[pop]?.title} onClick={() => setPop(null)}>
          <div className="min-h-full flex items-center justify-center px-3">
            <div className="w-full max-w-[520px] rounded-2xl border border-[#333] bg-[#111] p-5 shadow-2xl" onClick={e => e.stopPropagation()}>
              <div className="flex items-start justify-between gap-3"><h2 className="text-[16px] font-bold">{POP[pop]?.title}</h2><button onClick={() => setPop(null)} aria-label="Close" className="rounded-full border border-[#333] p-1.5"><X size={15} /></button></div>
              {POP[pop]?.body.map((p, i) => <p key={i} className="mt-3 text-[12px] leading-relaxed text-[#c9c9c6]">{p}</p>)}
              <button onClick={() => setPop(null)} className="mt-5 w-full rounded-full bg-[#F7931A] py-2.5 font-bold text-black">Got it</button>
            </div>
          </div>
        </div>
      )}

      {payTier && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 pt-[max(1rem,var(--safe-area-inset-top))] pb-6 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={`Pay in Bitcoin — ${payTier.name}`} onClick={() => setPayTier(null)}>
          <div className="min-h-full flex items-center justify-center px-3">
            <div className="w-full max-w-[680px] overflow-hidden rounded-2xl border border-[#F7931A]/50 bg-[#111] shadow-2xl" onClick={e => e.stopPropagation()}>
              <div className="flex items-start justify-between gap-3 border-b border-[#262626] p-4 sm:p-5">
                <div>
                  <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.18em] text-[#F7931A]"><Bitcoin size={15} /> PAY IN BITCOIN <span className="rounded-full border border-[#D6FF57]/50 px-2 py-0.5 text-[9px] text-[#D6FF57]">REAL BTC CAPTURE • ZERO-COST</span></div>
                  <h2 className="mt-2 text-[20px] font-bold leading-tight">{payTier.name}</h2>
                  <p className="mt-1 text-[11px] text-[#a8a8a5]">Onchain Bitcoin only. No banks. No cards. Direct to the owner&apos;s self-custody wallet.</p>
                </div>
                <button onClick={() => setPayTier(null)} aria-label="Close payment panel" className="rounded-full border border-[#333] p-1.5"><X size={15} /></button>
              </div>

              {!paymentId ? (
                <div className="p-4 sm:p-5">
                  <p className="text-[12px] text-[#c9c9c6]">Step 1 — Tell us who you are. We generate a Payment ID and a unique amount so your payment can be identified.</p>
                  <label htmlFor="join-name" className="mt-4 block text-[11px] font-bold">Name</label>
                  <input id="join-name" type="text" value={joinName} onChange={e => setJoinName(e.target.value)} placeholder="Your name" className="mt-1 w-full rounded-lg border border-[#333] bg-[#0c0c0c] px-3 py-2.5 text-[12px] [overflow-wrap:anywhere]" />
                  <label htmlFor="join-email" className="mt-3 block text-[11px] font-bold">Email</label>
                  <input id="join-email" type="text" value={joinEmail} onChange={e => setJoinEmail(e.target.value)} placeholder="you@example.com" className="mt-1 w-full rounded-lg border border-[#333] bg-[#0c0c0c] px-3 py-2.5 text-[12px] [overflow-wrap:anywhere]" />
                  <div className="mt-3 rounded-lg bg-[#0c0c0c] p-3 text-[11px]"><b>Tier:</b> {payTier.name} — <b>{fmtBtc(payTier.btc)} BTC</b> ({fmtSats(payTier.btc)} sats) {payTier.cadence}. <br /><span className="text-[#a8a8a5]">Your exact amount will be base + Payment ID suffix in sats. Example: Founder 0.01 + 4821 sats = 0.01004821 BTC.</span></div>
                  <div className="mt-3 rounded-lg border border-[#F7931A]/50 bg-[#F7931A]/[0.06] p-3 text-[11px]">
                    <p>Official Club Treasury: <span className="mono font-bold text-white [overflow-wrap:anywhere]">{OFFICIAL_TREASURY_ADDRESS}</span> — <a href={`https://blockstream.info/address/${OFFICIAL_TREASURY_ADDRESS}`} target="_blank" rel="noopener" className="font-bold text-[#F7931A] underline">Verify on Blockstream Explorer</a></p>
                    <p className="mt-1 font-bold text-[#ff5c5c]">This is the ONLY official address. Always verify it matches Sparrow Receive tab before sending. Never send to any other address claiming to be ZER0 Club.</p>
                  </div>
                  {!ownerAddress && <p className="mt-2 text-[11px] text-[#ff5c5c]">Owner receiving address not published yet. The owner must save it first (add ?admin=1 to the URL).</p>}
                  <button onClick={startPayment} className="mt-4 w-full rounded-full bg-[#F7931A] py-3 font-bold text-black">Generate Payment ID &amp; Exact Amount</button>
                  {payStatus && <p className="mt-2 text-[11px] text-[#c9c9c6]">{payStatus}</p>}
                </div>
              ) : (
                <div className="p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="chip mono text-[11px]">Payment ID: <b className="text-[#D6FF57]">{paymentId}</b></span>
                    <span className="flex items-center gap-1 mono text-[11px]"><Timer size={13} className="text-[#F7931A]" /> {expired ? <b className="text-[#ff5c5c]">EXPIRED</b> : <b>{remainingLabel}</b>} <span className="text-[#a8a8a5]">left</span></span>
                  </div>
                  <div className="mt-3 rounded-lg border border-[#F7931A]/50 bg-[#F7931A]/[0.06] p-3 text-[11px]">
                    <p>Official Club Treasury: <span className="mono font-bold text-white [overflow-wrap:anywhere]">{OFFICIAL_TREASURY_ADDRESS}</span> — <a href={`https://blockstream.info/address/${OFFICIAL_TREASURY_ADDRESS}`} target="_blank" rel="noopener" className="font-bold text-[#F7931A] underline">Verify on Blockstream Explorer</a></p>
                    <p className="mt-1 font-bold text-[#ff5c5c]">This is the ONLY official address. Always verify it matches Sparrow Receive tab before sending. Never send to any other address claiming to be ZER0 Club.</p>
                    <p className="mt-1 text-[#a8a8a5]">Check Payment and manual TXID check validate against this address only.</p>
                  </div>
                  {expired && <div className="mt-3 flex flex-wrap gap-2"><button onClick={regeneratePayment} className="rounded-full bg-[#F7931A] px-4 py-2 font-bold text-black">Generate new Payment ID</button><p className="text-[11px] text-[#a8a8a5]">Send only the new exact amount.</p></div>}

                  <div className="mt-4 grid gap-4 sm:grid-cols-[1fr_1.15fr]">
                    <div className="rounded-xl border border-[#262626] bg-[#0c0c0c] p-4 text-center">
                      <canvas ref={qrRef} className="mx-auto h-auto w-[160px] max-w-full rounded-lg bg-white p-2" aria-label={`QR code for payment ${paymentId}`} />
                      <p className="mt-2 flex items-center justify-center gap-1 text-[10px] text-[#a8a8a5]"><QrCode size={12} /> QR pattern for the BIP21 payment</p>
                      <p className="mt-1 text-[10px] text-[#a8a8a5]">If your wallet cannot read it, use Copy Address + Copy Amount below.</p>
                      <div className="mt-3 grid grid-cols-2 gap-2 text-left text-[10px]">
                        <div className="rounded-lg bg-[#111] p-2"><div className="text-[#a8a8a5]">Network fee</div><b>Paid by sender</b><div className="text-[#a8a8a5]">Wallet decides</div></div>
                        <div className="rounded-lg bg-[#111] p-2"><div className="text-[#a8a8a5]">Confirmations needed</div><b className="text-[#D6FF57]">3 / 3</b><div className="text-[#a8a8a5]">Check on Explorer</div></div>
                      </div>
                    </div>

                    <div>
                      <div className="rounded-xl bg-[#F7931A] p-4 text-black"><div className="text-[10px] font-bold tracking-widest">PAY EXACTLY — UNIQUE AMOUNT</div><div className="mt-1 text-[24px] font-bold leading-none">{exactAmount.toFixed(8)} BTC</div><div className="mono mt-1 text-[11px] font-bold">{fmtSats(exactAmount)} sats • {payTier.name}</div><div className="mt-1 text-[10px]">Base {fmtBtc(payTier.btc)} BTC + {paymentSuffix} sats (Payment ID suffix) = your identifier.</div></div>
                      <label htmlFor="pay-address-real" className="mt-3 block text-[10px] font-bold text-[#a8a8a5]">BTC RECEIVING ADDRESS — OWNER SELF-CUSTODY</label>
                      <div className="mt-1 flex gap-2">
                        <input id="pay-address-real" ref={addrInputRef} readOnly value={ownerAddress} onFocus={e => e.currentTarget.select()} className="min-w-0 flex-1 rounded-lg border border-[#333] bg-[#0c0c0c] px-3 py-2.5 mono text-[11px] [overflow-wrap:anywhere]" />
                        <button onClick={() => copyFromInput(addrInputRef, 'Address')} className="flex shrink-0 items-center gap-1 rounded-lg border border-[#555] px-3 py-2 text-[11px] font-bold"><Copy size={13} /> Copy Address</button>
                      </div>
                      <label htmlFor="pay-amount-real" className="mt-3 block text-[10px] font-bold text-[#a8a8a5]">EXACT AMOUNT (BTC)</label>
                      <div className="mt-1 flex gap-2">
                        <input id="pay-amount-real" ref={amtInputRef} readOnly value={exactAmount.toFixed(8)} onFocus={e => e.currentTarget.select()} className="min-w-0 flex-1 rounded-lg border border-[#333] bg-[#0c0c0c] px-3 py-2.5 mono text-[11px]" />
                        <button onClick={() => copyFromInput(amtInputRef, 'Amount')} className="flex shrink-0 items-center gap-1 rounded-lg border border-[#555] px-3 py-2 text-[11px] font-bold"><Copy size={13} /> Copy Amount</button>
                      </div>
                      {bip21 && <p className="mt-2 text-[10px] text-[#a8a8a5] [overflow-wrap:anywhere]">BIP21: <span className="mono text-[#c9c9c6]">{bip21}</span></p>}
                      <a href={bip21 || '#'} className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-[#F7931A]">Open in Bitcoin wallet (BIP21) <ExternalLink size={12} /></a>
                    </div>
                  </div>

                  <div className="mt-4 rounded-lg border border-[#262626] bg-[#0c0c0c] p-3 text-[11px] leading-relaxed">
                    <b>How verification works — zero-cost, no intermediary:</b>
                    <ol className="mt-1 list-decimal space-y-1 pl-4 text-[#c9c9c6]"><li>Send the exact unique amount to the address above.</li><li>Open Blockstream Explorer and check amount, address and confirmations: Waiting → Detected in Mempool (0 conf) → 1/3 → 2/3 → 3/3 Confirmed.</li><li>Paste your TXID below, tick the confirmation, and save your spot. If Blockstream is offline, paste your TXID to verify manually — the TXID is still your proof.</li></ol>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    <a href={`https://blockstream.info/address/${ownerAddress}`} target="_blank" rel="noopener" className="inline-flex items-center gap-1 rounded-full border border-[#D6FF57]/60 px-4 py-2 text-[11px] font-bold text-[#D6FF57]">Verify on Blockstream Explorer <ExternalLink size={12} /></a>
                    <button onClick={checkPayment} className="rounded-full bg-[#F7931A] px-4 py-2 font-bold text-black">I Sent — Check Payment</button>
                  </div>

                  <label htmlFor="txid-input" className="mt-4 block text-[11px] font-bold">Paste your TXID to verify manually</label>
                  <input id="txid-input" type="text" value={txid} onChange={e => handleTxid(e.target.value)} placeholder="64-character transaction ID…" className="mt-1 w-full rounded-lg border border-[#333] bg-[#0c0c0c] px-3 py-2.5 mono text-[11px] [overflow-wrap:anywhere]" />
                  {txidOk && ownerAddress && <a href={`https://blockstream.info/tx/${txid.trim().toLowerCase()}`} target="_blank" rel="noopener" className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold text-[#F7931A]">Open this TXID on Blockstream Explorer <ExternalLink size={12} /></a>}

                  <label className="mt-3 flex cursor-pointer items-start gap-2 text-[11px]"><input type="checkbox" checked={confirmedOnExplorer} onChange={e => setConfirmedOnExplorer(e.target.checked)} className="mt-0.5" /><span>I confirmed on Blockstream Explorer: amount = {exactAmount.toFixed(8)} BTC, address matches, and 3 confirmations.</span></label>

                  <button onClick={saveAssociate} disabled={payBusy || !txidOk || !confirmedOnExplorer} className="mt-3 w-full rounded-full bg-[#D6FF57] py-3 font-bold text-black disabled:opacity-40">{payBusy ? 'Saving…' : 'Save Spot — Access Unlocked'}</button>
                  {copyMsg && <p className="mt-2 text-[11px] text-[#D6FF57]">{copyMsg}</p>}
                  {payStatus && <p className="mt-2 text-[11px] text-[#c9c9c6]">{payStatus}</p>}
                  <button onClick={regeneratePayment} className="mt-2 text-[11px] font-bold text-[#a8a8a5] underline">Generate a different Payment ID</button>
                </div>
              )}

              <div className="border-t border-[#262626] p-4 text-[11px] leading-relaxed text-[#a8a8a5]">
                <Wallet size={13} className="mr-1 inline text-[#F7931A]" /> 100% crypto. No banks. No cards. Zero-cost infrastructure. We only spend what we honestly earn from the project. Capturing continues after launch. Only Founders are limited to 100.
              </div>
            </div>
          </div>
        </div>
      )}

      {explorerOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/90 pt-[max(1rem,var(--safe-area-inset-top))] pb-6 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="ZER0 Explorer full view" onClick={() => setExplorerOpen(false)}>
          <div className="min-h-full flex items-start justify-center px-3 sm:items-center">
            <div className="w-full max-w-[1080px] overflow-hidden rounded-2xl border border-[#333] bg-[#111] shadow-2xl" onClick={e => e.stopPropagation()}>
              <div className="flex items-start justify-between gap-3 border-b border-[#262626] p-4 sm:p-5">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.18em] text-[#F7931A]"><Layers size={15} /> ZER0 EXPLORER — LIVE CHAIN</div>
                  <h2 className="mt-2 text-[20px] font-bold leading-tight">Full Explorer</h2>
                  <p className="mt-1 text-[11px] text-[#a8a8a5]">Same logic as Blockstream Explorer for Bitcoin, but with Shield + Ghost + Vault built-in. Simulated data.</p>
                </div>
                <button onClick={() => setExplorerOpen(false)} aria-label="Close Explorer" className="shrink-0 rounded-full border border-[#333] p-2 hover:border-[#F7931A]"><X size={16} /></button>
              </div>

              <div className="p-4 sm:p-5">
                <form onSubmit={(e) => { e.preventDefault(); setExplorerTab('blocks'); }} className="flex flex-col gap-2 sm:flex-row">
                  <label htmlFor="explorer-full-search" className="sr-only">Search by Block / Tx / Address / Token</label>
                  <input id="explorer-full-search" type="text" value={explorerQuery} onChange={e => setExplorerQuery(e.target.value)} placeholder="Search by Block / Tx / Address / Token (simulated)" className="min-w-0 flex-1 rounded-lg border border-[#333] bg-[#0c0c0c] px-3 py-2.5 text-[12px] [overflow-wrap:anywhere]" />
                  <button type="submit" className="flex shrink-0 items-center justify-center gap-1 rounded-lg bg-[#F7931A] px-4 py-2.5 font-bold text-black"><Search size={14} /> Search</button>
                </form>

                <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Explorer sections">
                  {([['blocks', 'Blocks'], ['transactions', 'Transactions'], ['tokens', 'Tokens'], ['addresses', 'Address Lookup'], ['rich', 'Rich List']] as const).map(([id, label]) => (
                    <button key={id} type="button" role="tab" aria-selected={explorerTab === id} onClick={() => setExplorerTab(id)} className={`rounded-full px-3 py-2 text-[11px] font-bold ${explorerTab === id ? 'bg-[#D6FF57] text-black' : 'border border-[#333] text-[#c9c9c6] hover:border-[#F7931A]'}`}>{label}</button>
                  ))}
                </div>

                {explorerTab === 'blocks' && (
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full min-w-[560px] text-left text-[11px]"><thead><tr className="text-[#a8a8a5]"><th className="px-3 py-2 font-medium">Height</th><th className="px-3 py-2 font-medium">Hash</th><th className="px-3 py-2 font-medium">Txs</th><th className="px-3 py-2 font-medium">Time</th><th className="px-3 py-2 font-medium">Reward</th></tr></thead><tbody>
                      {EXPLORER_BLOCKS.filter(b => !explorerQuery.trim() || String(b.height).includes(explorerQuery.trim()) || b.hash.toLowerCase().includes(explorerQuery.trim().toLowerCase())).map(b => (
                        <tr key={b.height} className="border-t border-[#262626]"><td className="px-3 py-2.5 font-bold">#{b.height}</td><td className="px-3 py-2.5 mono [overflow-wrap:anywhere]">{b.hash.slice(0, 18)}…</td><td className="px-3 py-2.5">{b.txs}</td><td className="px-3 py-2.5 text-[#a8a8a5]">{b.time}</td><td className="px-3 py-2.5 text-[#D6FF57]">{b.reward}</td></tr>
                      ))}
                    </tbody></table>
                    {EXPLORER_BLOCKS.filter(b => !explorerQuery.trim() || String(b.height).includes(explorerQuery.trim()) || b.hash.toLowerCase().includes(explorerQuery.trim().toLowerCase())).length === 0 && <p className="mt-3 text-[11px] text-[#a8a8a5]">No blocks match that search.</p>}
                  </div>
                )}

                {explorerTab === 'transactions' && (
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full min-w-[560px] text-left text-[11px]"><thead><tr className="text-[#a8a8a5]"><th className="px-3 py-2 font-medium">TxID</th><th className="px-3 py-2 font-medium">Amount</th><th className="px-3 py-2 font-medium">Type</th><th className="px-3 py-2 font-medium">Shield fee</th></tr></thead><tbody>
                      {EXPLORER_TXS.filter(t => !explorerQuery.trim() || t.id.toLowerCase().includes(explorerQuery.trim().toLowerCase()) || t.type.toLowerCase().includes(explorerQuery.trim().toLowerCase())).map(t => (
                        <tr key={t.id} className="border-t border-[#262626]"><td className="px-3 py-2.5 mono [overflow-wrap:anywhere]">{t.id.slice(0, 18)}…</td><td className="px-3 py-2.5 font-bold">{t.amount}</td><td className="px-3 py-2.5">{t.type}</td><td className="px-3 py-2.5 text-[#F7931A]">{t.shield}</td></tr>
                      ))}
                    </tbody></table>
                    {EXPLORER_TXS.filter(t => !explorerQuery.trim() || t.id.toLowerCase().includes(explorerQuery.trim().toLowerCase()) || t.type.toLowerCase().includes(explorerQuery.trim().toLowerCase())).length === 0 && <p className="mt-3 text-[11px] text-[#a8a8a5]">No transactions match that search.</p>}
                  </div>
                )}

                {explorerTab === 'tokens' && (
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full min-w-[520px] text-left text-[11px]"><thead><tr className="text-[#a8a8a5]"><th className="px-3 py-2 font-medium">Token</th><th className="px-3 py-2 font-medium">Locked ZER0</th><th className="px-3 py-2 font-medium">Price</th><th className="px-3 py-2 font-medium">Supply</th></tr></thead><tbody>
                      {EXPLORER_TOKENS.filter(t => !explorerQuery.trim() || t.name.toLowerCase().includes(explorerQuery.trim().toLowerCase())).map(t => (
                        <tr key={t.name} className="border-t border-[#262626]"><td className="px-3 py-2.5 font-bold">{t.name}</td><td className="px-3 py-2.5">{t.locked} ZER0</td><td className="px-3 py-2.5 text-[#D6FF57]">{t.price}</td><td className="px-3 py-2.5">{t.supply}</td>
                        </tr>
                      ))}
                    </tbody></table>
                    {EXPLORER_TOKENS.filter(t => !explorerQuery.trim() || t.name.toLowerCase().includes(explorerQuery.trim().toLowerCase())).length === 0 && <p className="mt-3 text-[11px] text-[#a8a8a5]">No tokens match that search.</p>}
                  </div>
                )}

                {explorerTab === 'addresses' && (
                  <div className="mt-4">
                    <label htmlFor="explorer-address" className="text-[11px] font-bold">Address lookup (simulated)</label>
                    <input id="explorer-address" type="text" value={explorerAddress} onChange={e => setExplorerAddress(e.target.value)} placeholder="Paste a Bitcoin / ZER0 address…" className="mt-1 w-full rounded-lg border border-[#333] bg-[#0c0c0c] px-3 py-2.5 mono text-[12px] [overflow-wrap:anywhere]" />
                    {explorerAddress.trim() ? (
                      <div className="mt-3 rounded-xl border border-[#262626] bg-[#0c0c0c] p-4">
                        <p className="mono text-[11px] text-white [overflow-wrap:anywhere]">{explorerAddress.trim()}</p>
                        <div className="mt-3 grid grid-cols-2 gap-3 text-[11px] sm:grid-cols-4">
                          <div><div className="text-[#a8a8a5]">Balance</div><b>{explorerAddress.trim() === OFFICIAL_TREASURY_ADDRESS ? '412,480' : '12,480'} ZER0</b></div>
                          <div><div className="text-[#a8a8a5]">Transactions</div><b>{explorerAddress.trim() === OFFICIAL_TREASURY_ADDRESS ? '1,284' : '42'}</b></div>
                          <div><div className="text-[#a8a8a5]">Vault Power</div><b>2.0x</b></div>
                          <div><div className="text-[#a8a8a5]">Shield</div><b className="text-[#D6FF57]">Active</b></div>
                        </div>
                        <p className="mt-3 text-[11px] text-[#a8a8a5]">Simulated lookup. The Club Treasury address above is the only official treasury address.</p>
                      </div>
                    ) : (
                      <p className="mt-3 text-[11px] text-[#a8a8a5]">Paste an address to see its simulated balance, transactions and Vault Power.</p>
                    )}
                    <div className="mt-3 rounded-xl border border-[#F7931A]/40 bg-[#F7931A]/[0.06] p-3 text-[11px]">Official Club Treasury: <span className="mono font-bold text-white [overflow-wrap:anywhere]">{OFFICIAL_TREASURY_ADDRESS}</span></div>
                  </div>
                )}

                {explorerTab === 'rich' && (
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full min-w-[560px] text-left text-[11px]"><thead><tr className="text-[#a8a8a5]"><th className="px-3 py-2 font-medium">Rank</th><th className="px-3 py-2 font-medium">Address</th><th className="px-3 py-2 font-medium">Label</th><th className="px-3 py-2 font-medium">Balance</th></tr></thead><tbody>
                      {EXPLORER_RICH.map(r => (
                        <tr key={r.rank} className="border-t border-[#262626]"><td className="px-3 py-2.5 font-bold">#{r.rank}</td><td className="px-3 py-2.5 mono [overflow-wrap:anywhere]">{r.address.slice(0, 18)}…</td><td className="px-3 py-2.5">{r.label}</td><td className="px-3 py-2.5 font-bold text-[#D6FF57]">{r.balance}</td></tr>
                      ))}
                    </tbody></table>
                    <p className="mt-3 text-[11px] text-[#a8a8a5]">Simulated rich list. Liquidity for Factory tokens stays locked at creation.</p>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#262626] p-4">
                <p className="text-[11px] text-[#a8a8a5]">You are still on the landing page. Close to return.</p>
                <button onClick={() => setExplorerOpen(false)} className="rounded-full bg-[#F7931A] px-4 py-2 font-bold text-black">Close Explorer</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
