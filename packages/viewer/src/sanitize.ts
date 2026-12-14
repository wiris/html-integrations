import DOMPurify from "dompurify";

/**
 * MathML elements that DOMPurify leaves out of its allowlist but MT needs.
 */
const MATHML_EXTRA_TAGS = [
  "maction",
  "maligngroup",
  "malignmark",
  "mlongdiv",
  "mscarries",
  "mscarry",
  "msgroup",
  "mstack",
  "msline",
  "msrow",
  "semantics",
  "annotation",
  "annotation-xml",
  "mprescripts",
  "none",
];

/**
 * MathML v3 attributes missing from DOMPurify's allowlist + global attributes used in formulas.
 */
const MATHML_EXTRA_ATTRIBUTES = [
  "actiontype",
  "alignmentscope",
  "alttext",
  "background",
  "cd",
  "charalign",
  "charspacing",
  "class",
  "color",
  "columnalign",
  "columnspacing",
  "columnwidth",
  "crossout",
  "decimalpoint",
  "definitionurl",
  "edge",
  "equalcolumns",
  "equalrows",
  "fontfamily",
  "fontsize",
  "fontstyle",
  "fontweight",
  "form",
  "framespacing",
  "groupalign",
  "indentalign",
  "indentalignfirst",
  "indentalignlast",
  "indentshift",
  "indentshiftfirst",
  "indentshiftlast",
  "indenttarget",
  "infixlinebreakstyle",
  "linebreak",
  "linebreakmultchar",
  "linebreakstyle",
  "lineleading",
  "location",
  "longdivstyle",
  "minlabelspacing",
  "mode",
  "overflow",
  "position",
  "shift",
  "side",
  "stackalign",
  "style",
  "superscriptshift",
  "type",
  "valign",
  "xref",
];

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
