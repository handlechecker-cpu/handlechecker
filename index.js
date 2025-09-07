import { useState } from 'react';

const PLATFORMS = [
  { id: 'instagram', name: 'Instagram' },
  { id: 'twitter', name: 'Twitter/X' },
  { id: 'youtube', name: 'YouTube' },
  { id: 'facebook', name: 'Facebook' },
  { id: 'tiktok', name: 'TikTok' }
];

export default function Home() {
  const [username, setUsername] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  async function checkAll(e) {
    e.preventDefault();
    if (!username) return;
    setLoading(true);
    const out = {};
    for (const p of PLATFORMS) {
      try {
        const resp = await fetch(`/api/check?username=${encodeURIComponent(username)}&platform=${p.id}`);
        const data = await resp.json();
        out[p.id] = data;
      } catch (err) {
        out[p.id] = { platform: p.id, username, available: null };
      }
    }
    setResults(out);
    setLoading(false);
  }

  return (
    <div style={{ fontFamily: 'Inter, Arial, sans-serif', padding: '40px', maxWidth: 1000, margin: '0 auto' }}>
      <h1 style={{ color: '#0b5fff' }}>Glowizo — Username Availability Checker</h1>
      <p>Enter a username and see availability across platforms. Only Hostinger link is shown for domain/hosting.</p>

      <form onSubmit={checkAll} style={{ marginBottom: 20 }}>
        <input value={username} onChange={(e)=>setUsername(e.target.value)} placeholder="Enter username (e.g. ashutosh)" style={{ padding: 12, fontSize: 16, width: '60%' }} />
        <button type="submit" style={{ padding: '12px 18px', marginLeft: 12, background: '#0b5fff', color: '#fff', border: 'none', cursor: 'pointer' }}>Check</button>
      </form>

      {loading && <p>Checking…</p>}

      {results && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
          {PLATFORMS.map(p => {
            const r = results[p.id];
            const status = r ? (r.available === true ? 'Available' : (r.available === false ? 'Taken' : 'Unknown')) : 'Unknown';
            const color = status === 'Available' ? '#1aab2a' : status === 'Taken' ? '#d9534f' : '#666';
            return (
              <div key={p.id} style={{ border: '1px solid #e6e6e6', padding: 16, borderRadius: 8, background: '#fff' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 48, height: 48, borderRadius: 8, background: '#f0f4ff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>{p.name[0]}</div>
                  <div>
                    <div style={{ fontSize: 16, fontWeight: 700 }}>{p.name}</div>
                    <div style={{ color: '#777' }}>{p.id === 'twitter' ? 'X / Twitter' : ''}</div>
                  </div>
                </div>
                <div style={{ marginTop: 12 }}>
                  <div style={{ fontSize: 14, color: '#333' }}>Username: <b>{username}</b></div>
                  <div style={{ marginTop: 8, fontWeight: 700, color }}>{status}</div>
                </div>
                <div style={{ marginTop: 12 }}>
                  <a href={`https://www.hostinger.in/domains/search?query=${encodeURIComponent(username)}`} target="_blank" rel="noreferrer" style={{ textDecoration: 'none' }}>
                    <button style={{ padding: '8px 12px', background: '#ff6b00', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer' }}>Get on Hostinger</button>
                  </a>
                </div>
              </div>
            )
          })}
        </div>
      )}

      <footer style={{ marginTop: 40, color: '#888' }}>
        <small>Note: Availability check uses simple HTTP status and may not be 100% accurate for every platform.</small>
      </footer>
    </div>
  )
}
