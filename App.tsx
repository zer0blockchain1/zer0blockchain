import { useState, useEffect, useRef } from 'react'
import { Copy, Check, Shield, Zap, Lock, Unlock, Search, ChevronDown, ChevronUp, ExternalLink, Wallet, Users, Flame, Sparkles, Cpu, Globe, FileText, Clock, AlertTriangle, CheckCircle2, QrCode } from 'lucide-react'

const BTC_ADDRESS = 'bc1q2papnsw0w2ufj6gct8djp4nm5wm0rwghxlq32d'
const MAINNET_DATE = 'Feb 28, 2027'
const TESTNET_DATE = 'Jan 20, 2027'

type PlanKey = 'founder' | 'member' | 'sponsor' | 'free'
const PLANS: Record<PlanKey, { name: string; priceBTC: number; priceLabel: string; desc: string; features: string[] }> = {
  founder: { name: 'Founder', priceBTC: 0.01, priceLabel: '0.01 BTC one-time', desc: 'Lifetime. 100 spots only, then SOLD OUT.', features: ['Lifetime access', 'Founder badge #01-100', 'Vault Power boost', 'Early Factory access', 'Governance vote'] },
  member: { name: 'Member', priceBTC: 0.00009, priceLabel: '0.00009 BTC / month', desc: 'Monthly. Cancel anytime.', features: ['Clube access', 'Ghost Mining boost', 'Daily check-in rewards', 'Community channels'] },
  sponsor: { name: 'Sponsor', priceBTC: 0.0015, priceLabel: '0.0015 BTC / month', desc: 'For brands and projects.', features: ['Logo in mining screen', 'Sponsor button', 'Priority support', 'Monthly spotlight'] },
  free: { name: 'Free Lifetime Ghost Miner', priceBTC: 0, priceLabel: '0 BTC', desc: 'Mine for free, forever.', features: ['Ghost Mining', 'Wallet', 'Check-in', 'Community access'] },
}

function LogoMark({ size = 48 }: { size?: number }) {
  return (
    <img src="/logo.png" alt="ZER0" style={{ width: size, height: size, borderRadius: '50%', objectFit: 'cover', display: 'block', flexShrink: 0 }} />
  )
}

function makePaymentId() {
  return Math.floor(1000 + Math.random() * 9000).toString()
}

function calcShieldTax(dropPercent: number) {
  if (dropPercent < 1) return 0
  return Math.min(100, dropPercent * 10)
}

function calcVaultPower(locked: number) {
  const m = 1 + Math.sqrt(locked / 1000)
  return Math.min(10, m)
}

function getTier(locked: number) {
  if (locked >= 100000) return 'ZER0 God'
  if (locked >= 50000) return 'Ultra'
  if (locked >= 20000) return 'Mega'
  if (locked >= 5000) return 'Turbo'
  if (locked >= 1000) return 'Flame'
  if (locked >= 100) return 'Spark'
  return 'Ghost'
}

export default function App() {
  const [activeTab, setActiveTab] = useState('home')
  const [selectedPlan, setSelectedPlan] = useState<PlanKey>('founder')
  const [paymentId] = useState(makePaymentId())
  const [referral, setReferral] = useState('')
  const [copied, setCopied] = useState('')
  const [txid, setTxid] = useState('')
  const [txStatus, setTxStatus] = useState<'idle' | 'checking' | 'found' | 'notfound' | 'error'>('idle')
  const [confirmations, setConfirmations] = useState(0)
  const [showExplorer, setShowExplorer] = useState(false)
  const [showWhitepaper, setShowWhitepaper] = useState(false)
  const [showManifesto, setShowManifesto] = useState(true)
  const [showFaq, setShowFaq] = useState(false)

  // Shield simulator
  const [drop, setDrop] = useState(1.5)
  const [sellAmount, setSellAmount] = useState(1000)
  const shieldTax = calcShieldTax(drop)
  const burnAmount = (sellAmount * shieldTax) / 100
  const toLP = burnAmount * 0.5

  // Vault
  const [locked, setLocked] = useState(1000)
  const power = calcVaultPower(locked)
  const tier = getTier(locked)

  // Ghost Mining
  const [mining, setMining] = useState(false)
  const [fragments, setFragments] = useState(0)
  const [ghostBalance, setGhostBalance] = useState(0)
  const [charging, setCharging] = useState(true)
  const referralBoost = referral.trim() ? 0.1 : 0
  const totalBoost = 1 + referralBoost
  const miningRef = useRef<number | null>(null)

  useEffect(() => {
    if (mining && charging) {
      miningRef.current = window.setInterval(() => {
        setFragments(f => f + 2)
        setGhostBalance(b => b + 0.001 * 2 * totalBoost)
      }, 1000)
    } else if (miningRef.current) {
      clearInterval(miningRef.current)
    }
    return () => { if (miningRef.current) clearInterval(miningRef.current) }
  }, [mining, charging, totalBoost])

  const plan = PLANS[selectedPlan]
  // BIP21 - correct: amount in BTC with 8 decimals, encoded label/message
  const amountBTC = plan.priceBTC
  const bip21 = amountBTC === 0
    ? `bitcoin:${BTC_ADDRESS}`
    : `bitcoin:${BTC_ADDRESS}?amount=${amountBTC.toFixed(8)}&label=${encodeURIComponent('ZER0-' + plan.name)}&message=${encodeURIComponent('ID-' + paymentId)}`
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=280x280&margin=12&q=${encodeURIComponent(bip21)}`

  const copyText = async (text: string, key: string) => {
    try { await navigator.clipboard.writeText(text); setCopied(key); setTimeout(() => setCopied(''), 2000) } catch {}
  }

  const checkTx = async () => {
    if (!txid.trim()) return
    setTxStatus('checking')
    try {
      const res = await fetch(`https://blockstream.info/api/tx/${txid.trim()}`)
      if (!res.ok) { setTxStatus('notfound'); setConfirmations(0); return }
      const tx = await res.json()
      if (!tx.status?.confirmed) { setTxStatus('found'); setConfirmations(0); return }
      const tipRes = await fetch('https://blockstream.info/api/blocks/tip/height')
      const tipHeight = await tipRes.json()
      const conf = tipHeight - tx.status.block_height + 1
      setConfirmations(conf)
      setTxStatus('found')
    } catch { setTxStatus('error') }
  }

  useEffect(() => {
    if (txStatus !== 'found' || confirmations >= 3) return
    const t = setTimeout(() => { checkTx() }, 60000)
    return () => clearTimeout(t)
  }, [txStatus, confirmations])

  const accessUnlocked = txStatus === 'found' && confirmations >= 3
  const accessCode = accessUnlocked ? `ZER0-${paymentId}-${txid.slice(0, 6).toUpperCase()}` : ''
  const whatsappText = encodeURIComponent(`Hi, I paid ZER0 ${plan.name}. Payment ID ${paymentId}, TXID ${txid}, Plan ${plan.name}`)
  const whatsappUrl = `https://wa.me/?text=${whatsappText}`

  return (
    <div style={{ background: '#000', color: '#fff', minHeight: '100vh', fontFamily: 'Inter, system-ui, Arial, sans-serif' }}>
      {/* RAIO-X TOP */}
      <div style={{ background: '#0B0B0B', borderBottom: '1px solid #F7931A', padding: '10px 16px', position: 'sticky', top: 0, zIndex: 20 }}>
        <div style={{ maxWidth: 1120, margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <LogoMark size={40} />
            <div>
              <div style={{ fontWeight: 900, fontSize: 20, lineHeight: 1 }}>ZER<span style={{ color: '#F7931A' }}>0</span> BLOCKCHAIN</div>
              <div style={{ fontSize: 11, color: '#999' }}>Quantum Resistant • No Company • No CEO • No Owner</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 16, fontSize: 12, flexWrap: 'wrap' }}>
            <span>Supply: <b>1B ZER0</b></span>
            <span>Burn: <b>Live</b></span>
            <span>ATH 24h: <b>Protected</b></span>
            <span>Miners: <b>Ghost Mining</b></span>
          </div>
        </div>
      </div>

      <div className="wrap" style={{ maxWidth: 1120, margin: '0 auto', padding: '0 16px 60px' }}>
        {/* HERO */}
        <div style={{ textAlign: 'center', padding: '36px 0 10px' }}>
          <div style={{ fontSize: 11, letterSpacing: 2, color: '#F7931A', fontWeight: 800 }}>PRE-LAUNCH • SIMULATED BLOCKCHAIN UNTIL NODE IS LIVE • BTC CAPTURE IS REAL</div>
          <h1 style={{ fontSize: 44, lineHeight: 1.05, fontWeight: 900, margin: '12px 0' }}>From Client of the Bank<br />to Owner of Your Bank.</h1>
          <p style={{ color: '#ccc', lineHeight: 1.6, maxWidth: 720, margin: '0 auto' }}>
            ZER0 is a quantum-resistant blockchain and ecosystem. Self-custody, anti-rug by architecture, ghost mining on your phone, and a shield that burns dumps instead of rewarding them.
          </p>

          {/* BADGE DATAS - CENTRALIZADA PROFISSIONAL */}
          <div style={{ display: 'flex', justifyContent: 'center', margin: '22px 0 8px' }}>
            <div style={{ display: 'flex', alignItems: 'stretch', flexWrap: 'wrap', justifyContent: 'center', border: '1px solid #F7931A', borderRadius: 999, overflow: 'hidden', background: '#0B0B0B', boxShadow: '0 0 24px rgba(247,147,26,0.25)' }}>
              <div style={{ padding: '10px 20px', background: '#F7931A', color: '#000', textAlign: 'center' }}>
                <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: 2 }}>MAINNET + REAL MINING</div>
                <div style={{ fontSize: 17, fontWeight: 900 }}>{MAINNET_DATE}</div>
              </div>
              <div style={{ width: 1, background: '#F7931A' }} />
              <div style={{ padding: '10px 20px', textAlign: 'center' }}>
                <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: 2, color: '#F7931A' }}>TESTNET</div>
                <div style={{ fontSize: 17, fontWeight: 900 }}>{TESTNET_DATE}</div>
              </div>
            </div>
          </div>
          <div style={{ fontSize: 12, color: '#888', marginTop: 6 }}>If audit finds a critical bug, we announce 14 days before, with a new date. No silent delay.</div>

          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap', marginTop: 18 }}>
            <button onClick={() => setActiveTab('plans')} style={{ background: '#F7931A', color: '#000', border: 0, borderRadius: 12, padding: '12px 20px', fontWeight: 900, cursor: 'pointer' }}>Join the Clube</button>
            <button onClick={() => setActiveTab('ghost')} style={{ background: '#111', color: '#fff', border: '1px solid #333', borderRadius: 12, padding: '12px 20px', fontWeight: 800, cursor: 'pointer' }}>Start Ghost Mining</button>
            <button onClick={() => setShowWhitepaper(!showWhitepaper)} style={{ background: '#111', color: '#fff', border: '1px solid #333', borderRadius: 12, padding: '12px 20px', fontWeight: 800, cursor: 'pointer' }}>Whitepaper</button>
          </div>
        </div>

        {/* TABS */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center', margin: '24px 0' }}>
          {['home', 'plans', 'shield', 'vault', 'ghost', 'dex'].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{ background: activeTab === tab ? '#F7931A' : '#111', color: activeTab === tab ? '#000' : '#fff', border: '1px solid #333', borderRadius: 999, padding: '8px 14px', cursor: 'pointer', fontWeight: 700, textTransform: 'capitalize' }}>{tab === 'home' ? 'Overview' : tab}</button>
          ))}
        </div>

        {/* OVERVIEW */}
        {activeTab === 'home' && (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
              {[
                { t: '70% Faucet / Validation', d: 'Distributed by mining and validation, not by insiders.' },
                { t: '30% Treasury / Paymaster', d: 'Transparent treasury. Paymaster covers near-zero gas.' },
                { t: '1 ZER0 = 1,000,000 uzer0', d: 'Chain zer0-chain-1. Denom uzer0.' },
                { t: 'Quantum Hybrid', d: 'ECDSA + ML-DSA-65. Bitcoin uses ECDSA only.' },
              ].map((s, i) => (
                <div key={i} style={{ background: '#0B0B0B', border: '1px solid #222', borderRadius: 16, padding: 16 }}>
                  <div style={{ fontWeight: 800 }}>{s.t}</div>
                  <div style={{ fontSize: 13, color: '#aaa', marginTop: 6, lineHeight: 1.5 }}>{s.d}</div>
                </div>
              ))}
            </div>

            {/* MANIFESTO */}
            <div style={{ background: '#0B0B0B', border: '1px solid #222', borderRadius: 16, padding: 20, marginTop: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ margin: 0 }}>Co-Founder Manifesto</h2>
                <button onClick={() => setShowManifesto(!showManifesto)} style={{ background: 'transparent', border: 0, color: '#fff', cursor: 'pointer' }}>{showManifesto ? <ChevronUp size={20} /> : <ChevronDown size={20} />}</button>
              </div>
              {showManifesto && (
                <div style={{ color: '#ccc', lineHeight: 1.7, marginTop: 12 }}>
                  <p>I met Bitcoin in 2016. Since then I lived rugs, losses, holding too long, selling too early, hacked contracts, fake liquidity, illusory yields, and smart-contract holes. I also lived banks and governments controlling money that was never theirs.</p>
                  <p>ZER0 exists to solve those problems plus the quantum threat. An ecosystem for wealth, abundance, freedom and self-custody. No company, no CEO, no owner. Code and community.</p>
                  <p style={{ color: '#F7931A', fontWeight: 800 }}>We build for the long term. Transparency live, nothing hidden.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* PLANS + PAYMENT */}
        {activeTab === 'plans' && (
          <div>
            <h2 style={{ textAlign: 'center' }}>Zer0 Quantum Proof Clube</h2>
            <p style={{ textAlign: 'center', color: '#aaa' }}>The Clube is the supporting community, not the blockchain itself. Payments only in Bitcoin onchain. No bank, no card.</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginTop: 16 }}>
              {(Object.keys(PLANS) as PlanKey[]).map(k => (
                <div key={k} onClick={() => setSelectedPlan(k)} style={{ background: selectedPlan === k ? '#140E00' : '#0B0B0B', border: selectedPlan === k ? '1px solid #F7931A' : '1px solid #222', borderRadius: 16, padding: 16, cursor: 'pointer' }}>
                  <div style={{ fontWeight: 900 }}>{PLANS[k].name}</div>
                  <div style={{ color: '#F7931A', fontWeight: 800, margin: '6px 0' }}>{PLANS[k].priceLabel}</div>
                  <div style={{ fontSize: 13, color: '#aaa', lineHeight: 1.5 }}>{PLANS[k].desc}</div>
                  <ul style={{ fontSize: 13, color: '#ccc', paddingLeft: 16, lineHeight: 1.7 }}>{PLANS[k].features.map(f => <li key={f}>{f}</li>)}</ul>
                  {k === 'founder' && <div style={{ fontSize: 11, background: '#F7931A', color: '#000', fontWeight: 800, borderRadius: 999, padding: '4px 8px', display: 'inline-block', marginTop: 8 }}>100 SPOTS ONLY</div>}
                </div>
              ))}
            </div>

            {/* PAYMENT */}
            <div style={{ background: '#0B0B0B', border: '1px solid #F7931A', borderRadius: 16, padding: 20, marginTop: 16 }}>
              <h3 style={{ marginTop: 0, display: 'flex', alignItems: 'center', gap: 8 }}><Wallet size={20} /> Pay with Bitcoin — {plan.name}</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div>
                  <div style={{ fontSize: 12, color: '#aaa' }}>Your Payment ID — keep it</div>
                  <div style={{ fontSize: 28, fontWeight: 900, letterSpacing: 2 }}>{paymentId}</div>
                  <div style={{ fontSize: 12, color: '#aaa', marginTop: 12 }}>Amount to send</div>
                  <div style={{ fontWeight: 800, fontSize: 18 }}>{amountBTC === 0 ? '0 BTC — Free plan, no payment needed' : `${amountBTC.toFixed(8)} BTC`}</div>
                  <div style={{ fontSize: 12, color: '#aaa', marginTop: 12 }}>Treasury BTC address — official and only address</div>
                  <div style={{ fontFamily: 'monospace', fontSize: 13, wordBreak: 'break-all', background: '#111', padding: 10, borderRadius: 10, marginTop: 6 }}>{BTC_ADDRESS}</div>
                  <div style={{ display: 'flex', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
                    <button onClick={() => copyText(BTC_ADDRESS, 'addr')} style={{ background: '#111', color: '#fff', border: '1px solid #333', borderRadius: 10, padding: '8px 12px', cursor: 'pointer', display: 'flex', gap: 6, alignItems: 'center' }}>{copied === 'addr' ? <Check size={16} /> : <Copy size={16} />} Copy address</button>
                    <button onClick={() => copyText(bip21, 'bip21')} style={{ background: '#111', color: '#fff', border: '1px solid #333', borderRadius: 10, padding: '8px 12px', cursor: 'pointer', display: 'flex', gap: 6, alignItems: 'center' }}>{copied === 'bip21' ? <Check size={16} /> : <Copy size={16} />} Copy BIP21</button>
                  </div>
                  <div style={{ marginTop: 14 }}>
                    <label style={{ fontSize: 12, color: '#aaa' }}>Referral code (optional, +0.1x boost at signup)</label>
                    <input value={referral} onChange={e => setReferral(e.target.value)} placeholder="Enter code if you have one" style={{ width: '100%', background: '#111', color: '#fff', border: '1px solid #333', borderRadius: 10, padding: '11px 12px', marginTop: 6 }} />
                    <div style={{ fontSize: 12, color: '#888', marginTop: 6 }}>No pyramid. 1 level, 1 device = 1 miner. No commission on deposits. Boost capped at +1x total.</div>
                  </div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 12, color: '#aaa', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}><QrCode size={16} /> Scan with your Bitcoin wallet — BIP21</div>
                  <img src={qrUrl} alt="Pay with Bitcoin QR" style={{ width: 280, height: 280, background: '#fff', padding: 12, borderRadius: 12, display: 'block', margin: '10px auto' }} />
                  <div style={{ fontSize: 11, color: '#888', wordBreak: 'break-all', maxWidth: 300, margin: '0 auto' }}>{bip21}</div>
                  <div style={{ fontSize: 11, color: '#888', marginTop: 8 }}>BIP21 is the payment URI standard. BIP39 is your seed phrase (12/24 words) — never share it, never put it in a QR for payment.</div>
                </div>
              </div>

              {/* TXID + CONFIRMATION + ACCESS */}
              <div style={{ marginTop: 20, borderTop: '1px solid #222', paddingTop: 16 }}>
                <h4 style={{ margin: '0 0 8px' }}>Step 2 — Paste your TXID after paying</h4>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <input value={txid} onChange={e => setTxid(e.target.value)} placeholder="Paste TXID here, example: a1b2c3..." style={{ flex: 1, minWidth: 220, background: '#111', color: '#fff', border: '1px solid #333', borderRadius: 10, padding: '11px 12px' }} />
                  <button onClick={checkTx} style={{ background: '#F7931A', color: '#000', border: 0, borderRadius: 10, padding: '11px 16px', fontWeight: 900, cursor: 'pointer', display: 'flex', gap: 6, alignItems: 'center' }}><Search size={16} /> Check payment</button>
                  <a href={whatsappUrl} target="_blank" rel="noreferrer" style={{ background: '#111', color: '#fff', border: '1px solid #333', borderRadius: 10, padding: '11px 14px', textDecoration: 'none', fontWeight: 700 }}>Notify payment</a>
                </div>
                {txStatus === 'checking' && <div style={{ marginTop: 10, fontSize: 13, color: '#aaa' }}>Checking Blockstream…</div>}
                {txStatus === 'notfound' && <div style={{ marginTop: 10, fontSize: 13, color: '#ff5a5a' }}>TXID not found yet. Wait a few minutes and check again.</div>}
                {txStatus === 'found' && (
                  <div style={{ marginTop: 12, background: '#111', borderRadius: 12, padding: 14 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Clock size={16} /> Confirmations: <b>{confirmations} / 3</b> {confirmations >= 3 ? '— Confirmed' : '— Waiting, auto-checks every 60s'}</div>
                    <div style={{ height: 8, background: '#222', borderRadius: 999, marginTop: 10, overflow: 'hidden' }}><div style={{ width: `${Math.min(100, (confirmations / 3) * 100)}%`, height: '100%', background: '#F7931A' }} /></div>
                    {accessUnlocked ? (
                      <div style={{ marginTop: 12, background: '#0F2A1A', border: '1px solid #22c55e', borderRadius: 12, padding: 14 }}>
                        <div style={{ display: 'flex', gap: 8, alignItems: 'center', color: '#7CFFB2', fontWeight: 800 }}><CheckCircle2 size={18} /> Payment received. Access unlocked.</div>
                        <div style={{ marginTop: 8, fontSize: 13 }}>Your access code:</div>
                        <div style={{ fontFamily: 'monospace', fontWeight: 900, fontSize: 18, marginTop: 4 }}>{accessCode}</div>
                        <div style={{ fontSize: 12, color: '#aaa', marginTop: 6 }}>Save this code. Use it to enter the Clube area. Admin can also confirm manually with your Payment ID + TXID.</div>
                      </div>
                    ) : (
                      <div style={{ fontSize: 12, color: '#aaa', marginTop: 10 }}>Access unlocks automatically at 3 confirmations. For Founder, we wait 3 confirmations for security. If you paid but did not paste TXID, use Notify payment and admin will confirm manually.</div>
                    )}
                  </div>
                )}
                <div style={{ fontSize: 12, color: '#888', marginTop: 10 }}>How it works: You pay → you paste TXID → site checks Blockstream API → at 3 confirmations access is unlocked. Bitcoin has no memo field, so we identify you by Payment ID + unique amount + TXID.</div>
              </div>
            </div>
          </div>
        )}

        {/* SHIELD */}
        {activeTab === 'shield' && (
          <div style={{ background: '#0B0B0B', border: '1px solid #222', borderRadius: 16, padding: 20 }}>
            <h2 style={{ display: 'flex', gap: 8, alignItems: 'center' }}><Shield size={22} /> AntiDump Shield v4 — ATH Ratchet</h2>
            <p style={{ color: '#aaa', lineHeight: 1.6 }}>Below 1% drop = 0% tax. At or above 1%, tax = drop × 10, continuous. Example: 1.5% drop = 15% tax, 3.4% = 34%, 10% = 100%. Tax is burned, retained counter-asset buys back and adds LP. Applies to swaps, not normal transfers. Liquidity locked forever.</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 16 }}>
              <div>
                <label style={{ fontSize: 12, color: '#aaa' }}>Drop % in 24h</label>
                <input type="number" step="0.1" value={drop} onChange={e => setDrop(parseFloat(e.target.value) || 0)} style={{ width: '100%', background: '#111', color: '#fff', border: '1px solid #333', borderRadius: 10, padding: '11px 12px', marginTop: 6 }} />
                <label style={{ fontSize: 12, color: '#aaa', display: 'block', marginTop: 12 }}>Sell amount (ZER0)</label>
                <input type="number" value={sellAmount} onChange={e => setSellAmount(parseFloat(e.target.value) || 0)} style={{ width: '100%', background: '#111', color: '#fff', border: '1px solid #333', borderRadius: 10, padding: '11px 12px', marginTop: 6 }} />
                <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}><button onClick={() => setDrop(0.5)} style={{ background: '#111', color: '#fff', border: '1px solid #333', borderRadius: 999, padding: '6px 12px', cursor: 'pointer' }}>0.5% test</button><button onClick={() => setDrop(1.5)} style={{ background: '#111', color: '#fff', border: '1px solid #333', borderRadius: 999, padding: '6px 12px', cursor: 'pointer' }}>1.5% test</button><button onClick={() => setDrop(3.4)} style={{ background: '#111', color: '#fff', border: '1px solid #333', borderRadius: 999, padding: '6px 12px', cursor: 'pointer' }}>3.4% test</button></div>
              </div>
              <div style={{ background: '#111', borderRadius: 12, padding: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #222' }}><span>Tax</span><b style={{ color: '#F7931A' }}>{shieldTax.toFixed(1)}%</b></div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #222' }}><span>Burned</span><b>{burnAmount.toFixed(2)} ZER0</b></div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0' }}><span>To LP buyback</span><b>{toLP.toFixed(2)} ZER0</b></div>
                <div style={{ fontSize: 12, color: '#888', marginTop: 10 }}>Reference = max(TWAP 1h, ATH 24h with 0.1%/h decay, max 5%/24h). You must confirm burn before selling. 3s caution.</div>
              </div>
            </div>
          </div>
        )}

        {/* VAULT */}
        {activeTab === 'vault' && (
          <div style={{ background: '#0B0B0B', border: '1px solid #222', borderRadius: 16, padding: 20 }}>
            <h2 style={{ display: 'flex', gap: 8, alignItems: 'center' }}><Lock size={22} /> Vault + Vault Power</h2>
            <p style={{ color: '#aaa', lineHeight: 1.6 }}>Vault Shield: 24h cooldown + guardian for large withdrawals. Vault Power is separate: lock boosts mining, unlock instantly, power falls instantly. Multiplier = 1 + sqrt(locked / 1000), cap 10x.</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 16 }}>
              <div>
                <label style={{ fontSize: 12, color: '#aaa' }}>Locked ZER0</label>
                <input type="number" value={locked} onChange={e => setLocked(parseFloat(e.target.value) || 0)} style={{ width: '100%', background: '#111', color: '#fff', border: '1px solid #333', borderRadius: 10, padding: '11px 12px', marginTop: 6 }} />
                <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>{[100, 1000, 5000, 20000].map(v => <button key={v} onClick={() => setLocked(v)} style={{ background: '#111', color: '#fff', border: '1px solid #333', borderRadius: 999, padding: '6px 12px', cursor: 'pointer' }}>{v.toLocaleString()}</button>)}</div>
              </div>
              <div style={{ background: '#111', borderRadius: 12, padding: 16, textAlign: 'center' }}>
                <div style={{ fontSize: 11, letterSpacing: 2, color: '#F7931A', fontWeight: 800 }}>TIER</div>
                <div style={{ fontSize: 24, fontWeight: 900 }}>{tier}</div>
                <div style={{ fontSize: 32, fontWeight: 900, color: '#F7931A', marginTop: 8 }}>{power.toFixed(2)}x</div>
                <div style={{ fontSize: 12, color: '#aaa' }}>Mining power multiplier</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 16, flexWrap: 'wrap' }}><button style={{ background: '#F7931A', color: '#000', border: 0, borderRadius: 10, padding: '11px 16px', fontWeight: 900, cursor: 'pointer', display: 'flex', gap: 6, alignItems: 'center' }}><Lock size={16} /> Lock (simulated)</button><button style={{ background: '#111', color: '#fff', border: '1px solid #333', borderRadius: 10, padding: '11px 16px', fontWeight: 800, cursor: 'pointer', display: 'flex', gap: 6, alignItems: 'center' }}><Unlock size={16} /> Unlock instantly (power drops)</button></div>
          </div>
        )}

        {/* GHOST */}
        {activeTab === 'ghost' && (
          <div style={{ background: '#0B0B0B', border: '1px solid #222', borderRadius: 16, padding: 20 }}>
            <h2 style={{ display: 'flex', gap: 8, alignItems: 'center' }}><Zap size={22} /> Ghost Mining — Phone Only</h2>
            <p style={{ color: '#aaa', lineHeight: 1.6 }}>WASM, ~0.2% battery, only while charging. Validates fragments, ~2 frag/sec, 0.001 ZER0 per fragment base. No referral pyramid. Referral code gives +0.1x boost at signup.</p>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap', marginTop: 12 }}>
              <label style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 13 }}><input type="checkbox" checked={charging} onChange={e => setCharging(e.target.checked)} /> Phone charging</label>
              <span style={{ fontSize: 12, color: '#888' }}>Boost: {totalBoost.toFixed(1)}x {referral ? '(+0.1x referral)' : ''}</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginTop: 16 }}>
              <div style={{ background: '#111', borderRadius: 12, padding: 14, textAlign: 'center' }}><div style={{ fontSize: 11, color: '#888' }}>Fragments</div><div style={{ fontSize: 22, fontWeight: 900 }}>{fragments}</div></div>
              <div style={{ background: '#111', borderRadius: 12, padding: 14, textAlign: 'center' }}><div style={{ fontSize: 11, color: '#888' }}>Balance</div><div style={{ fontSize: 22, fontWeight: 900, color: '#F7931A' }}>{ghostBalance.toFixed(4)} ZER0</div></div>
              <div style={{ background: '#111', borderRadius: 12, padding: 14, textAlign: 'center' }}><div style={{ fontSize: 11, color: '#888' }}>Status</div><div style={{ fontSize: 16, fontWeight: 800 }}>{mining ? (charging ? 'Mining…' : 'Paused — plug charger') : 'Stopped'}</div></div>
            </div>
            <button onClick={() => setMining(!mining)} style={{ marginTop: 16, background: mining ? '#111' : '#F7931A', color: mining ? '#fff' : '#000', border: '1px solid #333', borderRadius: 10, padding: '12px 18px', fontWeight: 900, cursor: 'pointer', width: '100%' }}>{mining ? 'Stop Mining (simulated)' : 'Start Ghost Mining (simulated)'}</button>
            <div style={{ fontSize: 12, color: '#888', marginTop: 10 }}>Simulated until mainnet. Real mining starts {MAINNET_DATE}.</div>
          </div>
        )}

        {/* DEX */}
        {activeTab === 'dex' && (
          <div style={{ background: '#0B0B0B', border: '1px solid #222', borderRadius: 16, padding: 20 }}>
            <h2 style={{ display: 'flex', gap: 8, alignItems: 'center' }}><Sparkles size={22} /> Native DEX Pool — ZER0 / USDT</h2>
            <p style={{ color: '#aaa', lineHeight: 1.6 }}>Native x/dex pool via Noble IBC. USDT is the main pair. BTC / wBTC later. Pool integrated in consensus, x*y=k. MsgSwap calls x/antidump. Liquidity locked forever. All tokens inherit Shield.</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 16 }}>
              <div style={{ background: '#111', borderRadius: 12, padding: 14 }}><div style={{ fontSize: 12, color: '#888' }}>Pool</div><div style={{ fontWeight: 800 }}>ZER0 / USDT</div><div style={{ fontSize: 12, color: '#aaa', marginTop: 6 }}>Simulated price: 1 ZER0 = 0.10 USDT (example)</div></div>
              <div style={{ background: '#111', borderRadius: 12, padding: 14 }}><div style={{ fontSize: 12, color: '#888' }}>Protection</div><div style={{ fontWeight: 800 }}>Shield + Locked LP</div><div style={{ fontSize: 12, color: '#aaa', marginTop: 6 }}>No rug by architecture. No removing liquidity.</div></div>
            </div>
          </div>
        )}

        {/* WHITEPAPER + EXPLORER + ROADMAP */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center', marginTop: 20 }}>
          <button onClick={() => setShowWhitepaper(!showWhitepaper)} style={{ background: '#111', color: '#fff', border: '1px solid #333', borderRadius: 10, padding: '10px 14px', cursor: 'pointer', display: 'flex', gap: 6, alignItems: 'center' }}><FileText size={16} /> Whitepaper</button>
          <button onClick={() => setShowExplorer(!showExplorer)} style={{ background: '#111', color: '#fff', border: '1px solid #333', borderRadius: 10, padding: '10px 14px', cursor: 'pointer', display: 'flex', gap: 6, alignItems: 'center' }}><Search size={16} /> Explorer</button>
          <button onClick={() => setShowFaq(!showFaq)} style={{ background: '#111', color: '#fff', border: '1px solid #333', borderRadius: 10, padding: '10px 14px', cursor: 'pointer' }}>FAQ</button>
        </div>

        {showWhitepaper && (
          <div style={{ background: '#0B0B0B', border: '1px solid #222', borderRadius: 16, padding: 20, marginTop: 16, lineHeight: 1.7, color: '#ccc' }}>
            <h3>Whitepaper — ZER0 BLOCKCHAIN (summary)</h3>
            <p><b>Problem:</b> Rugs, fake liquidity, illusory yields, smart-contract holes, quantum threat, bank control.</p>
            <p><b>Solution:</b> Quantum-resistant chain (ECDSA + ML-DSA-65), AntiDump Shield, Vault + Vault Power, Ghost Mining, native DEX, Token Factory with ZER0 backing, NFT Factory.</p>
            <p><b>Tokenomics:</b> 1B supply. 70% faucet/validation. 30% treasury/paymaster. Gas near zero. 1 ZER0 = 1,000,000 uzer0.</p>
            <p><b>Factory:</b> Example: 1M supply token = 200 ZER0 locked. Locked liquidity. Pair TOKEN/ZER0. All tokens inherit Shield.</p>
            <p><b>Roadmap:</b> Phase 0 — Spec + testnet. Phase 1 — Testnet public {TESTNET_DATE}. Phase 2 — Audit + freeze. Phase 3 — Mainnet {MAINNET_DATE} + real mining. Phase 4 — Factory live + Clube live.</p>
          </div>
        )}

        {showExplorer && (
          <div style={{ background: '#0B0B0B', border: '1px solid #222', borderRadius: 16, padding: 20, marginTop: 16 }}>
            <h3>Explorer (simulated until node live)</h3>
            <div style={{ fontFamily: 'monospace', fontSize: 13, lineHeight: 1.8 }}>
              <div>Block #0 — Genesis — 1B ZER0 minted</div>
              <div>Block #1 — Shield deployed — v4 ATH Ratchet</div>
              <div>Block #2 — DEX pool ZER0/USDT — LP locked forever</div>
              <div>Block #3 — Ghost Mining — first fragments validated</div>
            </div>
            <div style={{ fontSize: 12, color: '#888', marginTop: 10 }}>Live Explorer connects to LCD http://localhost:1317 when node is live. Until then, this is a showcase.</div>
          </div>
        )}

        {showFaq && (
          <div style={{ background: '#0B0B0B', border: '1px solid #222', borderRadius: 16, padding: 20, marginTop: 16, lineHeight: 1.7, color: '#ccc' }}>
            <h3>FAQ</h3>
            <p><b>Is ZER0 a company?</b> No. No company, no CEO, no owner. The Clube is the community supporting the blockchain.</p>
            <p><b>How do I pay?</b> Only Bitcoin onchain to the treasury address above. No bank, no card.</p>
            <p><b>How do I prove payment?</b> Paste TXID. Site checks Blockstream. Access unlocks at 3 confirmations.</p>
            <p><b>What is BIP21 vs BIP39?</b> BIP21 = payment QR format. BIP39 = seed phrase. Never share seed.</p>
            <p><b>When is real mining?</b> {MAINNET_DATE}. Testnet {TESTNET_DATE}.</p>
            <p><b>Quantum Score / Migration Kit?</b> In footer secondary area. Quantum Score shows your wallet quantum risk. Migration Kit guides moving from ECDSA-only to hybrid.</p>
          </div>
        )}

        {/* FOOTER */}
        <div style={{ marginTop: 30, borderTop: '1px solid #222', paddingTop: 16, color: '#888', fontSize: 12, lineHeight: 1.6 }}>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontWeight: 800, color: '#fff', display: 'flex', gap: 8, alignItems: 'center' }}><LogoMark size={24} /> ZER0 BLOCKCHAIN</div>
              <div style={{ marginTop: 6 }}>Quantum Resistant • Self-Custody • Anti-Rug by Architecture</div>
              <div style={{ marginTop: 6 }}>Treasury: <span style={{ fontFamily: 'monospace' }}>{BTC_ADDRESS}</span></div>
            </div>
            <div>
              <div style={{ fontWeight: 800, color: '#fff' }}>Secondary</div>
              <div>Explorer • Show Me The Money • Quantum Score • Migration Kit</div>
              <div style={{ marginTop: 6 }}>Socials: coming to footer soon — all networks in one place.</div>
            </div>
            <div>
              <div style={{ fontWeight: 800, color: '#fff' }}>Launch</div>
              <div>Testnet: {TESTNET_DATE}</div>
              <div>Mainnet + Real Mining: {MAINNET_DATE}</div>
            </div>
          </div>
          <div style={{ marginTop: 14, textAlign: 'center', color: '#666' }}>© 2026 ZER0 BLOCKCHAIN — Simulated blockchain until node is live. BTC capture is real. Transparency live, nothing hidden.</div>
        </div>
      </div>
    </div>
  )
}
