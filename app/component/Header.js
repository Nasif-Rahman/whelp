'use client';

import { useEffect } from "react";
import NavBar from "./NavBar";
import HeroPage from "./HeroPage";
import { gsap } from "gsap";

export default function Header() {
  useEffect(() => {
    gsap.fromTo(".decorative-svg", { opacity: 0 }, { opacity: 1, duration: 2, ease: "power2.out" });
  }, []);

  return (
    <div className="relative overflow-hidden w-full min-h-screen">
<video
      ref={(el) => {
        if (el) {
          const playPromise = el.play();
          if (playPromise && typeof playPromise.then === "function") {
            playPromise.catch(() => {
              el.muted = true;
              el.play().catch(() => {});
            });
          }
        }
      }}
      className="absolute inset-0 w-full h-full object-cover -z-10 grayscale"
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
    >
        <source src="/videos/bg-video.mp4" type="video/mp4" />
        <source src="/videos/bg-video.webm" type="video/webm" />
      </video>

  <svg
      className="decorative-svg w-[40%] absolute left-0 top-0 pointer-events-none"
      viewBox="0 0 1040 987"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g filter="url(#filter0_f_4_13)">
        <ellipse cx="163.921" cy="169.252" rx="354.133" ry="134.789" transform="rotate(36.5717 163.921 169.252)" fill="#D9D9D9" fillOpacity="0.36" />
      </g>
      <defs>
        <filter id="filter0_f_4_13" x="-711.984" y="-648.248" width="1751.81" height="1635" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feGaussianBlur stdDeviation="290.15" result="effect1_foregroundBlur_4_13" />
        </filter>
      </defs>
    </svg>

      <svg
  className="decorative-svg w-[40%] absolute right-0 -bottom-2/5 pointer-events-none"
  viewBox="0 0 962 1556"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
>
  <g filter="url(#filter0_f_4_14)">
    <ellipse cx="836.712" cy="778.416" rx="354.133" ry="134.789" transform="rotate(36.5717 836.712 778.416)" fill="#D9D9D9" fillOpacity="0.36" />
  </g>
  <defs>
    <filter id="filter0_f_4_14" x="0.805847" y="0.915527" width="1671.81" height="1555" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
      <feFlood floodOpacity="0" result="BackgroundImageFix" />
      <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
      <feGaussianBlur stdDeviation="270.15" result="effect1_foregroundBlur_4_14" />
    </filter>
  </defs>
</svg>

      <NavBar />
      <HeroPage />
    </div>
  );
}
