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

  let timer, attempt = 0;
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
  function failed() {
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
      const network = navigator.connection;
      const mobile = matchMedia('(max-width: 800px), (pointer: coarse)').matches;
      const compact = mobile || network?.saveData || ['slow-2g','2g','3g'].includes(network?.effectiveType);
      video.poster = video.dataset.poster;
      video.preload = 'auto';
      video.src = compact ? open.href : open.dataset.hd;
      track.src = track.dataset.src;
      video.load();
    }
    if (video.ended) video.currentTime = 0;
    pending();
    // Keep play inside the tap event, before any network or asynchronous work.
    video.play()?.catch(() => {
      if (!modal.open || current !== attempt) return;
      if (video.error) failed();
      else message('Tap the play button or open the video directly.');
    });
  });
  video.addEventListener('waiting', pending);
  video.addEventListener('playing', () => message(''));
  video.addEventListener('error', failed);
  direct.addEventListener('click', () => video.pause());
  modal.querySelector('#close-film').addEventListener('click', () => modal.close());
  modal.addEventListener('click', event => {
    if (event.target === modal) modal.close();
  });
  modal.addEventListener('close', () => {
    ++attempt;
    video.pause();
    message('');
    transcript.open = false;
    open.focus({preventScroll:true});
  });
})();
