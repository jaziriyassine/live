export function createPlayer(video, onStatus) {
  let hls = null;
  let events = null;

  function destroy() {
    events?.abort();
    hls?.destroy();
    hls = null;
    video.pause();
    video.removeAttribute('src');
    video.load();
  }

  function load(url) {
    destroy();
    events = new AbortController();
    const { signal } = events;
    onStatus('loading');
    video.addEventListener('playing', () => onStatus('playing'), { signal });
    video.addEventListener('waiting', () => onStatus('loading'), { signal });
    const play = () => video.play().catch(() => onStatus('ready'));

    if (window.Hls?.isSupported()) {
      let recovered = false;
      hls = new Hls();
      hls.on(Hls.Events.MANIFEST_PARSED, play);
      hls.on(Hls.Events.ERROR, (_e, data) => {
        if (!data.fatal) return;
        if (data.type === Hls.ErrorTypes.MEDIA_ERROR && !recovered) {
          recovered = true;
          hls.recoverMediaError();
        } else {
          hls.stopLoad();
          onStatus('error');
        }
      });
      hls.loadSource(url);
      hls.attachMedia(video);
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.addEventListener('loadedmetadata', play, { signal });
      video.addEventListener('error', () => onStatus('error'), { signal });
      video.src = url;
    } else {
      onStatus('error');
    }
  }

  return { load };
}
