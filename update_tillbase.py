#!/usr/bin/env python3
"""Run after add_tillbase.py, from the website folder."""
from pathlib import Path

comp = Path('src/components/TillbaseProduct.tsx')
priv = Path('src/app/tillbase/privacy/page.tsx')
if not comp.exists() or not priv.exists():
    raise SystemExit('Run add_tillbase.py first.')

# Featured heading, anchor kept on the section
s = comp.read_text()
if 'Featured Product' not in s:
    s = s.replace('<div className="s-inner">', '''<div className="s-inner">
        <div className="as-wrap-head">
          <span className="as-wrap-star">★ Featured Product</span>
          <h3 className="as-wrap-title">Meet <em>Tillbase</em></h3>
        </div>''', 1)
    # App colours, applied to this section only
    s = s.replace('<section id="tillbase" className="section">', '''<section id="tillbase" className="section" style={{
      '--cyan': '#4ade80', '--card': '#0D2010', '--bh': 'rgba(74,222,128,.35)',
      '--grad': 'linear-gradient(135deg, #4ade80, #16a34a)',
      '--muted': '#a7bfa9',
    } as React.CSSProperties}>''', 1)
    comp.write_text(s)
    print('Updated', comp)

PRIVACY = """export const metadata = { title: 'Tillbase Privacy Policy' };

export default function TillbasePrivacy() {
  return (
    <main style={{ position: 'relative', zIndex: 1, minHeight: '100vh', background: '#0D2010', color: '#e7f3e8' }}>
      <div style={{ maxWidth: 720, margin: '0 auto', padding: '48px 20px', lineHeight: 1.8 }}>
        <a href="/#tillbase" style={{ color: '#4ade80' }}>Back to Tillbase</a>
        <h1 style={{ color: '#4ade80' }}>Tillbase Privacy Policy</h1>
        <p>Effective date: 22 December 2026<br />Provider: Networks &amp; Circuits<br />
          Email: <a href="mailto:networksandcircuits@gmail.com" style={{ color: '#4ade80' }}>networksandcircuits@gmail.com</a></p>

        <h2>1. Introduction</h2>
        <p>This Privacy Policy explains how Tillbase collects, uses and protects personal information in accordance with Kenya’s Data Protection Act, 2019.</p>

        <h2>2. Information we collect</h2>
        <p>Depending on how you use Tillbase, we may collect:</p>
        <ul>
          <li>Account details such as your name, email and phone number.</li>
          <li>Business information, products, sales, stock and expenses.</li>
          <li>Customer and employee details entered by merchants.</li>
          <li>Payment references, amounts, transaction status and relevant payer details returned by payment providers.</li>
          <li>Device, login and security information.</li>
        </ul>
        <p>We do not ask for or store your M-Pesa PIN.</p>

        <h2>3. How we use information</h2>
        <p>We use information to:</p>
        <ul>
          <li>Create and manage accounts.</li>
          <li>Provide sales, stock and business management features.</li>
          <li>Process and reconcile payment requests.</li>
        </ul>
        {/* ADD THE REST OF YOUR POLICY HERE */}
      </div>
    </main>
  );
}
"""
Path(str(priv) + '.bak').write_text(priv.read_text())
priv.write_text(PRIVACY)
print('Updated', priv)
