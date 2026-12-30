export const metadata = { title: 'Delete your Tillbase account' };

export default function DeleteTillbaseAccount() {
  const link = { color: '#4ade80' };
  return (
    <main style={{ position: 'relative', zIndex: 1, minHeight: '100vh', background: '#0D2010', color: '#e7f3e8' }}>
      <div style={{ maxWidth: 720, margin: '0 auto', padding: '48px 20px', lineHeight: 1.8 }}>
        <a href="/#tillbase" style={link}>Back to Tillbase</a>
        <h1 style={link}>Delete your Tillbase store and data</h1>
        <p>Tillbase is provided by Networks &amp; Circuits.</p>
        <h2 style={link}>In the app (store owner)</h2>
        <p>Open the subscription screen and choose to delete your store. You can download your data first. Then enter your store name and password to confirm.</p>
        <h2 style={link}>Without the app</h2>
        <p>Email <a style={link} href="mailto:networksandcircuits@gmail.com?subject=Delete%20my%20Tillbase%20account">networksandcircuits@gmail.com</a> or WhatsApp <a style={link} href="https://wa.me/254707540010">+254 707 540 010</a> with your store name and account email. We will verify your identity. Never send your password.</p>
        <h2 style={link}>What happens</h2>
        <p>Your products, sales, customers, suppliers, expenses, devices and M-Pesa settings are scheduled for permanent erasure 30 days after the deletion request is made, and staff accounts stop working. Contact us within that time if it was a mistake. Records we must keep by law are retained only as long as required.</p>
        <h2 style={link}>Staff accounts</h2>
        <p>Ask your store owner, or contact us, to have your own account removed.</p>
        <p><a style={link} href="/tillbase/privacy">Privacy policy</a></p>
      </div>
    </main>
  );
}
