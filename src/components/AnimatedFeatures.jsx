// src/components/AnimatedFeatures.jsx
import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AnimatedFeatures() {
  const containerRef = useRef(null);
  const headlineRef = useRef(null);
  const mockupRef = useRef(null);
  const extensionsRef = useRef(null);
  const tabsRef = useRef(null);
  const finalRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
          markers: false, 
        },
      });

      // Scene 1: Headline + Mockup
      tl.from(headlineRef.current, { y: 50, opacity: 0, duration: 1 })
        .from(mockupRef.current, { scale: 0.9, opacity: 0, duration: 1 }, "-=0.5");

      // Scene 2: Hide headline, show extensions
      tl.to(headlineRef.current, { y: -40, opacity: 0, duration: 0.5 })
        .from(extensionsRef.current.children, {
          y: 50,
          opacity: 0,
          duration: 1,
          stagger: 0.2,
        });

      // Scene 3: Hide extensions, show tabs
      tl.to(extensionsRef.current, { opacity: 0, duration: 0.5 })
        .from(tabsRef.current.children, {
          x: 100,
          opacity: 0,
          duration: 1,
          stagger: 0.2,
        });

      // Scene 4: Hide tabs, show final features
      tl.to(tabsRef.current, { opacity: 0, duration: 0.5 })
        .from(finalRef.current.children, {
          scale: 0.9,
          opacity: 0,
          duration: 1,
          stagger: 0.3,
        });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="animated-features" ref={containerRef}>
      <div className="sticky">
        {/* Scene 1 */}
        <h1 ref={headlineRef}>The browser built to be yours</h1>
        <div className="mockup" ref={mockupRef}>
          <p>This is the Chrome-style mockup area.</p>
        </div>

        {/* Scene 2 */}
        <div className="extensions" ref={extensionsRef}>
          <div className="ext-card">Google Translate</div>
          <div className="ext-card">Arts & Culture</div>
          <div className="ext-card">Grammarly</div>
          <div className="ext-card">Other Extensions…</div>
        </div>

        {/* Scene 3 */}
        <div className="tabs" ref={tabsRef}>
          <div className="tab">Project Alpha</div>
          <div className="tab">Portfolio</div>
          <div className="tab">Shopping List</div>
          <div className="tab">Travel Plans</div>
        </div>

        {/* Scene 4 */}
        <div className="final-features" ref={finalRef}>
          <div className="feature-card">🔐 Password Manager</div>
          <div className="feature-card">🛡️ Safety Check</div>
          <div className="feature-card">⚡ Fast Performance</div>
        </div>
      </div>
    </section>
  );
}
