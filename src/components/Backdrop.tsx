// The lit ground behind a page hero: a faint grid fading out from the top, and a cyan-violet glow.
// Place it first inside a "relative overflow-hidden" element; the content after it needs "relative".
const Backdrop = () => (
  <>
    <div aria-hidden="true" className="absolute inset-0 bg-grid pointer-events-none" />
    <div aria-hidden="true" className="absolute inset-0 hero-glow pointer-events-none" />
  </>
);

export default Backdrop;
