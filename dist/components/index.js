import { createRequire } from 'module';
import { jsx } from 'preact/jsx-runtime';

createRequire(import.meta.url);

// node_modules/@quartz-community/utils/dist/lang.js
function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

// src/components/styles/example.scss
var example_default = ".example-component {\n  padding: 8px 16px;\n  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\n  color: white;\n  border-radius: 4px;\n  font-weight: 600;\n  display: inline-block;\n}";

// src/components/scripts/example.inline.ts
var example_inline_default = 'function a(){let e=window.location.pathname;return e.startsWith("/")&&(e=e.slice(1)),e.endsWith("/")&&(e=e.slice(0,-1)),e||"index"}var r=new WeakSet,i=!1;function d(e){(e.ctrlKey||e.metaKey)&&e.shiftKey&&e.key.toLowerCase()==="e"&&(e.preventDefault(),console.log("[ExampleComponent] Keyboard shortcut triggered!"))}function l(e=document){let n=Array.from(e.querySelectorAll(".example-component")).filter(t=>!r.has(t));if(n.length===0)return;let o=[];i||(i=!0,document.addEventListener("keydown",d),o.push(()=>{document.removeEventListener("keydown",d),i=!1}));for(let t of n){r.add(t);let c=()=>{console.log("[ExampleComponent] Clicked!")};t.addEventListener("click",c),o.push(()=>{t.removeEventListener("click",c),r.delete(t)})}typeof window<"u"&&window.addCleanup&&window.addCleanup(()=>{o.forEach(t=>t())}),console.log("[ExampleComponent] Initialized",n.length,"component(s)")}document.addEventListener("nav",e=>{let n=e.detail?.url||a();console.log("[ExampleComponent] Navigation to:",n),l()});document.addEventListener("render",()=>{l()});document.addEventListener("popover",e=>{let n=e.detail?.element;n&&l(n)});document.addEventListener("prenav",()=>{let e=document.querySelector(".example-component");e&&sessionStorage.setItem("exampleScrollTop",e.scrollTop?.toString()||"0")});\n';
var ExampleComponent_default = ((opts) => {
  const { prefix = "", suffix = "", className = "example-component" } = opts ?? {};
  const Component = (props) => {
    const frontmatter = props.fileData?.frontmatter;
    const title = frontmatter?.title ?? "Untitled";
    const fullText = `${prefix}${title}${suffix}`;
    return /* @__PURE__ */ jsx("div", { class: classNames(className), children: fullText });
  };
  Component.css = example_default;
  Component.afterDOMLoaded = example_inline_default;
  return Component;
});

export { ExampleComponent_default as ExampleComponent };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map