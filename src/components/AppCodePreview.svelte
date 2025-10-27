<script lang="ts">
  const { html, css } = $props<{ html: string; css: string }>();

  let activeTab = $state<"html" | "css">("html");
  let copied = $state(false);

  const extractCss = (value: string) => {
    const trimmed = (value ?? "").trim();
    if (!trimmed) return "";
    const matches = Array.from(trimmed.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi));
    if (matches.length) {
      return matches.map((m) => (m[1] ?? "").trim()).filter(Boolean).join("\n\n");
    }
    return trimmed;
  };

  let cssOnly = $derived(extractCss(css));

  function formatHtml(input: string): string {
    if (!input) return "";
    const voidTags = new Set([
      "area","base","br","col","embed","hr","img","input","link","meta","param","source","track","wbr"
    ]);

    // Split into tags and text
    const tokens = input
      .replace(/\n+/g, " ")
      .replace(/>\s+</g, "><")
      .split(/(<[^>]+>)/g)
      .map((t) => t.trim())
      .filter(Boolean);

    let indent = 0;
    const lines: string[] = [];

    for (const tok of tokens) {
      if (tok.startsWith("<")) {
        const isClosing = /^<\//.test(tok);
        const isSelfClosing = /\/>$/.test(tok);
        const isDoctypeOrComment = /^<!|^<\?/.test(tok) || /^<!--/.test(tok);

        let tagName = "";
        const m = tok.match(/^<\/?\s*([a-zA-Z0-9-]+)/);
        if (m) tagName = m[1].toLowerCase();

        if (isClosing) {
          indent = Math.max(0, indent - 1);
        }

        const pad = "  ".repeat(indent);
        lines.push(pad + tok);

        if (!isClosing && !isSelfClosing && !isDoctypeOrComment && !voidTags.has(tagName)) {
          indent++;
        }
      } else {
        const text = tok.replace(/\s+/g, " ").trim();
        if (text) {
          lines.push("  ".repeat(indent) + text);
        }
      }
    }

    return lines.join("\n");
  }

  function formatCss(input: string): string {
    if (!input) return "";
    // Normalize spacing around braces and semicolons, then indent
    let s = input
      .replace(/\s+/g, " ")
      .replace(/\s*{\s*/g, " {\n")
      .replace(/\s*}\s*/g, "\n}\n")
      .replace(/\s*;\s*/g, ";\n")
      .replace(/\n{2,}/g, "\n");

    const lines = s.split("\n").map((l) => l.trim());
    let indent = 0;
    const out: string[] = [];
    for (let line of lines) {
      if (!line) continue;
      if (line.startsWith("}")) indent = Math.max(0, indent - 1);
      out.push("  ".repeat(indent) + line);
      if (line.endsWith("{")) indent++;
    }
    return out.join("\n");
  }

  let prettyHtml = $derived(formatHtml(html));
  let prettyCss = $derived(formatCss(cssOnly));

  async function copyCurrent() {
    try {
      const text = activeTab === "html" ? prettyHtml : prettyCss;
      await navigator.clipboard.writeText(text);
      copied = true;
      setTimeout(() => (copied = false), 1200);
    } catch {}
  }
</script>

<div class="code-preview">
  <div class="code-toolbar">
    <div class="tabs" role="tablist" aria-label="Code tabs">
      <button
        class:active={activeTab === "html"}
        class="tab"
        onclick={() => (activeTab = "html")}
        role="tab"
        aria-selected={activeTab === "html"}
        aria-controls="panel-html"
        id="tab-html"
      >HTML</button>
      <button
        class:active={activeTab === "css"}
        class="tab"
        onclick={() => (activeTab = "css")}
        role="tab"
        aria-selected={activeTab === "css"}
        aria-controls="panel-css"
        id="tab-css"
      >CSS</button>
    </div>
    <button class="copy-btn" onclick={copyCurrent} aria-live="polite">
      {copied ? "Copied!" : "Copy"}
    </button>
  </div>

  <div class="panel" id="panel-html" role="tabpanel" aria-labelledby="tab-html" hidden={activeTab !== "html"}>
    <pre><code>{prettyHtml}</code></pre>
  </div>
  <div class="panel" id="panel-css" role="tabpanel" aria-labelledby="tab-css" hidden={activeTab !== "css"}>
    <pre><code>{prettyCss}</code></pre>
  </div>
</div>

<style>
  .code-preview {
    display: flex;
    flex-direction: column;
    width: 100%;
    max-width: 840px;
    border: 1px solid var(--secondary-color);
    border-radius: 12px;
    background: #fff;
    overflow: hidden;
    box-shadow: 0px 2px 6px 0px rgba(116, 69, 26, 0.15);
  }

  .code-toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
    padding: 0.5rem;
    background: #faf7f3;
    border-bottom: 1px solid var(--secondary-color);
  }

  .tabs {
    display: flex;
    gap: 0.25rem;
  }

  .tab {
    background: transparent;
    color: var(--secondary-color);
    border: 1px solid transparent;
    padding: 0.4rem 0.75rem;
    border-radius: 8px;
    cursor: pointer;
  }

  .tab:hover {
    background: rgba(116, 69, 26, 0.08);
  }

  .tab.active {
    background: #fff;
    border-color: var(--secondary-color);
  }

  .copy-btn {
    background-color: var(--primary-color);
    color: #fff;
    padding: 0.4rem 0.9rem;
    border-radius: 8px;
  }

  .copy-btn:hover {
    background-color: var(--primary-color-hover);
  }

  .panel {
    width: 100%;
    max-height: 380px;
    overflow: auto;
    background: #0b1020;
    color: #dbeafe;
  }

  pre {
    margin: 0;
    padding: 1rem 1.25rem;
    font-size: 14px;
    line-height: 1.6;
    white-space: pre-wrap;
    word-break: break-word;
  }
</style>
