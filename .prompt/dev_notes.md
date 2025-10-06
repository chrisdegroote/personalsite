# .prompt/dev_notes.md

###  Prompt Log 1 — Formatting and Layout Cleanup  
**Prompt:**  
> Review all HTML files for consistency in indentation, spacing, and header hierarchy. Ensure `<header>`, `<nav>`, `<main>`, and `<footer>` are properly structured, and align padding and margins in CSS to create a balanced, readable layout on both desktop and mobile.

**AI Output (summary):**  
Suggested uniform indentation, normalized `<main>` regions across all pages, and added media queries to improve spacing at smaller screen widths. Proposed consistent margins between `<section>` and `.card` elements.

**Decision:** *Accepted with modification.*  
I accepted the layout adjustments and indentation suggestions because they improved readability, but I removed redundant margin rules to avoid overlap between stacked sections. After implementing the changes, I verified spacing and alignment at both 360 px and 1080 px widths. The result was a cleaner, more consistent visual rhythm without affecting responsiveness or semantic structure.

---

###  Prompt Log 2 — Content Integration and Image Placement  
**Prompt:**  
> Add professional content to each page using my LinkedIn details. Include my bio, career summary, and real project descriptions. Insert images (headshot, project screenshots) into the `/images` folder and ensure all `<img>` tags include descriptive alt text.

**AI Output (summary):**  
Drafted concise paragraphs for the About and Resume pages and created placeholders for profile and project images with `alt` attributes. Added semantic `<figure>` elements and centered images with flexbox alignment.

**Decision:** *Accepted.*  
I used the generated structure but replaced placeholders with real content from my LinkedIn profile and resume. I added a professional headshot and two project images that represent my Crowe ERP work and the YMCA Teams implementation. I reviewed all alt text for accuracy and context, focusing on meaningful descriptions instead of generic phrases. A Lighthouse accessibility audit confirmed compliance with alt text and semantic image markup.

---

###  Prompt Log 3 — Contact Form Validation and Redirect  
**Prompt:**  
> Audit contact.html and scripts.js for validation completeness. Add `minlength="8"` and `required` attributes to confirm password. Use JavaScript to validate field values, show inline error messages, and redirect to thankyou.html upon successful submission.

**AI Output (summary):**  
Provided code for email format validation, password equality checking, and a success redirect using `window.location.href = 'thankyou.html'`. Included `aria-live="polite"` attributes to make error messages accessible to screen readers.

**Decision:** *Accepted with modification.*  
I merged the confirm password logic and added required attributes as recommended. I simplified the email regex to ensure better browser compatibility. Testing in Chrome and Edge confirmed that errors appear near each field, and the form redirects correctly once all entries are valid. I maintained visual focus states and clear error messaging for accessibility.

---

###  Prompt Log 4 — Design Enhancement and Accessibility Pass  
**Prompt:**  
> Apply a cohesive Kelley Blue and Emerald accent palette. Add `:focus-visible` outlines, hover states, and ensure color contrast meets WCAG AA standards. Optimize button spacing and card responsiveness.

**AI Output (summary):**  
Updated CSS variables to define brand colors, improved hover lift and scale effects, and added focus outlines for keyboard users. Proposed media query adjustments at 900 px and 480 px for smoother scaling.

**Decision:** *Accepted.*  
I adopted the palette and implemented hover and focus-visible enhancements exactly as proposed. I validated color contrast using WebAIM’s contrast checker and ensured all text passed WCAG AA standards. I tested the layout at various widths and confirmed that focus indicators appeared clearly when navigating by keyboard.

---

###  Prompt Log 5 — Footer and Navigation Consistency  
**Prompt:**  
> Ensure all pages share the same header and footer. Include GitHub repo link in the footer and highlight the current page with `aria-current="page"`.

**AI Output (summary):**  
Generated a consistent `<header>` and `<footer>` template with an active state style and `aria-current="page"` attributes.

**Decision:** *Accepted.*  
I implemented the shared header and footer on every page to guarantee a uniform user experience. I added my GitHub repository link to the footer for transparency and portfolio reference. I confirmed that the current page correctly highlights in the navigation bar, improving orientation and accessibility.

---

# Reflection  

Using AI as a coding collaborator transformed how I approached this project. Instead of spending time on repetitive setup, I focused on structure, clarity, and presentation. The AI helped identify small inconsistencies that would have been easy to miss in manual review, such as spacing alignment and semantic tag usage. I also relied on it for support in accessibility improvements, especially for alt text and focus states, which made the overall site much more user-friendly.

However, I learned that AI does not always produce code that fits within academic or professional assignment requirements. For instance, some initial outputs ignored password validation details or created overly complex media queries that made the CSS harder to maintain. I caught and corrected these through manual testing and validation. I ran the finished site through Chrome’s Lighthouse and W3C validators to ensure it met both accessibility and syntax standards.

Where AI saved me the most time was in formatting and layout corrections. I used its recommendations as a foundation and then layered in my own branding elements like Kelley Blue and Emerald tones to create a cohesive visual identity. I wrote and refined the copy personally so it reflected my professional voice and matched my LinkedIn experience. Each change was intentional and consistent with the project’s tone and purpose. This project reminded me that AI works best as an accelerator, not a substitute, and that meaningful oversight is what turns generated content into professional, high-quality work.

Overall, I gained a more systematic workflow. I approached every AI suggestion as a design proposal, validated its logic, and measured it against both user experience and rubric expectations. The process reinforced that the human element—judgment, creativity, and accountability—is what makes an AI-supported project truly successful.

