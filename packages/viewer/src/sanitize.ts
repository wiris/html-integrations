import DOMPurify from "dompurify";
import {
  MATHML_EXTRA_TAGS,
  MATHML_EXTRA_ATTRIBUTES,
} from "@wiris/mathtype-html-integration-devkit/src/mathmlallowlist";

/**
 * Sanitize untrusted HTML to prevent XSS injections.
 * @param {string} html - Untrusted html to be sanitized.
 * @returns {DocumentFragment} Sanitized fragment.
 */
export function parseMathMLSafely(html: string): DocumentFragment {
  const sanitizedHTML = DOMPurify.sanitize(html, {
    USE_PROFILES: { mathMl: true },
    ADD_TAGS: MATHML_EXTRA_TAGS,
    ADD_ATTR: MATHML_EXTRA_ATTRIBUTES,
    RETURN_DOM_FRAGMENT: true,
  });

  // If DOMPurify outputs null, return nothing rather than something unsanitized.
  return sanitizedHTML ?? document.createDocumentFragment();
}
