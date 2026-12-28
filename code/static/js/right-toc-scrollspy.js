// JP + CoPilot: 2025-12-18 Thu: Add per-page ToC in a sticky right panel  (5 of 5)
// Scrollspy for the right-side Table of Contents (Relearn + Hugo)
// Highlights the ToC item that corresponds to the heading nearest the top.
// Works with Hugo's .TableOfContents markup (<nav id="TableOfContents"> ...)
// and the IDs Hugo assigns to headings.  See: gohugo.io TableOfContents docs.
// Patch 2026-02-14: Avoid initial load "jump" and fixed-header overlap.

(function () {
  const tocAside = document.getElementById('right-toc');
  if (!tocAside) return;

  // --- Settings -------------------------------------------------------------
  // If you DO want to reflect the active heading in the URL (e.g., for sharing),
  // leave this true. If you don't care, set to false to guarantee no hash updates.
  const WRITE_HASH = true;

  // If you have a fixed header/topbar, set a safe padding here (px).
  // Alternatively, set via CSS: html { scroll-padding-top: 64px; }
  const SCROLL_PADDING_TOP_PX = 64;

  // Only start updating the hash after the user has actually scrolled
  let userHasScrolled = false;

  // Skip the very first IntersectionObserver callback (initial paint)
  let initialCallbackSkipped = false;

  // --- Build map from heading id -> LI in ToC --------------------------------
  const linkEls = tocAside.querySelectorAll('a[href^="#"]');
  const liById = new Map();
  for (const a of linkEls) {
    const href = a.getAttribute('href');
    if (!href) continue;
    const id = decodeURIComponent(href.slice(1));
    const li = a.closest('li');
    if (id && li) liById.set(id, li);
  }

  // Find actual headings in the document by ID
  const headings = Array.from(liById.keys())
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (headings.length === 0) return;

  // --- Accessibility / active classes ---------------------------------------
  const clearActive = () => {
    tocAside
      .querySelectorAll('li.active, li.active-ancestor, a[aria-current="true"]')
      .forEach((el) => {
        el.classList.remove('active', 'active-ancestor');
        if (el.tagName === 'A') el.setAttribute('aria-current', 'false');
        const a = el.querySelector('a[aria-current="true"]');
        if (a) a.setAttribute('aria-current', 'false');
      });
  };

  const activate = (id) => {
    const li = liById.get(id);
    if (!li) return;

    clearActive();
    li.classList.add('active');

    const a = li.querySelector('a[href="#' + CSS.escape(id) + '"]');
    if (a) a.setAttribute('aria-current', 'true');

    let parentLi = li.parentElement?.closest('li');
    while (parentLi) {
      parentLi.classList.add('active-ancestor');
      parentLi = parentLi.parentElement?.closest('li');
    }

    // Update hash WITHOUT causing a scroll jump:
    // - Only after userHasScrolled
    // - Only if WRITE_HASH
    // - Avoid redundant writes
    if (WRITE_HASH && userHasScrolled && window.location.hash !== '#' + id) {
      if (history.replaceState) {
        history.replaceState(null, '', '#' + id);
      } else {
        // Fallback if needed (shouldn't be necessary in modern browsers):
        const x = window.scrollX, y = window.scrollY;
        window.location.hash = id;
        window.scrollTo(x, y);
      }
    }
  };

  // --- IntersectionObserver --------------------------------------------------
  // We push the threshold band upward by using scroll-padding-top and rootMargin
  // so the "active" heading is picked when it reaches a comfortable area below
  // the fixed header. Negative top margin raises the activation zone.
  const observer = new IntersectionObserver(
    (entries) => {
      // Skip the first invocation on initial paint
      if (!initialCallbackSkipped) {
        initialCallbackSkipped = true;
        return;
      }

      const visible = entries.filter((e) => e.isIntersecting);
      if (visible.length) {
        // Pick the heading closest to the top (smallest boundingClientRect.top)
        const topMost = visible.reduce((prev, cur) =>
          prev.boundingClientRect.top <= cur.boundingClientRect.top ? prev : cur
        );
        activate(topMost.target.id);
      }
    },
    {
      root: null,
      // Move the activation band down by the header height:
      // top margin negative = activation occurs after it passes below header padding
      rootMargin: `-${SCROLL_PADDING_TOP_PX}px 0px -60% 0px`,
      threshold: [0, 0.25, 0.5, 0.75, 1],
    }
  );

  // Observe headings used by the ToC
  headings.forEach((h) => observer.observe(h));

  // Detect real user scroll before allowing hash updates
  const onFirstScroll = () => {
    userHasScrolled = true;
    window.removeEventListener('scroll', onFirstScroll, { passive: true });
  };
  window.addEventListener('scroll', onFirstScroll, { passive: true });

  // --- Optional: CSS safety net for fixed headers ----------------------------
  // If your CSS already sets this, you can drop the line below.
  // This helps native anchor jumps (e.g., when a user clicks a ToC link).
  try {
    const currentScrollPadding = getComputedStyle(document.documentElement).scrollPaddingTop;
    if (!currentScrollPadding || currentScrollPadding === '0px') {
      document.documentElement.style.scrollPaddingTop = SCROLL_PADDING_TOP_PX + 'px';
    }
  } catch (_) {
    /* no-op; CSS safety net is best-effort */
  }
})();
