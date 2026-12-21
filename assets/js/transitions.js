/* Page transitions. The browser animates between real pages (cross-document view transitions);
   this only tells it which link becomes the page title. Without support, links load as normal. */
(() => {
  const root = document.documentElement, key = url => url && new URL(url, location.href).href;
  function start(transition, otherUrl) {
    const links = [...document.querySelectorAll('.landing nav a')];
    links.forEach(a => { a.style.viewTransitionName = a.href === key(otherUrl) ? 'title' : ''; });
    root.classList.add('moving');
    const tidy = () => { root.classList.remove('moving'); links.forEach(a => { a.style.viewTransitionName = ''; }); };
    transition.ready.catch(() => {});   // the browser may skip the animation, for example in a background tab
    transition.finished.then(tidy, tidy);
  }
  addEventListener('pageswap', e => { if (e.viewTransition) start(e.viewTransition, e.activation?.entry?.url); });
  addEventListener('pagereveal', e => {
    root.classList.remove('moving');
    if (!e.viewTransition) return;
    root.classList.add('arrive');   // skip the drawing-in when coming back from a subpage
    start(e.viewTransition, window.navigation?.activation?.from?.url);
  });
})();
