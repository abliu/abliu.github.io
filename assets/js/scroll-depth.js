(() => {
  if (typeof window.umami?.track !== 'function') return;

  const milestones = [25, 50, 75, 100];
  let nextMilestone = 0;

  function trackScrollDepth() {
    const page = document.scrollingElement;
    const scrollableHeight = page.scrollHeight - page.clientHeight;
    if (scrollableHeight <= 0) return;

    // Allow one pixel for fractional scroll positions at the bottom.
    const depth = page.scrollTop >= scrollableHeight - 1
      ? 100
      : 100 * page.scrollTop / scrollableHeight;

    while (nextMilestone < milestones.length && depth >= milestones[nextMilestone]) {
      window.umami.track(`scroll-depth-${milestones[nextMilestone]}`);
      nextMilestone += 1;
    }

    if (nextMilestone === milestones.length) {
      window.removeEventListener('scroll', trackScrollDepth);
    }
  }

  window.addEventListener('scroll', trackScrollDepth, { passive: true });
})();
