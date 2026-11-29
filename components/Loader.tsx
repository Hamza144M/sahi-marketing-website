/**
 * Brand loading screen. Pure CSS: it fades out on its own after a moment,
 * without waiting for JavaScript, so it never delays the page on slow phones.
 */
export default function Loader() {
  return (
    <div aria-hidden className="site-loader fixed inset-0 z-[100] grid place-items-center bg-ink">
      <div className="flex flex-col items-center gap-5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo-nav.svg" alt="" width={490} height={262} className="h-auto w-64" fetchPriority="high" />
        <div className="h-[2px] w-40 overflow-hidden rounded-full bg-white/10">
          <div className="h-full origin-left bg-gradient-to-r from-red to-red-ember" style={{ animation: "loaderBar .35s cubic-bezier(.6,.1,.2,1) forwards" }} />
        </div>
      </div>
    </div>
  );
}
