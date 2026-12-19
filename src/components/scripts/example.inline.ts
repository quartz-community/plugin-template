// ============================================================================
// Example Inline Script for Quartz Community Plugin
// ============================================================================
// This file demonstrates patterns commonly used in Quartz plugin client-side code.
// It is bundled as a string and injected via Component.afterDOMLoaded.
//
// Key patterns demonstrated:
// 1. Listening to Quartz's events ('nav', 'prenav', 'render', and 'popover' for previews)
// 2. Fetching content index data
// 3. DOM manipulation with cleanup
// 4. State persistence (localStorage/sessionStorage)
// 5. Keyboard shortcut handling
// 6. Proper event listener cleanup, and setting each element up once
// ============================================================================

// Helper: Remove all children from an element
function _removeAllChildren(element: Element) {
  while (element.firstChild) {
    element.removeChild(element.firstChild);
  }
}

// Helper: Simplify slug by removing trailing /index
function _simplifySlug(slug: string) {
  if (slug.endsWith("/index")) {
    return slug.slice(0, -6);
  }
  return slug;
}

// Helper: Get current page slug from URL
function getCurrentSlug() {
  let slug = window.location.pathname;
  if (slug.startsWith("/")) slug = slug.slice(1);
  if (slug.endsWith("/")) slug = slug.slice(0, -1);
  return slug || "index";
}

// Helper: Fetch content index (commonly needed for search, graph, explorer)
async function _fetchContentIndex() {
  try {
    const data = await fetchData;
    return data;
  } catch (error) {
    console.error("[Plugin] Error fetching content index:", error);
    return null;
  }
}

// Elements already set up. 'nav', 'render' and 'popover' can each reach the same element: setting
// it up again would add another listener (a click would run twice). Cleared by the cleanup that
// removes the listeners, so the next page sets them up again.
const ready = new WeakSet<Element>();
let shortcutBound = false;

// Example: a keyboard shortcut (Ctrl/Cmd + Shift + E), bound once per page
function keyboardHandler(e: KeyboardEvent) {
  if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "e") {
    e.preventDefault();
    console.log("[ExampleComponent] Keyboard shortcut triggered!");
    // Do something interesting here
  }
}

// Sets up the components in `root`: the page, or a popover preview of another page
function init(root: Document | Element = document) {
  const components = Array.from(root.querySelectorAll(".example-component")).filter(
    (component) => !ready.has(component),
  );
  if (components.length === 0) return;

  // Example: Track cleanup functions for event listeners
  const cleanupFns: Array<() => void> = [];

  if (!shortcutBound) {
    shortcutBound = true;
    document.addEventListener("keydown", keyboardHandler);
    cleanupFns.push(() => {
      document.removeEventListener("keydown", keyboardHandler);
      shortcutBound = false;
    });
  }

  // Example: Click handler with proper cleanup
  for (const component of components) {
    ready.add(component);
    const clickHandler = () => {
      console.log("[ExampleComponent] Clicked!");
    };
    component.addEventListener("click", clickHandler);
    cleanupFns.push(() => {
      component.removeEventListener("click", clickHandler);
      ready.delete(component);
    });
  }

  // Register cleanup with Quartz's cleanup system (runs before the next navigation)
  if (typeof window !== "undefined" && window.addCleanup) {
    window.addCleanup(() => {
      cleanupFns.forEach((fn) => fn());
    });
  }

  console.log("[ExampleComponent] Initialized", components.length, "component(s)");
}

// Listen to Quartz's events
// 'nav' fires after page navigation (including initial load)
document.addEventListener("nav", (e) => {
  const slug = e.detail?.url || getCurrentSlug();
  console.log("[ExampleComponent] Navigation to:", slug);
  init();
});

// 'render' fires when content changes in place (e.g. after encrypted-pages decrypts a page).
// Components already set up are skipped (see `ready`); only new ones are set up.
document.addEventListener("render", () => {
  init();
});

// 'popover' (Quartz 5.6+) fires when a popover preview of another page is added. Set up only
// what is inside the preview (`e.detail.element`): it stays in the page across navigations and
// is shown again without another event. Declared as an optional event in package.json.
document.addEventListener("popover", (e) => {
  const element = e.detail?.element;
  if (element) init(element);
});

// 'prenav' fires before navigation - use for saving state
document.addEventListener("prenav", () => {
  // Example: Save scroll position before navigation
  const component = document.querySelector(".example-component");
  if (component) {
    sessionStorage.setItem("exampleScrollTop", component.scrollTop?.toString() || "0");
  }
});
