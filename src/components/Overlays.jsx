// Scroll progress bar, custom cursor, film grain and the bottom-of-screen progressive blur.
export default function Overlays() {
  return (
    <>
      <div id="progress" />
      <div className="cur-dot" />
      <div className="cur-ring" />
      <div className="grain" />
      <div className="bblur" aria-hidden="true"><i /><i /><i /><i /><i /></div>
    </>
  );
}
