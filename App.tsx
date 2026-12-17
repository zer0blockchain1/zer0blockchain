import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight, BookOpen, Building2, CheckCircle2, ChevronDown, Coins, Cpu,
  Factory, FileText, Flame, Globe, GraduationCap, Landmark, Layers, Lock,
  Pickaxe, QrCode, ScanSearch, Shield, ShieldCheck, ShoppingBag, Smartphone,
  Sparkles, Store, Users, Vault, Wallet, Zap,
} from 'lucide-react'

/* ZER0 BLOCKCHAIN — homepage v2 (Dec 2026)
   One integrated financial ecosystem: chain + tools + products that work
   together out of the box, with the least possible migration friction.
   Pre-launch and honest about it: simulation today, real products today,
   testnet/mainnet targets conditioned on audit. No return promises. */

const ORANGE = '#F7931A'
const GUMROAD = 'https://zer0blockchain.gumroad.com/l/be-your-own-bank'

const NAV = [
  ['Ecosystem', '#ecosystem'], ['Live today', '#live'], ['Technology', '#tech'],
  ['Tokenomics', '#tokenomics'], ['Roadmap', '#roadmap'], ['Whitepaper', '#whitepaper'], ['Open Audit', '#audit'], ['FAQ', '#faq'],
] as const

const SOCIALS = [
  ['Instagram', 'https://instagram.com/zer0blockchain', '@zer0blockchain'],
  ['Threads', 'https://threads.net/@zer0blockchain', '@zer0blockchain'],
  ['X', 'https://x.com/zer0blockchain1', '@zer0blockchain1'],
  ['Reddit', 'https://reddit.com/user/zer0blockchain1', 'u/zer0blockchain1'],
] as const

function Logo({ size = 42 }: { size?: number }) {
  const [ok, setOk] = useState(true)
  if (!ok) {
    return (
      <div aria-label="ZER0" style={{ width: size, height: size, borderRadius: 12, background: '#111', border: `1px solid ${ORANGE}`, display: 'grid', placeItems: 'center', fontWeight: 900, color: ORANGE, flexShrink: 0 }}>Z0</div>
    )
  }
  return <img src="/logo.png" alt="ZER0 logo" onError={() => setOk(false)} style={{ width: size, height: size, borderRadius: 12, objectFit: 'cover', display: 'block', flexShrink: 0 }} />
}

const card: React.CSSProperties = { background: '#0B0B0B', border: '1px solid #222', borderRadius: 18, padding: 20 }
const h2: React.CSSProperties = { fontSize: 34, lineHeight: 1.1, fontWeight: 900, margin: '10px 0 12px' }
const lede: React.CSSProperties = { color: '#bbb', lineHeight: 1.7, fontSize: 16, maxWidth: 780 }
const kicker: React.CSSProperties = { fontSize: 11, letterSpacing: 2.5, color: ORANGE, fontWeight: 800, textTransform: 'uppercase' }
const btn: React.CSSProperties = { display: 'inline-flex', alignItems: 'center', gap: 8, background: ORANGE, color: '#000', border: 0, borderRadius: 12, padding: '13px 20px', fontWeight: 900, textDecoration: 'none', cursor: 'pointer', fontSize: 15 }
const btnGhost: React.CSSProperties = { ...btn, background: '#111', color: '#fff', border: '1px solid #333' }
const grid = (min: number): React.CSSProperties => ({ display: 'grid', gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))`, gap: 14 })

function Section({ id, kick, title, children }: { id: string; kick: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} style={{ padding: '56px 0 8px', scrollMarginTop: 84 }}>
      <div style={kicker}>{kick}</div>
      <h2 style={h2}>{title}</h2>
      {children}
    </section>
  )
}

function Pill({ children }: { children: React.ReactNode }) {
  return <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, border: '1px solid #333', background: '#111', borderRadius: 999, padding: '6px 12px', fontSize: 12.5, color: '#ddd' }}>{children}</span>
}

export default function App() {
  // AntiDump Shield simulator (continuous rule from the master dossier)
  const [drop, setDrop] = useState(1.5)
  const [sell, setSell] = useState(1000)
  const shieldFee = drop < 1 ? 0 : Math.min(100, drop * 10)
  const shieldBurn = (sell * shieldFee) / 100

  // Vault Power simulator
  const [locked, setLocked] = useState(1000)
  const vaultPower = Math.min(10, 1 + Math.sqrt(Math.max(0, locked) / 1000))

  // Ghost Mining simulation
  const [mining, setMining] = useState(false)
  const [fragments, setFragments] = useState(0)
  const timer = useRef<number | null>(null)
  useEffect(() => {
    if (mining) timer.current = window.setInterval(() => setFragments(f => f + 2), 1000)
    else if (timer.current) clearInterval(timer.current)
    return () => { if (timer.current) clearInterval(timer.current) }
  }, [mining])

  const [openFaq, setOpenFaq] = useState(0)

  return (
    <div style={{ background: '#000', color: '#fff', minHeight: '100vh', fontFamily: 'Inter, system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif' }}>
      {/* HEADER */}
      <header style={{ position: 'sticky', top: 0, zIndex: 30, background: 'rgba(0,0,0,0.92)', backdropFilter: 'blur(8px)', borderBottom: '1px solid #1c1c1c' }}>
        <div style={{ maxWidth: 1160, margin: '0 auto', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap', justifyContent: 'space-between' }}>
          <a href="#top" style={{ display: 'flex', alignItems: 'center', gap: 11, color: '#fff', textDecoration: 'none' }}>
            <Logo />
            <span>
              <span style={{ display: 'block', fontWeight: 900, fontSize: 19, lineHeight: 1 }}>ZER<span style={{ color: ORANGE }}>0</span> BLOCKCHAIN</span>
              <span style={{ display: 'block', fontSize: 11, color: '#999', marginTop: 3 }}>The blockchain you mine from your phone</span>
            </span>
          </a>
          <nav style={{ display: 'flex', gap: 16, flexWrap: 'wrap', fontSize: 13.5, fontWeight: 600 }}>
            {NAV.map(([label, href]) => <a key={href} href={href} style={{ color: '#ddd', textDecoration: 'none' }}>{label}</a>)}
          </nav>
          <a href="/tools" style={{ ...btn, padding: '10px 16px', fontSize: 13.5 }}>Free Score <ArrowRight size={15} /></a>
        </div>
      </header>

      <main id="top" style={{ maxWidth: 1160, margin: '0 auto', padding: '0 16px 70px' }}>
        {/* HERO */}
        <section style={{ textAlign: 'center', padding: '64px 0 30px' }}>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Pill><span style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e', display: 'inline-block' }} /> Pre-launch — building in public</Pill>
            <Pill>Testnet target · Jan 20, 2027</Pill>
            <Pill>Mainnet + real mining · Feb 28, 2027</Pill>
          </div>
          <div style={{ letterSpacing: '0.35em', fontSize: 13, fontWeight: 800, color: ORANGE, marginTop: 30 }}>
            BE YOUR OWN BANK ECOSYSTEM
          </div>
          <h1 style={{ fontSize: 'clamp(38px, 6.5vw, 68px)', lineHeight: 1.04, fontWeight: 900, margin: '18px auto 18px', maxWidth: 900 }}>
            Stop renting your money.<br /><span style={{ color: ORANGE }}>Be your own bank.</span>
          </h1>
          <p style={{ ...lede, margin: '0 auto', fontSize: 18 }}>
            ZER0 is one integrated financial ecosystem: a quantum-resistant blockchain with the wallet,
            the exchange, the vault, the tools and the education built in — designed to work together
            out of the box, for people and businesses, with almost no migration friction.
            And you mine it from your phone.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginTop: 30 }}>
            <a href="/tools" style={btn}><ScanSearch size={17} /> Check your free Quantum Score</a>
            <a href="#ecosystem" style={btnGhost}>Explore the ecosystem</a>
          </div>
          <p style={{ fontSize: 12.5, color: '#888', marginTop: 16 }}>
            ZER0, with a zero. Independent project. Not affiliated with LayerZero/ZRO.
            We will never ask for your seed phrase.
          </p>
          <div style={{ ...grid(200), marginTop: 44, textAlign: 'left' }}>
            {[
              ['Quantum-resistant', 'Hybrid ECDSA + ML-DSA-65 signatures from day one — not a future upgrade.'],
              ['Mine from your phone', 'Ghost Mining validates fragments while your phone charges. No rigs, no farms.'],
              ['Anti-rug by architecture', 'AntiDump Shield, locked liquidity and fees you see before you sell.'],
              ['Everything integrated', 'Wallet, DEX, Vault, Factory, tools and community — one system, one account.'],
            ].map(([t, d]) => (
              <div key={t} style={card}>
                <div style={{ fontWeight: 800, fontSize: 16 }}>{t}</div>
                <div style={{ color: '#aaa', fontSize: 13.5, lineHeight: 1.6, marginTop: 7 }}>{d}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ECOSYSTEM */}
        <Section id="ecosystem" kick="The ecosystem" title="Everything financial, integrated by us.">
          <p style={lede}>
            Most blockchains hand you a chain and leave you to assemble the rest. ZER0 is built the other way:
            like a great device and its operating system, every piece is designed to fit the others.
            Anything financial in your day — saving, paying, charging, selling, investing, running a business —
            should plug into ZER0 with ready-to-use solutions and the smallest possible change to how you already work.
          </p>
          <div style={{ ...grid(250), marginTop: 26 }}>
            {[
              { icon: <Layers size={22} />, t: 'ZER0 Chain', d: 'The quantum-resistant base layer. Near-zero gas covered by the paymaster, self-custody accounts with spending limits and guardian recovery.', s: 'Testnet Jan 2027' },
              { icon: <Wallet size={22} />, t: 'ZEROBANX — Smart Wallet', d: 'A bank without a bank, for anyone with a cell phone. Vault-native accounts: no infinite approvals, 24h cooldown on large withdrawals.', s: 'In development' },
              { icon: <GraduationCap size={22} />, t: 'ZER0BTC — Education', d: 'Learn self-custody before you need it: courses, workbooks and tools that turn bank clients into owners of their bank.', s: 'Live today' },
              { icon: <Store size={22} />, t: 'Native DEX', d: 'Exchange built into the chain itself — ZER0/USDT first, liquidity locked forever, every trade protected by the AntiDump Shield.', s: 'With mainnet' },
              { icon: <Factory size={22} />, t: 'Token & NFT Factory', d: 'Create tokens and NFTs inside ZER0, paired against ZER0, inheriting the Shield by default. No third-party listing games.', s: 'With mainnet' },
              { icon: <Vault size={22} />, t: 'Vault', d: 'Your treasury with rules you set: lock to grow Vault Power, unlock instantly, guardian release if something goes wrong.', s: 'With mainnet' },
              { icon: <Users size={22} />, t: 'The Clube', d: 'The supporting community — not the blockchain, not a company. No owner, no CEO. People building and funding in public.', s: 'Open now' },
              { icon: <Building2 size={22} />, t: 'For businesses', d: 'Point of sale, charging, treasury and customer payments that settle on ZER0 — integrated, ready to use, minimal migration.', s: 'Roadmap' },
            ].map(x => (
              <div key={x.t} style={card}>
                <div style={{ color: ORANGE }}>{x.icon}</div>
                <div style={{ fontWeight: 800, fontSize: 16.5, marginTop: 10 }}>{x.t}</div>
                <div style={{ color: '#aaa', fontSize: 13.5, lineHeight: 1.65, marginTop: 7 }}>{x.d}</div>
                <div style={{ marginTop: 12 }}><Pill>{x.s}</Pill></div>
              </div>
            ))}
          </div>
          <div style={{ ...card, marginTop: 14, borderColor: '#333', display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ maxWidth: 760 }}>
              <div style={{ fontWeight: 800, fontSize: 17 }}>Designed to disappear into your day.</div>
              <div style={{ color: '#aaa', fontSize: 14, lineHeight: 1.65, marginTop: 6 }}>
                The goal is not to make you learn a new financial life. It is to make the financial life you already have —
                personal or business — run on rails you own: same habits, same phone, radically different ownership.
              </div>
            </div>
            <Landmark size={40} color={ORANGE} />
          </div>
        </Section>

        {/* LIVE TODAY */}
        <Section id="live" kick="Live today" title="Real products, delivered now.">
          <p style={lede}>
            The chain is pre-launch and simulated until the node is live — we say that plainly.
            But the tools and education are real, today, and they fund the chain in public.
            No token sale, no mining boost for sale, no return promises. Ever.
          </p>
          <div style={{ ...grid(290), marginTop: 26 }}>
            <div style={{ ...card, borderColor: ORANGE }}>
              <ScanSearch size={24} color={ORANGE} />
              <div style={{ fontWeight: 800, fontSize: 18, marginTop: 10 }}>Quantum Score + Anti-Rug Score</div>
              <p style={{ color: '#aaa', fontSize: 14, lineHeight: 1.65 }}>
                Two free tools. Measure how ready your custody is for the quantum era, and spot the classic
                rug signals before you buy. Runs in your browser — never asks for your address, seed or password.
              </p>
              <a href="/tools" style={btn}>Run the free score <ArrowRight size={15} /></a>
            </div>
            <div style={card}>
              <BookOpen size={24} color={ORANGE} />
              <div style={{ fontWeight: 800, fontSize: 18, marginTop: 10 }}>Be Your Own Bank — Workbook</div>
              <p style={{ color: '#aaa', fontSize: 14, lineHeight: 1.65 }}>
                The Self-Custody OS Workbook: 24 pages of worksheets to map your money, test your backup,
                leave an exchange safely and spot a rug in 10 minutes. US$29, delivered today, 14-day refund.
              </p>
              <a href={GUMROAD} target="_blank" rel="noreferrer" style={btnGhost}>Get the workbook <ArrowRight size={15} /></a>
            </div>
            <div style={card}>
              <Globe size={24} color={ORANGE} />
              <div style={{ fontWeight: 800, fontSize: 18, marginTop: 10 }}>Official links & community</div>
              <p style={{ color: '#aaa', fontSize: 14, lineHeight: 1.65 }}>
                One page with every official channel — the only place to trust links from.
                If it is not on /links, it is not us.
              </p>
              <a href="/links" style={btnGhost}>Open official links <ArrowRight size={15} /></a>
            </div>
          </div>
        </Section>

        {/* TECHNOLOGY */}
        <Section id="tech" kick="Technology" title="A chain built for what broke before.">
          <p style={lede}>
            Rugs, fake liquidity, illusory yields, hacked contracts, banks freezing money that was never theirs —
            and now the quantum threat on top. ZER0's architecture answers each one by design, not by policy.
          </p>
          <div style={{ ...grid(260), marginTop: 26 }}>
            {[
              { icon: <ShieldCheck size={22} />, t: 'Hybrid quantum-resistant signatures', d: 'ECDSA + ML-DSA-65 together: compatible today, resistant to quantum attacks tomorrow. A migration kit guides existing holders across.' },
              { icon: <Smartphone size={22} />, t: 'Ghost Mining', d: 'Your phone validates fragments while charging (~2 frag/sec, ~0.2% battery). Ordinary computers join too (~5 frag/sec, capped per device). 1 device = 1 miner.' },
              { icon: <Shield size={22} />, t: 'AntiDump Shield', d: 'Continuous and transparent: below a 1% drop in 24h, zero fee. At or above it, fee = drop × 10, capped at 100% — burned and added to liquidity. You see the exact fee before you sell.' },
              { icon: <Lock size={22} />, t: 'Vault-native accounts', d: 'No infinite approvals. Spending limits, 24h cooldown on large withdrawals, guardian release. Self-custody with seatbelts.' },
              { icon: <Coins size={22} />, t: 'Near-zero gas', d: 'The paymaster, funded from treasury allocation, covers gas so everyday use feels like an app — not a toll road.' },
              { icon: <Cpu size={22} />, t: 'Honest status', d: 'Specification and internal testnet in progress. Consensus parameters and final stack are being finalized and will be published — not marketed before they exist.' },
            ].map(x => (
              <div key={x.t} style={card}>
                <div style={{ color: ORANGE }}>{x.icon}</div>
                <div style={{ fontWeight: 800, fontSize: 16, marginTop: 10 }}>{x.t}</div>
                <div style={{ color: '#aaa', fontSize: 13.5, lineHeight: 1.65, marginTop: 7 }}>{x.d}</div>
              </div>
            ))}
          </div>

          {/* SIMULATORS */}
          <div style={{ ...grid(320), marginTop: 14 }}>
            <div style={card}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', fontWeight: 800 }}><Flame size={18} color={ORANGE} /> Try the AntiDump Shield</div>
              <p style={{ color: '#aaa', fontSize: 13.5, lineHeight: 1.6 }}>Simulation of the published rule. Applies to swaps, not transfers. Liquidity locked forever.</p>
              <label style={{ fontSize: 12, color: '#999' }}>Price drop in 24h: <b style={{ color: '#fff' }}>{drop.toFixed(1)}%</b></label>
              <input type="range" min={0} max={12} step={0.1} value={drop} onChange={e => setDrop(parseFloat(e.target.value))} style={{ width: '100%', accentColor: ORANGE }} />
              <label style={{ fontSize: 12, color: '#999' }}>You sell (ZER0)</label>
              <input type="number" value={sell} onChange={e => setSell(parseFloat(e.target.value) || 0)} style={{ width: '100%', background: '#111', color: '#fff', border: '1px solid #333', borderRadius: 10, padding: '10px 12px', marginTop: 6 }} />
              <div style={{ marginTop: 14, background: '#111', border: '1px dashed #444', borderRadius: 12, padding: 14, fontSize: 14, lineHeight: 1.9 }}>
                <div>Shield fee: <b style={{ color: ORANGE }}>{shieldFee.toFixed(1)}%</b></div>
                <div>Burned + to liquidity: <b>{shieldBurn.toFixed(2)} ZER0</b></div>
                <div>You receive value on: <b>{(sell - shieldBurn).toFixed(2)} ZER0</b></div>
                <div style={{ fontSize: 12, color: '#888' }}>Shown before you confirm. No surprises after.</div>
              </div>
            </div>
            <div style={card}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', fontWeight: 800 }}><Vault size={18} color={ORANGE} /> Vault Power</div>
              <p style={{ color: '#aaa', fontSize: 13.5, lineHeight: 1.6 }}>Locking ZER0 in your Vault grows your mining power: 1 + √(locked / 1000), capped at 10x. Unlock instantly — power falls instantly.</p>
              <label style={{ fontSize: 12, color: '#999' }}>Locked ZER0</label>
              <input type="number" value={locked} onChange={e => setLocked(parseFloat(e.target.value) || 0)} style={{ width: '100%', background: '#111', color: '#fff', border: '1px solid #333', borderRadius: 10, padding: '10px 12px', marginTop: 6 }} />
              <div style={{ textAlign: 'center', marginTop: 18 }}>
                <div style={{ fontSize: 40, fontWeight: 900, color: ORANGE }}>{vaultPower.toFixed(2)}x</div>
                <div style={{ fontSize: 12, color: '#999' }}>mining power multiplier (simulation)</div>
              </div>
            </div>
            <div style={card}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', fontWeight: 800 }}><Pickaxe size={18} color={ORANGE} /> Ghost Mining (simulated)</div>
              <p style={{ color: '#aaa', fontSize: 13.5, lineHeight: 1.6 }}>Base reward 0.001 ZER0 per validated fragment, before multipliers. Real mining starts at mainnet — this is a preview of the rhythm.</p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 14, textAlign: 'center' }}>
                <div style={{ background: '#111', borderRadius: 12, padding: 14 }}><div style={{ fontSize: 11, color: '#888' }}>FRAGMENTS</div><div style={{ fontSize: 24, fontWeight: 900 }}>{fragments}</div></div>
                <div style={{ background: '#111', borderRadius: 12, padding: 14 }}><div style={{ fontSize: 11, color: '#888' }}>SIMULATED</div><div style={{ fontSize: 24, fontWeight: 900, color: ORANGE }}>{(fragments * 0.001).toFixed(3)}</div></div>
              </div>
              <button onClick={() => setMining(!mining)} style={{ ...btn, width: '100%', justifyContent: 'center', marginTop: 14, ...(mining ? { background: '#111', color: '#fff', border: '1px solid #333' } : {}) }}>
                <Zap size={16} /> {mining ? 'Stop simulation' : 'Start simulation'}
              </button>
            </div>
          </div>
        </Section>

        {/* TOKENOMICS */}
        <Section id="tokenomics" kick="Tokenomics" title="Simple, published, no insider games.">
          <div style={{ ...grid(230), marginTop: 8 }}>
            {[
              ['1,000,000,000', 'Total supply of ZER0. 1 ZER0 = 1,000,000 uzer0.'],
              ['70%', 'Faucet & validation — distributed by mining and validating, not allocated to insiders.'],
              ['30%', 'Treasury & paymaster — funds development in public and covers near-zero gas.'],
              ['0.001 ZER0', 'Base reward per validated mining fragment, before Vault Power and referral multipliers.'],
            ].map(([big, d]) => (
              <div key={big} style={card}>
                <div style={{ fontSize: 27, fontWeight: 900, color: ORANGE }}>{big}</div>
                <div style={{ color: '#aaa', fontSize: 13.5, lineHeight: 1.65, marginTop: 7 }}>{d}</div>
              </div>
            ))}
          </div>
          <div style={{ ...card, marginTop: 14 }}>
            <div style={{ fontWeight: 800 }}>What we will not do</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 10, marginTop: 12, color: '#bbb', fontSize: 14, lineHeight: 1.6 }}>
              {[
                'No token pre-sale and no paid mining advantage — mining is equal for everyone.',
                'No third-party exchange listing plan — trading lives on the native DEX, under the Shield.',
                'No APR, yield or return promises. Mining rewards are mining rewards.',
                'No silent changes — emission curve details will be published when finalized, before mainnet.',
              ].map(t => (
                <div key={t} style={{ display: 'flex', gap: 9 }}><CheckCircle2 size={17} color={ORANGE} style={{ flexShrink: 0, marginTop: 2 }} /><span>{t}</span></div>
              ))}
            </div>
          </div>
        </Section>

        {/* ROADMAP */}
        <Section id="roadmap" kick="Roadmap" title="Dates with a delay rule, not hype.">
          <p style={lede}>Targets are conditioned on audit. If an audit finds a critical issue, we announce at least 14 days ahead with a new date. No silent delay — that rule is part of the product.</p>
          <div style={{ marginTop: 26, display: 'grid', gap: 12 }}>
            {[
              ['Now', 'Tools & education live', 'Quantum Score, Anti-Rug Score and the Be Your Own Bank workbook are live and funding development in public. Specification and internal testnet in progress.', true],
              ['Jan 20, 2027', 'Public testnet', 'Ghost Mining, Vault and Shield in the open. Break it, report it, shape it — before real value is at stake.', false],
              ['Before mainnet', 'Audit & freeze', 'Independent audit of the chain and cryptography. Findings published. Code frozen after fixes.', false],
              ['Feb 28, 2027', 'Mainnet + real mining', 'The chain goes live. Phones and ordinary computers mine for real. Native DEX and Factory open under the Shield.', false],
              ['After mainnet', 'Ecosystem expansion', 'ZEROBANX smart wallet, business tools (point of sale, charging, treasury), and integrations that bring everyday finance onto ZER0.', false],
            ].map(([when, t, d, live]) => (
              <div key={t as string} style={{ ...card, display: 'flex', gap: 18, flexWrap: 'wrap', alignItems: 'flex-start', ...(live ? { borderColor: ORANGE } : {}) }}>
                <div style={{ minWidth: 150 }}>
                  <div style={{ fontWeight: 900, color: live ? ORANGE : '#fff' }}>{when}</div>
                  {live ? <div style={{ fontSize: 11, color: '#7CFFB2', fontWeight: 800, letterSpacing: 1.5, marginTop: 4 }}>● LIVE</div> : null}
                </div>
                <div style={{ flex: 1, minWidth: 260 }}>
                  <div style={{ fontWeight: 800, fontSize: 16.5 }}>{t}</div>
                  <div style={{ color: '#aaa', fontSize: 14, lineHeight: 1.65, marginTop: 5 }}>{d}</div>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* WHITEPAPER */}
        <Section id="whitepaper" kick="Whitepaper" title="The short version, in the open.">
          <div style={{ ...card, lineHeight: 1.75, color: '#ccc', fontSize: 15 }}>
            <p><b style={{ color: '#fff' }}>Problem.</b> Crypto promised ownership and delivered new intermediaries: rugs, fake liquidity, illusory yields, hacked contracts — while banks kept control of money that was never theirs. On top of that, quantum computing threatens the signatures securing today's chains.</p>
            <p><b style={{ color: '#fff' }}>Answer.</b> ZER0 is an integrated financial ecosystem on a quantum-resistant chain: hybrid ECDSA + ML-DSA-65 signatures, Ghost Mining from phones and ordinary computers, an AntiDump Shield that makes dumps burn instead of profit, Vault-native accounts with spending limits and guardian recovery, a native DEX with liquidity locked forever, and Token/NFT factories whose creations inherit the Shield.</p>
            <p><b style={{ color: '#fff' }}>Distribution.</b> 1 billion ZER0: 70% to faucet and validation — earned by mining, like Bitcoin in the early days, before the hardware war — and 30% to a transparent treasury and paymaster covering near-zero gas. Base reward 0.001 ZER0 per validated fragment. Vault Power (1 + √(locked/1000), cap 10x) rewards commitment without selling advantage: anyone can lock, anyone can unlock instantly.</p>
            <p><b style={{ color: '#fff' }}>Principles.</b> No company, no owner, no CEO — the Clube is the supporting community. Zero-cost building: spend only what the project earns honestly. Transparency live: fees visible before you sell, status honest before mainnet, delays announced 14 days ahead.</p>
            <p style={{ marginBottom: 0 }}><b style={{ color: '#fff' }}>Status.</b> Pre-launch. Tools and education are live today; the chain is simulated until the node is live. Public testnet target Jan 20, 2027; mainnet and real mining target Feb 28, 2027, conditioned on audit. Consensus parameters, final stack and emission curve will be published when finalized — this page will be updated, not quietly rewritten.</p>
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 16 }}>
            <a href="/tools" style={btn}><FileText size={16} /> Try the free tools</a>
            <a href="/links" style={btnGhost}>All official links</a>
          </div>
        </Section>

        {/* OPEN AUDIT */}
        <Section id="audit" kick="Open Audit, Always On" title="Security as a public process, not a purchased stamp.">
          <p style={lede}>Bitcoin never bought an audit seal. It built a community that reviews — open code, public discussion, massive automated testing, and fifteen years of exposure. We are building ours from day one, with adversarial AIs and paid hunters added on top. Our code is open, our tests are public, our security reports are public, and we pay in ZER0 whoever finds a flaw — permanently, not just at launch.</p>
          <p style={{ marginTop: 18 }}>
            <a href="https://github.com/zer0blockchain1/zer0-chain" target="_blank" rel="noreferrer" style={{ display: 'inline-block', background: ORANGE, color: '#000', fontWeight: 900, padding: '12px 20px', borderRadius: 999, textDecoration: 'none' }}>Read the code on GitHub →</a>
            <span style={{ color: '#aaa', fontSize: 13.5, marginLeft: 12 }}>Reference chain, tests and audit round #1 — public, Apache-2.0.</span>
          </p>
          <div style={{ ...grid(210), marginTop: 26 }}>
            {[
              ['1 · Open code', 'Public repository, open license, every relevant change explained in the open. No module merges without tests. Security decisions are recorded publicly.'],
              ['2 · Automated testing', 'Unit tests per module, property-based invariants the machine tries to break, continuous fuzzing of transactions and parsers, and economic simulations under extreme scenarios.'],
              ['3 · Multi-AI adversarial review', 'Different AI models in different roles: one writes, one reviews, one attacks as an adversary, one checks the math. Attack prompts run on every relevant change, and every report is published.'],
              ['4 · Public testnet, break it', 'The public testnet opens with named break-it challenges per module — drain the test Vault, break the Shield cap. Every finding becomes a permanent regression test.'],
              ['5 · Permanent bug bounty', 'A continuous program, not a one-off campaign. Responsible disclosure, public hunter ranking, and credit in every report.'],
            ].map(([t, d]) => (
              <div key={t} style={card}>
                <ShieldCheck size={20} color={ORANGE} />
                <div style={{ fontWeight: 800, fontSize: 16, marginTop: 10 }}>{t}</div>
                <div style={{ color: '#aaa', fontSize: 13.5, lineHeight: 1.65, marginTop: 7 }}>{d}</div>
              </div>
            ))}
          </div>
          <div style={{ ...card, marginTop: 14 }}>
            <div style={{ fontWeight: 800, fontSize: 16 }}>Bug bounty — paid in ZER0, forever</div>
            <div style={{ ...grid(200), marginTop: 14 }}>
              {[
                ['Critical', 'up to 250,000 ZER0', 'Steal funds, mint beyond supply, break the Shield at scale.'],
                ['High', 'up to 50,000 ZER0', 'Freeze other people\u2019s funds, manipulate emission or the DEX for profit.'],
                ['Medium', 'up to 10,000 ZER0', 'Denial of service, data leak, partial bypass.'],
                ['Low', 'up to 2,000 ZER0', 'Bugs without direct financial impact, plus public recognition.'],
              ].map(([sev, amt, ex]) => (
                <div key={sev} style={{ border: '1px solid #222', borderRadius: 14, padding: 14 }}>
                  <div style={{ fontWeight: 800, color: ORANGE }}>{sev}</div>
                  <div style={{ fontWeight: 900, fontSize: 17, marginTop: 4 }}>{amt}</div>
                  <div style={{ color: '#aaa', fontSize: 13, lineHeight: 1.6, marginTop: 6 }}>{ex}</div>
                </div>
              ))}
            </div>
            <p style={{ color: '#aaa', fontSize: 13.5, lineHeight: 1.7, margin: '14px 0 0' }}>Rewards come from a dedicated reserve of up to 5,000,000 ZER0 — 0.5% of supply, inside the 30% treasury — plus future recycling of DEX and Shield fees. The supply cap never moves: if the reserve runs out, the program pauses publicly instead of minting new coins. Report privately first, we fix within an embargo window of up to 90 days, then publish the finding with your credit.</p>
          </div>
          <div style={{ ...grid(300), marginTop: 14 }}>
            <div style={card}>
              <div style={{ fontWeight: 800, fontSize: 16 }}>Public go / no-go criteria</div>
              <div style={{ color: '#aaa', fontSize: 14, lineHeight: 1.75, marginTop: 8 }}>
                <p style={{ margin: '0 0 10px' }}><b style={{ color: '#fff' }}>Testnet opens</b> only with tests green, zero critical findings open, and security reports published.</p>
                <p style={{ margin: '0 0 10px' }}><b style={{ color: '#fff' }}>Mainnet opens</b> only after at least 21 days of public testnet with no critical finding open, the bounty operating, and a second multi-AI round on the frozen code.</p>
                <p style={{ margin: 0 }}><b style={{ color: '#fff' }}>If we miss a criterion,</b> we delay and announce at least 14 days ahead with a new date. No silent delay, no launching on doubt.</p>
              </div>
            </div>
            <div style={card}>
              <div style={{ fontWeight: 800, fontSize: 16 }}>Honest limits</div>
              <div style={{ color: '#aaa', fontSize: 14, lineHeight: 1.75, marginTop: 8 }}>
                <p style={{ margin: '0 0 10px' }}>We will never call ZER0 hack-proof or 100% safe. Open audit lowers risk; it does not erase it. We show what was tested, what was found, and what was fixed.</p>
                <p style={{ margin: '0 0 10px' }}>For post-quantum signatures we use established cryptography libraries, not home-grown crypto, until specialized human review says otherwise.</p>
                <p style={{ margin: 0 }}>A paid human audit joins later, funded by revenue, as an extra layer — not as a toll booth before we are allowed to exist.</p>
              </div>
            </div>
          </div>
        </Section>

        {/* MANIFESTO */}
        <Section id="manifesto" kick="Manifesto" title="Why ZER0 exists.">
          <div style={{ ...card, lineHeight: 1.8, color: '#ccc', fontSize: 15.5 }}>
            <p>I met Bitcoin in 2016. Since then I have lived rugs, losses, holding too long, selling too early, hacked contracts, fake liquidity and illusory yields. I have also lived banks and governments controlling money that was never theirs.</p>
            <p>ZER0 exists to solve those problems — plus the quantum threat — with one integrated ecosystem for wealth, abundance, freedom and self-custody. Tools people and businesses can actually use every day, built by us, fitting together, with almost no friction to adopt.</p>
            <p style={{ color: ORANGE, fontWeight: 800, marginBottom: 0 }}>We build for the long term. Transparency live, nothing hidden. ZER0, with a zero.</p>
          </div>
        </Section>

        {/* FAQ */}
        <Section id="faq" kick="FAQ" title="Straight answers.">
          <div style={{ marginTop: 8 }}>
            {[
              ['Is ZER0 live?', 'The tools and education are live today. The blockchain is pre-launch and simulated until the node is live: public testnet target Jan 20, 2027, mainnet and real mining target Feb 28, 2027, both conditioned on audit. If we must delay, we announce 14 days ahead with a new date.'],
              ['How do I mine ZER0?', 'With Ghost Mining: your phone validates fragments while charging (~2/sec), and ordinary computers can join (~5/sec, capped per device). Base reward is 0.001 ZER0 per fragment. Real mining starts at mainnet; until then, simulations only — anyone selling you "early mining" is not us.'],
              ['Is this affiliated with LayerZero or ZRO?', 'No. ZER0 — with a zero — is an independent project. Not affiliated with LayerZero/ZRO. Always check links on our official /links page.'],
              ['What makes it quantum-resistant?', 'Hybrid signatures: ECDSA (today\u2019s standard) plus ML-DSA-65 (post-quantum) together, from day one. The free Quantum Score helps you measure your own custody readiness — it never asks for your address, seed or password.'],
              ['How does the AntiDump Shield work?', 'On swaps, if the 24h drop is below 1%, the fee is zero. At or above 1%, fee = drop × 10, capped at 100%, burned and added to liquidity. The exact fee is shown before you confirm. Liquidity is locked forever, so the classic rug pull has nowhere to go.'],
              ['Can I buy ZER0 or a mining boost?', 'No — and that is deliberate. There is no token pre-sale and no paid mining advantage. What you can buy today is education and tools delivered now, like the Be Your Own Bank workbook. Mining will be equal for everyone.'],
              ['Where will ZER0 trade?', 'On its native DEX, under the Shield — we do not plan third-party exchange listings. Tokens and NFTs created in the Factory also live inside ZER0 and inherit its protections.'],
              ['Who runs ZER0?', 'No company, no owner, no CEO. The Clube is the supporting community. Development is funded in public by real products, at zero cost until revenue — spending only what the project earns honestly.'],
            ].map(([q, a], i) => (
              <div key={q} style={{ borderTop: '1px solid #222' }}>
                <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} style={{ width: '100%', background: 'transparent', border: 0, color: '#fff', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, padding: '17px 2px', fontSize: 16, fontWeight: 750, textAlign: 'left' }}>
                  {q}
                  <ChevronDown size={18} color={ORANGE} style={{ transform: openFaq === i ? 'rotate(180deg)' : 'none', transition: 'transform .2s', flexShrink: 0 }} />
                </button>
                {openFaq === i && <p style={{ color: '#bbb', lineHeight: 1.75, fontSize: 14.5, margin: '0 0 18px', maxWidth: 860 }}>{a}</p>}
              </div>
            ))}
          </div>
        </Section>

        {/* CTA */}
        <section style={{ marginTop: 64, ...card, borderColor: ORANGE, textAlign: 'center', padding: '44px 22px', background: 'radial-gradient(600px 260px at 50% 0%, rgba(247,147,26,0.16), #0B0B0B 70%)' }}>
          <Sparkles size={28} color={ORANGE} />
          <h2 style={{ ...h2, marginTop: 14 }}>Start where you are. Own where you stand.</h2>
          <p style={{ ...lede, margin: '0 auto' }}>Measure your quantum readiness free, learn self-custody with the workbook, and follow the chain being built in public.</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginTop: 24 }}>
            <a href="/tools" style={btn}>Free Quantum Score</a>
            <a href={GUMROAD} target="_blank" rel="noreferrer" style={btnGhost}><ShoppingBag size={16} /> Be Your Own Bank — US$29</a>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer style={{ borderTop: '1px solid #1c1c1c', background: '#050505' }}>
        <div style={{ maxWidth: 1160, margin: '0 auto', padding: '38px 16px 30px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 26 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Logo size={34} />
              <b>ZER<span style={{ color: ORANGE }}>0</span> BLOCKCHAIN</b>
            </div>
            <p style={{ color: '#999', fontSize: 13, lineHeight: 1.65 }}>
              ZER0 — the blockchain you mine from your phone.<br />
              ZER0, with a zero. Independent project.<br />
              Not affiliated with LayerZero/ZRO.
            </p>
          </div>
          <div>
            <b style={{ fontSize: 13, letterSpacing: 1.5 }}>PRODUCTS</b>
            <div style={{ display: 'grid', gap: 8, marginTop: 12, fontSize: 14 }}>
              <a href="/tools" style={{ color: '#ccc', textDecoration: 'none' }}>Quantum + Anti-Rug Score (free)</a>
              <a href={GUMROAD} target="_blank" rel="noreferrer" style={{ color: '#ccc', textDecoration: 'none' }}>Be Your Own Bank Workbook</a>
              <a href="/links" style={{ color: '#ccc', textDecoration: 'none' }}>Official links</a>
            </div>
          </div>
          <div>
            <b style={{ fontSize: 13, letterSpacing: 1.5 }}>COMMUNITY</b>
            <div style={{ display: 'grid', gap: 8, marginTop: 12, fontSize: 14 }}>
              {SOCIALS.map(([name, url, handle]) => (
                <a key={name} href={url} target="_blank" rel="noreferrer" style={{ color: '#ccc', textDecoration: 'none' }}>{name} · {handle}</a>
              ))}
            </div>
          </div>
          <div>
            <b style={{ fontSize: 13, letterSpacing: 1.5 }}>LAUNCH</b>
            <div style={{ color: '#ccc', fontSize: 14, lineHeight: 1.9, marginTop: 12 }}>
              Testnet target · Jan 20, 2027<br />
              Mainnet + real mining · Feb 28, 2027<br />
              <span style={{ color: '#888', fontSize: 12.5 }}>Conditioned on audit. Delays announced 14 days ahead.</span>
            </div>
          </div>
        </div>
        <div style={{ borderTop: '1px solid #161616', padding: '18px 16px 26px', textAlign: 'center', color: '#777', fontSize: 12, lineHeight: 1.7, maxWidth: 900, margin: '0 auto' }}>
          <QrCode size={14} style={{ verticalAlign: -2 }} /> We will never ask for your seed phrase, password or private keys. Educational content only — not financial advice.
          Nothing here promises token allocation, mining advantage, yield or returns. Pre-launch: the chain is simulated until the node is live.
          <div style={{ marginTop: 8 }}>© 2026 ZER0 BLOCKCHAIN — No company. No owner. No CEO. Transparency live, nothing hidden.</div>
        </div>
      </footer>
    </div>
  )
}
