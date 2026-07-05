// The page scrolls inside drei's ScrollControls container, not the window.
// BackgroundScene (inside the Canvas) publishes that container here so DOM UI
// (Navbar, hero button) can drive it.
export const scrollState = { el: null as HTMLElement | null };

export const scrollToSection = (id: string) => {
  const el = scrollState.el;
  const target = document.getElementById(id);
  if (!el || !target) return;
  // offsetTop is layout-based (content space), so it stays correct even while
  // the damped scroll transform is mid-glide — unlike getBoundingClientRect.
  el.scrollTo({ top: target.offsetTop, behavior: 'smooth' });
};
