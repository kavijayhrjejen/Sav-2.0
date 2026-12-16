/**
 * Safe HTML & Legacy Markdown Lesson Content Renderer
 * Sanitizes admin-authored HTML with DOMPurify to prevent script execution
 * while allowing clean editorial styling, tables, callouts, lists, and images.
 */

import DOMPurify from 'dompurify';
import { escapeHtml } from './icons.js';

const ALLOWED_TAGS = [
  'div', 'section', 'article', 'header', 'footer', 'main', 'aside',
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  'p', 'br', 'hr', 'span', 'strong', 'b', 'em', 'i', 'u', 's', 'del', 'ins', 'mark', 'small', 'sub', 'sup',
  'ul', 'ol', 'li', 'dl', 'dt', 'dd',
  'table', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td', 'caption', 'colgroup', 'col',
  'blockquote', 'pre', 'code', 'figure', 'figcaption',
  'img', 'a', 'details', 'summary', 'abbr', 'cite', 'q', 'time',
];

const ALLOWED_ATTR = [
  'class', 'style', 'href', 'src', 'alt', 'title',
  'width', 'height', 'colspan', 'rowspan', 'align', 'valign',
  'target', 'rel', 'open', 'start', 'reversed', 'dir', 'lang',
  'loading', 'referrerpolicy',
];

const HTML_TAG_DETECT_RE =
  /<\/?(?:p|div|section|article|header|footer|h[1-6]|ul|ol|li|table|thead|tbody|tr|th|td|blockquote|br|hr|img|strong|b|em|i|u|mark|span|a|figure|figcaption|details|summary|pre|code)\b[^>]*>/i;

const SAFE_HREF_RE = /^(?:https?:|mailto:|tel:|\/|#)/i;
const SAFE_IMG_SRC_RE = /^(?:https?:|\/|data:image\/(?:png|jpeg|jpg|webp|gif);base64,[a-z0-9+/=\s]+$)/i;
const UNSAFE_CSS_RE = /(?:url\s*\(|expression\s*\(|@import|behavior\s*:|-moz-binding|javascript\s*:)/i;

let hooksRegistered = false;

function ensureSanitizerHooks() {
  if (hooksRegistered) return;
  hooksRegistered = true;

  DOMPurify.addHook('uponSanitizeAttribute', (node, data) => {
    const attrName = String(data.attrName || '').toLowerCase();
    const val = String(data.attrValue || '').trim();

    if (attrName === 'style') {
      if (UNSAFE_CSS_RE.test(val)) {
        data.keepAttr = false;
      }
      return;
    }

    if (attrName === 'href') {
      if (!SAFE_HREF_RE.test(val)) {
        data.keepAttr = false;
      }
      return;
    }

    if (attrName === 'src') {
      const tag = String(node.tagName || '').toLowerCase();
      if (tag !== 'img' || !SAFE_IMG_SRC_RE.test(val)) {
        data.keepAttr = false;
      }
    }
  });

  DOMPurify.addHook('afterSanitizeAttributes', (node) => {
    const tag = String(node.tagName || '').toLowerCase();
    if (tag === 'a' && node.getAttribute('target') === '_blank') {
      node.setAttribute('rel', 'noopener noreferrer');
    }
    if (tag === 'img') {
      node.setAttribute('referrerpolicy', 'no-referrer');
      if (!node.getAttribute('loading')) {
        node.setAttribute('loading', 'lazy');
      }
    }
  });
}

/**
 * Extracts inner body markup if the author pasted a complete HTML document.
 */
function unwrapFullHtmlDocument(input) {
  const bodyMatch = String(input || '').match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
  if (bodyMatch && bodyMatch[1]) {
    return bodyMatch[1].trim();
  }
  return String(input || '').trim();
}

export function isHtmlLessonContent(rawText) {
  return HTML_TAG_DETECT_RE.test(String(rawText || ''));
}

export function sanitizeLessonHtml(rawHtml) {
  ensureSanitizerHooks();
  const content = unwrapFullHtmlDocument(rawHtml);
  return DOMPurify.sanitize(content, {
    ALLOWED_TAGS,
    ALLOWED_ATTR,
    ALLOW_DATA_ATTR: false,
    FORBID_TAGS: ['script', 'style', 'iframe', 'object', 'embed', 'form', 'input', 'button', 'textarea', 'select', 'meta', 'link', 'base', 'svg', 'math'],
  });
}

function formatInlineMarkdown(txt) {
  return escapeHtml(txt).replace(
    /\*\*(.+?)\*\*/g,
    '<strong class="font-bold text-slate-900">$1</strong>'
  );
}

function renderSectionBlocks(bodyLines) {
  let html = '';
  let inList = false;
  let listTag = 'ul';

  const closeList = () => {
    if (inList) {
      html += `</${listTag}>`;
      inList = false;
    }
  };

  for (const line of bodyLines) {
    if (!line) {
      closeList();
      continue;
    }

    if (/^\{\{CROSS_SELL:[a-zA-Z0-9_-]+\}\}$/.test(line)) {
      continue;
    }

    const isBullet = line.startsWith('- ');
    const isOrdered = /^\d+\.\s/.test(line);

    if (isBullet || isOrdered) {
      const nextTag = isOrdered ? 'ol' : 'ul';
      if (!inList || listTag !== nextTag) {
        closeList();
        const listStyle =
          nextTag === 'ol'
            ? 'list-decimal pl-5 space-y-3.5 text-[15.5px] leading-[1.92] text-slate-700'
            : 'list-disc pl-5 space-y-3.5 text-[15.5px] leading-[1.92] text-slate-700';
        html += `<${nextTag} class="${listStyle}">`;
        inList = true;
        listTag = nextTag;
      }
      const itemText = isBullet ? line.slice(2) : line.replace(/^\d+\.\s/, '');
      html += `<li class="pl-1">${formatInlineMarkdown(itemText)}</li>`;
    } else {
      closeList();
      html += `<p class="text-[15.5px] leading-[1.95] text-slate-700">${formatInlineMarkdown(line)}</p>`;
    }
  }

  closeList();
  return html;
}

function renderLegacyMarkdownLesson(rawText, lang, segmented = false) {
  const lines = String(rawText || '')
    .split('\n')
    .map((l) => l.trim());

  // Group into clean topic sections whenever a "### " heading appears
  const sections = [];
  let current = { heading: '', lines: [] };

  for (const line of lines) {
    if (line.startsWith('### ')) {
      if (current.heading || current.lines.some(Boolean)) {
        sections.push(current);
      }
      current = { heading: line.slice(4).trim(), lines: [] };
    } else {
      current.lines.push(line);
    }
  }
  if (current.heading || current.lines.some(Boolean)) {
    sections.push(current);
  }

  if (sections.length === 0) {
    const emptyMsg = `<p class="text-[15px] text-slate-600">${lang === 'si' ? 'පාඩම් අන්තර්ගතය සූදානම් වෙමින් පවතී.' : 'Lesson guide content is ready.'}</p>`;
    return segmented
      ? `<div class="bg-white rounded-2xl border border-slate-200/95 shadow-[0_2px_8px_rgba(15,23,42,0.05)] p-6 sm:p-8">${emptyMsg}</div>`
      : emptyMsg;
  }

  if (segmented) {
    return `
      <div class="space-y-5 sm:space-y-6">
        ${sections
          .map((sec) => {
            const bodyHtml = renderSectionBlocks(sec.lines);
            return `
              <section class="bg-white rounded-2xl border border-slate-200/95 shadow-[0_2px_8px_rgba(15,23,42,0.05)] p-6 sm:p-8 space-y-5">
                ${
                  sec.heading
                    ? `<h2 class="text-[17.5px] sm:text-[19px] font-bold text-slate-900 leading-[1.52] pb-4 border-b border-slate-100">
                         ${formatInlineMarkdown(sec.heading)}
                       </h2>`
                    : ''
                }
                <div class="space-y-4">
                  ${bodyHtml}
                </div>
              </section>
            `;
          })
          .join('')}
      </div>
    `;
  }

  // Inline preview mode (e.g. inside Admin live preview pane)
  return `
    <div class="divide-y divide-slate-100">
      ${sections
        .map((sec, idx) => {
          const bodyHtml = renderSectionBlocks(sec.lines);
          return `
            <div class="${idx === 0 ? 'pb-5' : 'py-5'} space-y-3.5">
              ${
                sec.heading
                  ? `<h3 class="text-base sm:text-lg font-bold text-slate-900 leading-[1.52]">
                       ${formatInlineMarkdown(sec.heading)}
                     </h3>`
                  : ''
              }
              <div class="space-y-3.5">
                ${bodyHtml}
              </div>
            </div>
          `;
        })
        .join('')}
    </div>
  `;
}

/**
 * Renders either sanitized rich HTML or legacy Markdown cleanly.
 * Pass { segmented: true } on the main reader page to render each section as a calm, separated card.
 */
export function renderLessonContent(rawText, lang = 'si', options = {}) {
  const segmented = Boolean(options && options.segmented);
  const trimmed = String(rawText || '').trim();
  if (!trimmed) {
    const fallback = `<p class="text-[15px] text-slate-600">${lang === 'si' ? 'පාඩම් අන්තර්ගතය සූදානම් වෙමින් පවතී.' : 'Lesson guide content is ready.'}</p>`;
    return segmented
      ? `<div class="bg-white rounded-2xl border border-slate-200/95 shadow-[0_2px_8px_rgba(15,23,42,0.05)] p-6 sm:p-8">${fallback}</div>`
      : fallback;
  }

  if (isHtmlLessonContent(trimmed)) {
    const cleanHtml = sanitizeLessonHtml(trimmed);
    if (!cleanHtml.trim()) {
      const fallback = `<p class="text-[15px] text-slate-600">${lang === 'si' ? 'පාඩම් අන්තර්ගතය සූදානම් වෙමින් පවතී.' : 'Lesson guide content is ready.'}</p>`;
      return segmented
        ? `<div class="bg-white rounded-2xl border border-slate-200/95 shadow-[0_2px_8px_rgba(15,23,42,0.05)] p-6 sm:p-8">${fallback}</div>`
        : fallback;
    }
    const inner = `<div class="lesson-html-content">${cleanHtml}</div>`;
    return segmented
      ? `<div class="bg-white rounded-2xl border border-slate-200/95 shadow-[0_2px_8px_rgba(15,23,42,0.05)] p-6 sm:p-8">${inner}</div>`
      : inner;
  }

  return renderLegacyMarkdownLesson(trimmed, lang, segmented);
}
