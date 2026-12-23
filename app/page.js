'use client';
import { useState } from 'react';

const card = { background: '#fff', border: '1px solid #e3e6ee', borderRadius: 12, padding: 22 };
const input = { width: '100%', boxSizing: 'border-box', padding: 10, border: '1px solid #ccd1de', borderRadius: 8, font: 'inherit', marginBottom: 12 };

export default function Home() {
  const [result, setResult] = useState('');

  async function submit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target).entries());
    const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
    setResult((r.ok ? 'ACCEPTED\n' : 'REJECTED\n') + JSON.stringify(await r.json(), null, 2));
  }

  return (
    <div style={card}>
      <h2>Contact us</h2>
      <p>A plain contact form. No protection yet, so anyone or any bot can send it.</p>
      <form onSubmit={submit}>
        <input style={input} name="name" placeholder="Name" required />
        <input style={input} name="email" type="email" placeholder="Email" required />
        <textarea style={input} name="message" rows={4} placeholder="Message" required />
        <div className="uvz-verify" data-action="contact_form" data-theme="light"></div>
        <button style={{ padding: '11px 18px', border: 0, borderRadius: 8, background: '#4f46e5', color: '#fff', cursor: 'pointer' }}>Send</button>
      </form>
      {result && <pre style={{ marginTop: 14, padding: 12, background: '#eef0f6', borderRadius: 8 }}>{result}</pre>}
    </div>
  );
}
