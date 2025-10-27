<script lang="ts">
  import { onMount } from "svelte";

  const { html, css } = $props<{ html: string; css: string }>();

  let frame: HTMLIFrameElement | null = null;

  const extractCss = (value: string) => {
    const trimmed = (value ?? "").trim();
    if (!trimmed) return "";
    const matches = Array.from(trimmed.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi));
    if (matches.length) {
      return matches.map((m) => (m[1] ?? "").trim()).filter(Boolean).join("\n\n");
    }
    return trimmed;
  };

  function writePreview(content: string) {
    if (!frame) return;
    const doc = frame.contentDocument || frame.contentWindow?.document;
    if (!doc) return;

    doc.open();
    doc.write(content);
    doc.close();
  }

  let cssOnly = $derived(extractCss(css));
  let frameContent = $derived(`<!doctype html>
<html lang="en">
  <head>
    <meta charset=\"utf-8\" />
    <meta name=\"viewport\" content=\"width=device-width,initial-scale=1\" />
    <style>
      html, body { margin: 0; padding: 0; }
      body { font-family: Lato, Tahoma, Geneva, Verdana, sans-serif; padding: 16px; }
      ${cssOnly}
    </style>
  </head>
  <body>
    ${html}
  </body>
</html>`);

  onMount(() => {
    writePreview(frameContent);
  });

  $effect(() => {
    writePreview(frameContent);
  });
</script>

<div class="result-preview">
  <div class="preview-toolbar">
    <span class="label">Result</span>
  </div>
  <iframe class="preview-frame" bind:this={frame} title="Result preview" />
  <div class="hint">This preview is isolated in an iframe.</div>
  
</div>

<style>
  .result-preview {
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

  .preview-toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
    padding: 0.5rem 0.75rem;
    background: #faf7f3;
    border-bottom: 1px solid var(--secondary-color);
  }

  .label {
    font-size: 14px;
    color: var(--secondary-color);
    font-weight: 600;
  }

  .preview-frame {
    width: 100%;
    height: 360px;
    border: none;
    background: #fff;
  }

  .hint {
    padding: 0.5rem 0.75rem;
    font-size: 12px;
    color: #6b7280;
    background: #f8fafc;
    border-top: 1px solid #e5e7eb;
  }
</style>
