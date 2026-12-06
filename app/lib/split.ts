/**
 * Splits every text node under `root` into word > character spans, keeping any
 * nested elements (like <em>) intact. Returns the character spans for animation.
 * Words are overflow-masked via CSS (.w) so characters can slide up out of a mask.
 */
export function splitDOM(root: HTMLElement): HTMLElement[] {
  // Already split (React strict mode / Fast Refresh re-runs effects): reuse the
  // existing characters instead of nesting new ones inside them.
  if (root.dataset.splitDone) return Array.from(root.querySelectorAll<HTMLElement>(".c"));
  root.dataset.splitDone = "1";

  const chars: HTMLElement[] = [];
  root.setAttribute("aria-label", (root.textContent ?? "").replace(/\s+/g, " ").trim());

  const walk = (node: Node) => {
    Array.from(node.childNodes).forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        (child.textContent ?? "").split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(" "));
            return;
          }
          const word = document.createElement("span");
          word.className = "w";
          word.setAttribute("aria-hidden", "true");
          for (const ch of part) {
            const c = document.createElement("span");
            c.className = "c";
            c.textContent = ch;
            word.appendChild(c);
            chars.push(c);
          }
          frag.appendChild(word);
        });
        child.parentNode?.replaceChild(frag, child);
      } else if (child.nodeType === Node.ELEMENT_NODE && (child as HTMLElement).tagName !== "BR") {
        walk(child);
      }
    });
  };

  walk(root);
  return chars;
}
