// The launch link works as a straight MP4 link without JavaScript or dialog support.
(() => {
  const open = document.getElementById('watch-intro');
  const modal = document.getElementById('intro-player');
  if (!open || !modal?.showModal) return;
  const video = modal.querySelector('video');
  const track = video.querySelector('track');
  const transcript = modal.querySelector('details');
  const status = modal.querySelector('.film-status');
  const direct = modal.querySelector('.film-direct');
  if (!status || !direct) return;

  let timer, bufferTimer, attempt = 0;
  function message(text) {
    clearTimeout(timer);
    status.hidden = !text;
    status.querySelector('span').textContent = text;
  }
  function pending() {
    if (!modal.open || !status.hidden) return;
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (modal.open) message('Still loading? Try opening the video directly.');
    }, 4000);
  }
  function play(current) {
    pending();
    video.play()?.catch(error => {
      if (!modal.open || current !== attempt || error.name === 'AbortError') return;
      if (video.error) failed();
      else message('Tap the play button or open the video directly.');
    });
  }

  // On desktop, take a short head start. On slower connections, estimate
  // how much more of the film we need before we can finish in one pass.
  function prepare(current) {
    const start = performance.now();
    let lastChange = start, lastEnd = 0, firstSample;
    function check() {
      if (!modal.open || current !== attempt || video.error || !video.paused) return;
      const now = performance.now();
      const end = video.buffered.length ? video.buffered.end(0) : 0;
      if (end > lastEnd) {
        if (!firstSample) firstSample = { time: now, end };
        lastChange = now;
        lastEnd = end;
      }
      const elapsed = firstSample && (now - firstSample.time) / 1000;
      const rate = elapsed > 0.8 ? (end - firstSample.end) / elapsed : 1.5;
      const target = Math.max(6, video.duration * (1 - 0.7 * rate));
      // Some browsers only preload metadata until play is requested.
      // Let a busy first page load settle before falling back to native playback.
      const idle = video.networkState === video.NETWORK_IDLE || (video.readyState >= 1 && end < 0.5);
      const stopped = now - lastChange > (idle ? 2500 : 10000);
      if (end >= target || end >= video.duration - 0.1 || stopped) {
        message('');
        play(current);
        return;
      }
      if (status.hidden && now - start > 600) message('Buffering for smooth playback…');
      bufferTimer = setTimeout(check, 150);
    }
    check();
  }

  function failed() {
    clearTimeout(bufferTimer);
    if (!modal.open) return;
    message('Playback failed. Try the other file or read the transcript.');
    direct.href = video.src === open.href ? open.dataset.hd : open.href;
    transcript.open = true;
  }
  open.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    modal.showModal();
    event.preventDefault();
    const current = ++attempt;
    message('');
    direct.href = open.href;
    if (!video.hasAttribute('src') || video.error) {
      const mobile = matchMedia('(max-width: 800px), (pointer: coarse)').matches;
      video.poster = video.dataset.poster;
      video.preload = 'auto';
      video.src = mobile ? open.href : (open.dataset.stream || open.href);
      track.src = track.dataset.src;
      video.load();
    }
    if (video.ended) video.currentTime = 0;
    if (video.getAttribute('src') === open.dataset.stream && video.currentTime === 0 && video.readyState < 4) {
      // Keep the initial request inside the user gesture for Safari.
      video.play()?.catch(() => {});
      video.pause();
      prepare(current);
    } else {
      play(current);
    }
  });
  video.addEventListener('play', () => {
    if (!video.paused) clearTimeout(bufferTimer);
  });
  video.addEventListener('waiting', pending);
  video.addEventListener('playing', () => message(''));
  video.addEventListener('error', failed);
  direct.addEventListener('click', () => { clearTimeout(bufferTimer); video.pause(); });
  modal.querySelector('#close-film').addEventListener('click', () => modal.close());
  modal.addEventListener('click', event => {
    if (event.target === modal) modal.close();
  });
  modal.addEventListener('close', () => {
    ++attempt;
    clearTimeout(bufferTimer);
    video.pause();
    message('');
    transcript.open = false;
    open.focus({preventScroll:true});
  });
})();
