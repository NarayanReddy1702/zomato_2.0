import React, { useEffect, useRef } from "react";

export default function VideoCard({
  item,
  index,
  videoRefs,      // forwarded ref array from parent: useRef([])
  onLike,         // (item) => ...
  onSave,         // (item) => ...
  onVisit,        // (id) => ...
  onComment,      // optional
}) {
  const vidRef = useRef(null);

  useEffect(() => {
    // store element in shared refs array
    if (!videoRefs || !videoRefs.current) return;
    videoRefs.current[index] = vidRef.current ?? null;

    const videoEl = vidRef.current;
    if (!videoEl) return;

    const options = { root: null, rootMargin: "0px", threshold: [0.55] };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const vid = entry.target;
        if (entry.intersectionRatio >= 0.55) {
          const p = vid.play();
          if (p && p.catch) p.catch(() => {});
          // pause others
          videoRefs.current.forEach((v) => {
            if (v && v !== vid) {
              try { v.pause(); } catch {}
            }
          });
        } else {
          try { vid.pause(); } catch {}
        }
      });
    }, options);

    observer.observe(videoEl);

    return () => {
      observer.disconnect();
      if (videoRefs && videoRefs.current) videoRefs.current[index] = null;
    };
  }, [index, videoRefs]);

  return (
    <section className="relative w-full snap-start min-h-screen flex items-center justify-center">
      <video
        ref={vidRef}
        className="absolute inset-0 w-full h-full object-cover"
        src={item.video}
        muted
        loop
        playsInline
        preload="auto"
      />
      <div className="absolute inset-0 bg-black/10" />

      <div className="absolute left-6 bottom-8 w-full max-w-xs sm:max-w-sm md:w-[40vw] bg-black/10 backdrop-blur-sm rounded-lg p-4 text-white">
        <h3 className="text-lg font-semibold line-clamp-1">{item.name}</h3>
        <p className="mt-2 text-sm opacity-90 line-clamp-2">{item.description}</p>
        <button
          onClick={() => onVisit?.(item.foodPartner)}
          className="inline-block mt-3 cursor-pointer bg-white text-black px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-200 transition"
        >
          Visit more
        </button>
      </div>

      <div className="absolute right-4 bottom-1/3 flex flex-col items-center space-y-6 z-50 text-white">
        <div className="flex flex-col items-center space-y-2">
          <button type="button" onClick={() => onLike?.(item)} aria-label="Like" className="focus:outline-none">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-9 w-9 cursor-pointer  text-white drop-shadow-md" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 10-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 000-7.78z" /></svg>
          </button>
          <span className="text-xs text-gray-200">{item.likeCount ?? (item.likes?.length ?? 0)}</span>
        </div>

        <div className="flex flex-col items-center space-y-2">
          <button type="button" onClick={() => onComment?.(item)} aria-label="Comment" className="focus:outline-none">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-9 w-9 cursor-pointer text-white drop-shadow-md" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.96 9.96 0 01-4.5-1L3 20l1-4.5A9.96 9.96 0 013 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
          </button>
          <span className="text-xs text-gray-200">{item.commentsCount ?? (item.comments?.length ?? 0)}</span>
        </div>

        <div className="flex flex-col items-center space-y-2">
          <button type="button" onClick={() => onSave?.(item)} aria-label="Save" className="focus:outline-none">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 cursor-pointer text-white drop-shadow-md" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 5v14l7-5 7 5V5a2 2 0 00-2-2H7a2 2 0 00-2 2z" /></svg>
          </button>
          <span className="text-xs text-gray-200">{item.saveCount ?? (item.saves?.length ?? 0)}</span>
        </div>
      </div>
    </section>
  );
}