// Trailers: our own poster and a play button until it's pressed, so nothing loads from YouTube before that; then
// the youtube-nocookie.com player takes its place and plays. Without JavaScript the link just opens YouTube.
document.querySelectorAll('a.yt[data-yt]').forEach(function (a) {
  a.addEventListener('click', function (e) {
    e.preventDefault();
    var f = document.createElement('iframe');
    f.className = 'trailer';
    f.src = 'https://www.youtube-nocookie.com/embed/' + a.dataset.yt + '?autoplay=1&rel=0&playsinline=1';
    f.title = a.getAttribute('aria-label');
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    a.replaceWith(f);
  });
});
