# MAS Group Website Style Guide

This guide translates the visual language of the supplied MAS Group brochure into a practical website system. It is a **web interpretation of the brochure**, not an official corporate identity manual. Color values are recommended approximations from the artwork; confirm them against original brand files before using for print/signage.

## 1. Brand Character

The website should feel **industrial, engineered, precise, global, premium and dependable**. Avoid generic SaaS styling, playful illustration, excessive gradients, bubbly cards, oversized rounded corners, or startup-style pastel palettes.

The brochure's recurring visual system is: deep navy/steel-blue backgrounds, a high-energy red accent, crisp white space, heavy geometric headings, technical specification tables, large engineering imagery, and restrained industrial photography.

## 2. Recommended Color Tokens

```css
:root {
  --mas-navy-950: #061532;   /* primary dark background */
  --mas-navy-900: #0A1E45;   /* hero / section background */
  --mas-navy-800: #102A54;   /* cards and table headers */
  --mas-red-600:  #E5252A;   /* primary accent from brochure */
  --mas-red-700:  #C91F24;   /* hover / active */
  --steel-700:    #3E4B5B;
  --steel-500:    #758092;
  --steel-200:    #D8DEE7;
  --steel-100:    #EEF1F5;
  --white:        #FFFFFF;
  --black:        #111827;
}
```

### Usage
- Navy is the dominant brand field for hero, footer, global-presence and selected CTA bands.
- Red is an accent, not a background for entire pages. Use it for rules, active states, CTA buttons, metric highlights and emphasis words.
- White/near-white is the main content background for product and technical pages.
- Steel grays support tables, secondary text, dividers and metadata.

## 3. Typography

Fonts embedded in the brochure include **Poppins Bold, Roboto Regular/Bold, and Archivo Black**.

Recommended web hierarchy:

```css
--font-display: "Archivo Black", "Poppins", sans-serif;
--font-heading: "Poppins", sans-serif;
--font-body: "Roboto", Arial, sans-serif;
```

- Hero display: Archivo Black or Poppins 800, 48-72 px desktop, 34-44 px mobile.
- H1/H2: Poppins 700-800.
- H3/H4 and labels: Poppins 600-700.
- Body/specifications: Roboto 400-500.
- Table header: Poppins 600-700, often white on navy.
- Keep paragraphs readable: 65-78 characters per line, line-height about 1.55-1.7.

## 4. Signature Graphic Motifs

- Thin red horizontal rule under/next to major section headings.
- Navy section bars with red accent.
- Technical spec tables with dark navy header, light gray rows and high contrast borders.
- Photography and CAD/product renders should remain rectangular or use only a very small radius (0-8 px).
- Use subtle steel/blue overlays on full-bleed industrial photography to protect white text.
- Use the brochure's world-map visual for global-performance sections.

## 5. Layout System

Use a max content width of 1200-1320 px with generous horizontal breathing room.

Desktop product section template:
1. Eyebrow or section number.
2. Product title + one-line descriptor.
3. Two-column hero: engineering render on one side, technical summary / CTA on the other.
4. Technical specification table.
5. Product/gallery images.
6. Related solutions / next product.

Use alternating image/text alignment between major product blocks so a long product page does not feel repetitive.

## 6. Navigation

Recommended primary navigation:
- Home
- About
- Products
- Capabilities
- Global Presence
- Clients
- Contact

Products menu should group the brochure lines clearly:
- Cold Rolling Mills
- Continuous Galvanizing Lines
- Electrolytic Cleaning Lines
- Colour Coating Lines
- Push Pull Pickling Lines
- Rewinding cum Trimming Lines
- HR & CR Slitting Lines
- Cut-to-Length Lines
- Tension Levelling Lines
- RTO
- Specialized Equipment

Sticky desktop navigation is appropriate. Mobile navigation should be simple and fast rather than reproducing a large mega-menu in full.

## 7. Buttons and Links

Primary CTA: red fill, white text, square-to-small-radius corners.  
Secondary CTA: transparent/white with navy or white border depending on background.

Suggested labels:
- Explore Our Product Range
- View Technical Specifications
- Discuss Your Requirement
- Request a Proposal
- Contact Engineering Team

Avoid weak marketing CTAs such as “Learn More” when a more specific engineering action is possible.

## 8. Tables and Technical Data

Technical data is a core differentiator and should be visible, not hidden in accordions by default on desktop.

- Navy header row.
- Two-column Parameter / Specification layout.
- Strong row contrast but no zebra striping that feels spreadsheet-heavy.
- On mobile, allow horizontal scroll or convert each row into stacked label/value pairs.
- Preserve units exactly as approved.

## 9. Imagery Rules

Use the extracted assets from `images/`.

Priorities:
1. Actual installed line photography for credibility.
2. Clean 3D engineering renders for product explanation.
3. Detail/process photos only where they add technical understanding.
4. Client logos in a clean monochrome/white card grid if original logo colors clash.

Do not crop machinery so tightly that functional context disappears. Keep enough whitespace around CAD renders. Never stretch logos or equipment images.

## 10. Motion

Keep motion restrained and engineering-like:
- 150-250 ms hover transitions.
- Very subtle hero image parallax is acceptable.
- Numbers/metrics may animate once on view.
- No constant floating, bouncing, glowing or rotating UI elements.

## 11. Accessibility

- Target WCAG AA contrast.
- All equipment images need useful alt text, e.g. “6Hi reversing cold rolling mill 3D engineering render”.
- Do not rely on red alone to indicate state.
- Maintain keyboard navigation and visible focus states.
- Respect `prefers-reduced-motion`.

## 12. Responsive Behavior

- Desktop: technical, information-dense, strong side-by-side layouts.
- Tablet: two columns where practical; spec tables full width.
- Mobile: one column, large tap targets, compressed header, sticky contact CTA optional.
- Avoid burying technical specifications below excessively tall mobile imagery.

## 13. SEO / Content Model

Each product should have its own indexable route with:
- Unique title and meta description.
- H1 product name.
- Brief application summary.
- Key specifications.
- Image gallery.
- Related equipment.
- Clear inquiry CTA.

Recommended route examples: `/products/cold-rolling-mills`, `/products/continuous-galvanizing-lines`, etc.
