import { loadChannels } from './channels.js';
import { createPlayer } from './player.js';
import { showStatus, renderList, renderSources } from './ui.js';

const search = document.getElementById('search');
const player = createPlayer(document.getElementById('video'), document.getElementById('frame'), showStatus);
let channels = [];
let current = null;
let source = 0;

function refreshList() {
  const q = search.value.trim().toLowerCase();
  renderList(channels.filter(c => c.name.toLowerCase().includes(q)), current, select);
}

function select(channel, index = 0) {
  current = channel;
  source = index;
  refreshList();
  renderSources(channel, index, i => select(channel, i));
  player.load(channel.sources[index], channel.type);
}

search.addEventListener('input', refreshList);
document.getElementById('retry').addEventListener('click', () => select(current, source));

try {
  channels = await loadChannels();
  refreshList();
  if (channels.length) select(channels[0]);
} catch {
  document.getElementById('list').textContent = 'تعذّر تحميل قائمة القنوات';
}
