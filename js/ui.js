const $ = id => document.getElementById(id);
const messages = { loading: 'جارٍ التحميل…', playing: 'قيد التشغيل', ready: 'اضغط زر التشغيل', error: 'تعذّر تشغيل البث' };

export function showStatus(state) {
  $('status').textContent = messages[state] ?? '';
  $('retry').hidden = state !== 'error';
}

function button(label, active, onClick) {
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = label;
  b.classList.toggle('active', active);
  b.addEventListener('click', onClick);
  return b;
}

export function renderList(channels, current, onSelect) {
  const items = channels.map(c => button(c.name, c === current, () => onSelect(c)));
  $('list').replaceChildren(...items);
  if (!items.length) $('list').textContent = 'لا توجد قنوات';
}

export function renderSources(channel, index, onSelect) {
  $('title').textContent = channel.name;
  $('sources').replaceChildren(
    ...channel.sources.map((_, i) => button(`مصدر ${i + 1}`, i === index, () => onSelect(i)))
  );
}
