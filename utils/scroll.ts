export const scrollToSection = (id: string) => {
  const target = document.getElementById(id);
  if (!target) return;
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const headerOffset = id === 'hero' ? 0 : 72;
  const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerOffset);
  window.scrollTo({
    top,
    behavior: prefersReduced ? 'auto' : 'smooth',
  });
};
