import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds) {
  const [active, setActive] = useState(sectionIds[0]);

  useEffect(() => {
    const observers = [];
    const visibility = new Map();

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            visibility.set(id, entry.intersectionRatio);
          });
          let topId = sectionIds[0];
          let topRatio = 0;
          for (const sid of sectionIds) {
            const ratio = visibility.get(sid) || 0;
            if (ratio > topRatio) {
              topRatio = ratio;
              topId = sid;
            }
          }
          if (topRatio > 0) setActive(topId);
        },
        { threshold: [0.15, 0.35, 0.6, 0.85] }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, [sectionIds]);

  return active;
}
