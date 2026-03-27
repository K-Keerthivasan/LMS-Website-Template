"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const BACK_URL = "https://k2digitalmedia.ca";
const LOGO_URL = "/Logo.png";

export function DemoBanner() {
  const pathname = usePathname();
  const [sideOpen, setSideOpen] = useState(true);
  const topStripRef = useRef<HTMLDivElement>(null);
  const footerStripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (pathname.startsWith("/admin")) {
      document.documentElement.style.setProperty("--k2-demo-top-offset", "0px");
      document.documentElement.style.setProperty("--k2-demo-bottom-offset", "0px");
      return;
    }

    const updateOffsets = () => {
      const topHeight = topStripRef.current?.offsetHeight ?? 34;
      const bottomHeight = footerStripRef.current?.offsetHeight ?? 30;

      document.documentElement.style.setProperty("--k2-demo-top-offset", `${topHeight}px`);
      document.documentElement.style.setProperty("--k2-demo-bottom-offset", `${bottomHeight}px`);
    };

    updateOffsets();

    const observer = new ResizeObserver(updateOffsets);

    if (topStripRef.current) {
      observer.observe(topStripRef.current);
    }

    if (footerStripRef.current) {
      observer.observe(footerStripRef.current);
    }

    window.addEventListener("resize", updateOffsets);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateOffsets);
      document.documentElement.style.setProperty("--k2-demo-top-offset", "0px");
      document.documentElement.style.setProperty("--k2-demo-bottom-offset", "0px");
    };
  }, [pathname]);

  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <>
      <div id="k2-nav-strip" ref={topStripRef}>
        <span className="k2-dot" aria-hidden="true" />
        <span className="k2-nav-copy">This is a demo site built by</span>
        <Link id="k2-nav-brand" href={BACK_URL} target="_blank" rel="noopener noreferrer">
          K2 Digital Media
        </Link>
        <span className="k2-divider" aria-hidden="true">
          /
        </span>
        <Link
          id="k2-nav-back"
          className="k2-back-btn"
          href={BACK_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          Go Back
        </Link>
      </div>

      <div id="k2-side-wrap">
        <button
          id="k2-side-tab"
          type="button"
          onClick={() => setSideOpen((open) => !open)}
          aria-controls="k2-side-panel"
          aria-expanded={sideOpen}
          aria-label="Toggle demo panel"
        >
          <span className="k2-arrow" id="k2-arrow" aria-hidden="true">
            {sideOpen ? ">" : "<"}
          </span>
          Demo
        </button>

        <div
          id="k2-side-panel"
          className={sideOpen ? undefined : "k2-closed"}
          aria-hidden={!sideOpen}
        >
          <div className="k2-logo-wrap">
            <img id="k2-side-logo" src={LOGO_URL} alt="K2 Digital Media" />
          </div>
          <div className="k2-badge">
            <span className="k2-badge-dot" aria-hidden="true" />
            Demo Site
          </div>
          <p className="k2-text">
            This is a demo built by <strong>K2 Digital Media</strong>
          </p>
          <Link
            id="k2-side-cta"
            className="k2-cta"
            href={BACK_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Back to K2DM
          </Link>
        </div>
      </div>

      <div id="k2-footer-strip" ref={footerStripRef}>
        <img id="k2-footer-logo" src={LOGO_URL} alt="K2 Digital Media" />
        <span className="k2-footer-copy">Demo by</span>
        <Link
          id="k2-footer-brand"
          className="k2-f-brand"
          href={BACK_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          K2 Digital Media
        </Link>
        <span className="k2-f-divider" aria-hidden="true">
          |
        </span>
        <Link
          id="k2-footer-link"
          className="k2-f-link"
          href={BACK_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          Visit Main Site
        </Link>
      </div>
    </>
  );
}
