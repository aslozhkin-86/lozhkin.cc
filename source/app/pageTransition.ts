/*
 * Page-to-page motion (cross-document view transitions, where the browser supports them).
 * Every other navigation stays immediate: the page itself swaps with no animation.
 * A popup-style page (PageSheet, `page-sheet`: the v4 case page and Contact) opens like the Popup: it rises from
 * the bottom over the page it was opened from, braking hard near the top; going back, it drops away quicker.
 * Off under reduced motion.
 *
 * Both are inlined in <head> by the root layout: the browser decides on the transition when the new page is
 * revealed, so the opt-in and the animation rules must already be there, before any stylesheet arrives.
 */
export const pageTransitionStyles = `
@view-transition { navigation: auto; }
[data-page-sheet] { view-transition-name: page-sheet; }
::view-transition-group(root), ::view-transition-old(root), ::view-transition-new(root) { animation: none; }
html:has([data-page-sheet])::view-transition-new(root) { opacity: 0; }
::view-transition-group(page-sheet) { animation: none; }
::view-transition-new(page-sheet) { animation: page-sheet-rise 760ms cubic-bezier(0.16, 1, 0.3, 1) both; }
::view-transition-old(page-sheet) { animation: page-sheet-drop 420ms cubic-bezier(0.5, 0, 0.75, 0) both; }
@keyframes page-sheet-rise { from { transform: translateY(100vh); } }
@keyframes page-sheet-drop { to { transform: translateY(100vh); } }
@media (prefers-reduced-motion: reduce) {
  ::view-transition-group(*), ::view-transition-old(*), ::view-transition-new(*) { animation: none !important; }
}
`;

/*
 * Marks a page that opened with a view transition, so its content can wait until the page has arrived (PageSheet).
 * A skipped transition rejects `ready`; that is expected, so it is caught.
 */
export const pageTransitionScript = `addEventListener("pagereveal",function(e){var t=e.viewTransition;document.documentElement.toggleAttribute("data-page-transition",!!t);if(t)t.ready.catch(function(){})})`;
