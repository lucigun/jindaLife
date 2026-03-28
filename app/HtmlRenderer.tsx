"use client";

import { useEffect, useRef } from "react";

export default function HtmlRenderer({ htmlContent }: { htmlContent: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // By default, React's dangerouslySetInnerHTML does not execute <script> tags.
    // We need to extract them and re-insert them so the browser evaluates them.
    const scripts = containerRef.current.querySelectorAll("script");
    scripts.forEach((oldScript) => {
      const newScript = document.createElement("script");
      
      Array.from(oldScript.attributes).forEach((attr) => {
        newScript.setAttribute(attr.name, attr.value);
      });
      
      newScript.appendChild(document.createTextNode(oldScript.innerHTML));
      
      if (oldScript.parentNode) {
        oldScript.parentNode.replaceChild(newScript, oldScript);
      }
    });

    return () => {
      // Cleanup is optional, but setting to undefined is safer than delete
      // @ts-ignore
      window.toggleCategory = undefined;
      // @ts-ignore
      window.currentActive = undefined;
    };
  }, [htmlContent]);

  return <div ref={containerRef} dangerouslySetInnerHTML={{ __html: htmlContent }} />;
}
