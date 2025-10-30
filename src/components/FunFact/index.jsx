import React, { useEffect, useRef, useState } from 'react';

export default function FunFact({ number, title }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  // Helper: convert Arabic-Indic digits (٠١٢٣٤٥٦٧٨٩) to English (0123456789)
  const normalizeNumber = (str) => {
    const arabicToEnglishMap = {
      '٠': '0', '١': '1', '٢': '2', '٣': '3', '٤': '4',
      '٥': '5', '٦': '6', '٧': '7', '٨': '8', '٩': '9',
    };
    return str.replace(/[٠-٩]/g, (d) => arabicToEnglishMap[d] || d);
  };

  // Normalize and extract the number and suffix
  const normalized = normalizeNumber(number);
  const parsed = parseFloat(normalized.replace(/[^\d.]/g, '')) || 0;
  const suffix = number.replace(/[\d.٠-٩]/g, ''); // handles both Arabic & English numerals

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          animateCount();
          setHasAnimated(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasAnimated]);

  const animateCount = () => {
    let start = 0;
    const duration = 2000;
    const startTime = performance.now();

    const updateCount = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const current = Math.round(progress * parsed);
      setCount(current);

      if (progress < 1) requestAnimationFrame(updateCount);
    };

    requestAnimationFrame(updateCount);
  };

  // Format number based on current language (auto detects Arabic or English)
  const formatNumber = (num) => {
    // Detect Arabic numbers if user language is Arabic
    if (document.documentElement.lang?.startsWith('ar')) {
      return num.toLocaleString('ar-EG'); // shows Arabic numerals
    }
    return num.toLocaleString(); // default English
  };

  return (
    <div className="cs_funfact cs_style_1 text-center" ref={ref}>
      <h2 className="cs_funfact_number cs_fs_72">
        {formatNumber(count)}
        {hasAnimated ? suffix : ''}
      </h2>
      <p className="cs_funfact_title m-0 cs_heading_color">{title}</p>
    </div>
  );
}
