'use client';

import { useEffect } from 'react';

export function ScrollMotion() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) return;

    document.documentElement.classList.add('nx-motion-ready');
    const observed = new WeakSet<Element>();
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });

    const scan = (root: ParentNode) => {
      root.querySelectorAll<HTMLElement>('.nx-scroll-reveal').forEach((node) => {
        if (observed.has(node)) return;
        observed.add(node);
        observer.observe(node);
      });
    };
    scan(document);
    const mutations = new MutationObserver((records) => {
      records.forEach((record) => record.addedNodes.forEach((node) => {
        if (node instanceof HTMLElement) {
          if (node.matches('.nx-scroll-reveal') && !observed.has(node)) {
            observed.add(node);
            observer.observe(node);
          }
          scan(node);
        }
      }));
    });
    mutations.observe(document.body, { childList: true, subtree: true });
    return () => {
      mutations.disconnect();
      observer.disconnect();
      document.documentElement.classList.remove('nx-motion-ready');
    };
  }, []);

  return null;
}
