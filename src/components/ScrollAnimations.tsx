"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function ScrollAnimations() {
  const pathname = usePathname();

  useEffect(() => {
    const cleanupFunctions: Array<() => void> = [];

    function initializeAnimations() {
      const animatedElements = document.querySelectorAll<HTMLElement>(
        ".animate-reveal, .animate-reveal-delayed",
      );
      const pointerElements = document.querySelectorAll<HTMLElement>(".step-card, .lift-card, .magnetic-button");
      const parallaxElements = document.querySelectorAll<HTMLElement>("[data-parallax]");
      const progressBar = document.querySelector<HTMLElement>(".scroll-progress-bar");
      const cursorGlow = document.querySelector<HTMLElement>(".cursor-glow");

      animatedElements.forEach((element, index) => {
        element.style.setProperty("--reveal-delay", `${Math.min(index * 80, 420)}ms`);
        element.classList.remove("is-visible");
      });

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.08,
          rootMargin: "0px 0px -4% 0px",
        },
      );

      animatedElements.forEach((element) => observer.observe(element));
      cleanupFunctions.push(() => observer.disconnect());

      function updateMouse(event: MouseEvent) {
        if (cursorGlow) {
          cursorGlow.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
          cursorGlow.style.opacity = "1";
        }
      }

      function updatePointerGlow(event: MouseEvent) {
        const target = event.currentTarget as HTMLElement;
        const rect = target.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        const rotateX = ((y / rect.height) - 0.5) * -8;
        const rotateY = ((x / rect.width) - 0.5) * 8;

        target.style.setProperty("--x", `${x}px`);
        target.style.setProperty("--y", `${y}px`);
        target.style.setProperty("--tilt-x", `${rotateX}deg`);
        target.style.setProperty("--tilt-y", `${rotateY}deg`);
        target.classList.add("is-tilting");
      }

      function resetPointerGlow(event: MouseEvent) {
        const target = event.currentTarget as HTMLElement;
        target.style.setProperty("--tilt-x", "0deg");
        target.style.setProperty("--tilt-y", "0deg");
        target.classList.remove("is-tilting");
      }

      function updateScroll() {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollable > 0 ? window.scrollY / scrollable : 0;

        if (progressBar) {
          progressBar.style.transform = `scaleX(${progress})`;
        }

        parallaxElements.forEach((element) => {
          const speed = Number(element.dataset.parallax ?? "0.12");
          const rect = element.getBoundingClientRect();
          const offset = (window.innerHeight / 2 - rect.top) * speed;
          element.style.transform = `translate3d(0, ${offset}px, 0)`;
        });
      }

      window.addEventListener("mousemove", updateMouse, { passive: true });
      window.addEventListener("scroll", updateScroll, { passive: true });
      window.addEventListener("resize", updateScroll);
      cleanupFunctions.push(() => {
        window.removeEventListener("mousemove", updateMouse);
        window.removeEventListener("scroll", updateScroll);
        window.removeEventListener("resize", updateScroll);
      });

      pointerElements.forEach((element) => {
        element.addEventListener("mousemove", updatePointerGlow);
        element.addEventListener("mouseleave", resetPointerGlow);
      });
      cleanupFunctions.push(() => {
        pointerElements.forEach((element) => {
          element.removeEventListener("mousemove", updatePointerGlow);
          element.removeEventListener("mouseleave", resetPointerGlow);
        });
      });

      updateScroll();
      window.requestAnimationFrame(() => {
        animatedElements.forEach((element) => {
          if (element.getBoundingClientRect().top < window.innerHeight) {
            element.classList.add("is-visible");
          }
        });
      });
    }

    const timeoutId = window.setTimeout(initializeAnimations, 80);

    return () => {
      window.clearTimeout(timeoutId);
      cleanupFunctions.forEach((cleanup) => cleanup());
    };
  }, [pathname]);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" suppressHydrationWarning>
        <div className="scroll-progress-bar" />
      </div>
      <div className="cursor-glow" aria-hidden="true" suppressHydrationWarning />
    </>
  );
}
