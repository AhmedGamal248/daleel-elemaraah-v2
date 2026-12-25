import { useEffect, useRef, useState } from "react";
import styles from "./FadeIn.module.css";

export default function FadeIn({
  children,
  className = "",
  delay = 0,
}) {
  const elementRef = useRef(null);
  const [isVisible, setIsVisible] = useState(
    () => typeof window === "undefined" || !("IntersectionObserver" in window),
  );
  const delayClass = styles[`delay${Math.min(Math.max(Math.round(delay * 10), 0), 5)}`];

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return undefined;

    if (!("IntersectionObserver" in window)) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(element);
        }
      },
      { rootMargin: "0px 0px -60px 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={elementRef}
      className={[
        styles.fadeIn,
        delayClass,
        isVisible ? styles.visible : "",
        className,
      ].filter(Boolean).join(" ")}
    >
      {children}
    </div>
  );
}
