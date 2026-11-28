export async function loadChannels() {
  const res = await fetch('data/channels.json', { cache: 'no-store' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  return data.filter(c => c.name && Array.isArray(c.sources) && c.sources.length);
}
