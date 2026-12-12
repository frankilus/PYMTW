// Fetch the media only on request. With scripts disabled the link opens the MP4.
(() => {
  const open = document.getElementById('watch-intro');
  const modal = document.getElementById('intro-player');
  if (!modal || !modal.showModal) return;
  const video = modal.querySelector('video');
  const track = video.querySelector('track');
  const transcript = modal.querySelector('details');
  open.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    modal.showModal();
    if (!video.hasAttribute('src')) {
      track.src = track.dataset.src;
      video.src = open.href;
    }
    if (video.ended) video.currentTime = 0;
    video.play().catch(() => { /* Native controls remain available. */ });
  });
  modal.querySelector('#close-film').addEventListener('click', () => modal.close());
  modal.addEventListener('click', event => {
    if (event.target === modal) modal.close();
  });
  video.addEventListener('error', () => { transcript.open = true; });
  modal.addEventListener('close', () => {
    video.pause();
    transcript.open = false;
    open.focus({preventScroll:true});
  });
})();
