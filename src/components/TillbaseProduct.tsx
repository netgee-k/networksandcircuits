const FEATURES = [
  ['Point of sale', 'Ring up sales with barcode scanning, receipts and M-Pesa payments.'],
  ['Stock and suppliers', 'Manage products, categories and suppliers.'],
  ['Customers and debts', 'Keep customer records and follow up what is owed.'],
  ['Expenses and staff', 'Record expenses and give staff their own roles.'],
];

export default function TillbaseProduct() {
  return (
    <section id="tillbase" className="section" style={{
      '--cyan': '#4ade80', '--card': '#0D2010', '--bh': 'rgba(74,222,128,.35)',
      '--grad': 'linear-gradient(135deg, #4ade80, #16a34a)',
      '--muted': '#a7bfa9',
    } as React.CSSProperties}>
      <div className="s-inner">
        <div className="as-wrap-head">
          <span className="as-wrap-star">★ Featured Product</span>
          <h3 className="as-wrap-title">Meet <em>Tillbase</em></h3>
        </div>
        <div className="as-hero">
          <div>
            <img src="/tillbase-logo.png" alt="Tillbase logo" style={{ display: 'block', width: 96, margin: '12px 0' }} /><span className="as-badge">Point of sale for Kenyan shops</span>
            <h3 className="as-tagline">Tillbase POS</h3>
            <p className="as-desc">Sales, stock, customers and expenses in one app, for Android and Windows.</p>
            <div className="hero-btns">
              <a className="btn-g" target="_blank" rel="noreferrer"
                href="https://wa.me/254707540010?text=I%27d%20like%20to%20try%20Tillbase">Ask about Tillbase</a>
              <a className="btn-o" href="/tillbase/privacy">Privacy policy</a>
              <a className="btn-o" href="/tillbase/terms">Terms</a>
              <a className="btn-o" href="/tillbase/delete-account">Delete account</a>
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
