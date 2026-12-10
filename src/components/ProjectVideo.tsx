"use client";

import { useState } from "react";
import { Play } from "lucide-react";

/** A YouTube preview for wide screens: shows the thumbnail and loads the player only on click. */
export default function ProjectVideo({ youtubeId, title }: { youtubeId: string; title: string }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="hidden md:block w-full max-w-2xl mx-auto mb-3 aspect-video rounded-xl overflow-hidden border border-border/60 bg-black">
      {playing ? (
        <iframe
          className="w-full h-full"
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play video: ${title}`}
          className="group/video relative block w-full h-full"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- a remote thumbnail, not worth an image-optimizer entry */}
          <img
            src={`https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`}
            alt=""
            loading="lazy"
            className="w-full h-full object-cover opacity-90 group-hover/video:opacity-100 transition-opacity"
          />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="w-14 h-14 rounded-full bg-black/60 border border-white/30 flex items-center justify-center group-hover/video:scale-110 group-hover/video:bg-accent/80 transition-all">
              <Play size={22} className="text-white ml-1" fill="currentColor" />
            </span>
          </span>
          <span className="absolute left-3 bottom-3 text-[11px] font-mono text-white/90 bg-black/60 px-2 py-0.5 rounded-md">
            Watch the demo
          </span>
        </button>
      )}
    </div>
  );
}
