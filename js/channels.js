export async function loadChannels() {
  const res = await fetch('data/channels.json', { cache: 'no-store' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  return (data.channels ?? [])
    .map(c => ({ ...c, sources: [...new Set([c.url, ...(c.servers ?? [])].filter(Boolean))] }))
    .filter(c => c.name && c.sources.length);
}
