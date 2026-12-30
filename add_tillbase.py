#!/usr/bin/env python3
"""Run from the website folder: python3 add_tillbase.py"""
from pathlib import Path

PRODUCT = """const FEATURES = [
  ['Point of sale', 'Ring up sales with barcode scanning, receipts and M-Pesa payments.'],
  ['Stock and suppliers', 'Manage products, categories and suppliers.'],
  ['Customers and debts', 'Keep customer records and follow up what is owed.'],
  ['Expenses and staff', 'Record expenses and give staff their own roles.'],
];

export default function TillbaseProduct() {
  return (
    <section id="tillbase" className="section">
      <div className="s-inner">
        <div className="as-hero">
          <div>
            <span className="as-badge">Point of sale for Kenyan shops</span>
            <h3 className="as-tagline">Tillbase POS</h3>
            <p className="as-desc">Sales, stock, customers and expenses in one app, for Android and Windows.</p>
            <div className="hero-btns">
              <a className="btn-g" target="_blank" rel="noreferrer"
                href="https://wa.me/254707540010?text=I%27d%20like%20to%20try%20Tillbase">Ask about Tillbase</a>
              <a className="btn-o" href="/tillbase/privacy">Privacy policy</a>
            </div>
          </div>
          <div className="as-features">
            {FEATURES.map(([title, text]) => (
              <div key={title} className="as-feat">
                <div>
                  <div className="as-feat-title">{title}</div>
                  <div className="as-feat-text">{text}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
"""

PRIVACY = """export const metadata = { title: 'Tillbase Privacy Policy' };

const SECTIONS = [
  ['Who we are', 'Tillbase POS is provided by Networks & Circuits, Nairobi, Kenya. Contact: networksandcircuits@gmail.com.'],
  ['Information we handle', 'Account details of shop owners and staff; products, sales, expenses and supplier records; customer names, phone numbers and debts; M-Pesa payment details such as phone number and amount; subscription and billing records.'],
  ['Device permissions', 'The camera is used to scan barcodes and take product photos. Contacts and photos are accessed when you choose to add them. Biometric unlock is handled by your device; Tillbase does not receive your fingerprint or face data.'],
  ['Why we use it', 'To run the point of sale, sign you in, process payments, sync data, manage subscriptions, provide support and meet legal duties.'],
  ['Shop customers', 'The shop decides what customer information to record and is responsible for it. We process it to provide Tillbase to the shop.'],
  ['Storage and sharing', 'Data is stored on your device and synced to our servers. Payment details are shared with payment providers to complete transactions. [CONFIRM: hosting provider, country, and any other services that receive data.] We do not sell personal data.'],
  ['How long we keep it', '[CONFIRM: retention periods for account data, sales records and backups.]'],
  ['Your rights', 'Under the Data Protection Act, 2019 you may ask to be informed, to access your data, to object to processing, and to have false or misleading data corrected or deleted. Email us to make a request. You may also complain to the Office of the Data Protection Commissioner (odpc.go.ke).'],
  ['Deleting your account', '[CONFIRM: steps in the app, what is deleted, what is kept, and how long it takes.]'],
  ['Changes', 'We will post updates on this page. Last updated: [DATE].'],
];

export default function TillbasePrivacy() {
  return (
    <main style={{ maxWidth: 720, margin: '0 auto', padding: '48px 20px', lineHeight: 1.7 }}>
      <a href="/">Back to home</a>
      <h1>Tillbase Privacy Policy</h1>
      {SECTIONS.map(([title, text]) => (
        <section key={title} style={{ marginTop: 24 }}>
          <h2>{title}</h2>
          <p>{text}</p>
        </section>
      ))}
    </main>
  );
}
"""

page = Path('src/app/page.tsx')
src = page.read_text()

if 'TillbaseProduct' in src:
    raise SystemExit('Tillbase is already in page.tsx. Nothing changed.')

edits = [
    ("import Script from 'next/script';",
     "import Script from 'next/script';\nimport TillbaseProduct from '@/components/TillbaseProduct';"),
    ("'AutoShift','Projects'", "'AutoShift','Tillbase','Projects'"),
    ('<section id="projects"', '<TillbaseProduct />\n\n      <section id="projects"'),
    ('<a href="/privacy">Privacy Policy</a>',
     '<a href="/privacy">Privacy Policy</a>\n            <a href="/tillbase/privacy">Tillbase Privacy</a>'),
]
for old, new in edits:
    if old not in src:
        raise SystemExit(f'Could not find: {old}\nNothing changed.')
    src = src.replace(old, new, 1)

for path, text in [('src/components/TillbaseProduct.tsx', PRODUCT),
                   ('src/app/tillbase/privacy/page.tsx', PRIVACY)]:
    f = Path(path)
    if f.exists():
        print('Kept existing', path)
        continue
    f.parent.mkdir(parents=True, exist_ok=True)
    f.write_text(text)
    print('Created', path)

Path('src/app/page.tsx.bak').write_text(page.read_text())
page.write_text(src)
print('Updated page.tsx (backup: page.tsx.bak)')
