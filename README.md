🚀 Senior Frontend Interview – Core Web Vitals Q&A

This document contains commonly asked Frontend Interview Questions and Answers about Core Web Vitals from a Senior FE Engineer perspective.

📌 1. What Are Core Web Vitals?

Core Web Vitals are a set of performance metrics defined by Google to measure real-world user experience.

They focus on three key areas:

Loading performance

Visual stability

Responsiveness

📊 2. What Are the Current Core Web Vitals Metrics?
1️⃣ LCP – Largest Contentful Paint

Measures loading performance.

How long it takes for the largest visible element to appear.

✅ Good: ≤ 2.5s

2️⃣ CLS – Cumulative Layout Shift

Measures visual stability.

How much the layout shifts unexpectedly during loading.

✅ Good: ≤ 0.1

3️⃣ INP – Interaction to Next Paint

Measures responsiveness.

How long it takes for the UI to visually respond after user interaction.

✅ Good: ≤ 200ms

📌 3. Why Did INP Replace FID?

Previously, Google used FID (First Input Delay).

Problem:

FID only measured the delay before JavaScript started executing.

INP measures:

Input delay

Processing time

Rendering time

It reflects actual user-perceived responsiveness, not just JS start delay.

📌 4. How Do You Measure Core Web Vitals?
🔍 Tools:

Lighthouse

Chrome DevTools Performance Tab

PageSpeed Insights

Web Vitals Chrome Extension

Real User Monitoring (RUM)

As a senior engineer, I prefer:

Lab data (Lighthouse) during development

RUM in production

📌 5. What Causes Poor LCP?

Large unoptimized images

Blocking CSS/JS

Slow server response (TTFB)

Client-side rendering delays

Large API payloads

✅ How to Improve LCP

Optimize and compress images

Use modern formats (WebP/AVIF)

Preload critical assets

Reduce TTFB

Use SSR/SSG where appropriate

Lazy load non-critical images

📌 6. What Causes Poor CLS?

Images without width/height

Ads or dynamic content injected above existing content

Fonts loading late (FOIT/FOUT)

DOM manipulation after render

✅ How to Fix CLS

Always define width/height for images

Reserve space for dynamic content

Use font-display: swap

Avoid inserting elements above existing layout

📌 7. What Causes Poor INP?

Heavy synchronous JavaScript

Large loops

Expensive React re-renders

Large bundle sizes

Third-party scripts

Blocking main thread tasks

✅ How to Improve INP

Split heavy work

Use Web Workers

Memoize components (React.memo)

Use useMemo and useCallback

Virtualize large lists

Code splitting

Reduce dependency size

📌 8. How Does React Affect Core Web Vitals?

React itself is not slow.

But poor implementation can cause:

Large unnecessary re-renders → Bad INP

Client-only rendering → Bad LCP

Layout shift from dynamic rendering → Bad CLS

Senior-Level Practices:

Avoid unnecessary state updates

Use memoization strategically

Avoid rendering large lists without virtualization

Prefer SSR/Streaming for critical pages

Keep components pure and predictable

📌 9. How Would You Optimize a Slow React App?

My approach:

Step 1 – Measure

Use Lighthouse & DevTools to identify:

Long tasks

Render blocking resources

Large bundles

Step 2 – Fix Main Thread Blocking

Remove heavy sync loops

Move heavy logic to Web Worker

Step 3 – Optimize Rendering

Memoize components

Avoid prop drilling that triggers full re-renders

Use list virtualization

Step 4 – Optimize Network

Reduce payload size

Cache responses

Enable compression

Use CDN

Step 5 – Monitor in Production

Use Real User Monitoring to track real performance.

📌 10. What Is More Important: Performance or Clean Code?

As a senior engineer:

Performance is a feature.

But optimization should be:

Measured

Justified

Maintainable

Avoid premature optimization.
Focus on:

Critical rendering path

User-perceived performance

📌 11. How Do Core Web Vitals Impact SEO?

Core Web Vitals are part of Google’s Page Experience ranking signal.

While not the strongest ranking factor, they:

Improve crawl efficiency

Increase engagement

Reduce bounce rate

Improve conversion

Performance directly impacts business metrics.

📌 12. What Is the Critical Rendering Path?

The sequence of steps the browser takes to:

Parse HTML

Download CSS

Execute JS

Construct DOM & CSSOM

Render the page

Optimizing this path improves LCP.

📌 13. What Is Main Thread Blocking?

The browser runs JavaScript on a single main thread.

If a task takes >50ms:

It blocks user interaction

It increases INP and TBT

Long tasks are the biggest enemy of responsiveness.

📌 14. What Is TBT?

Total Blocking Time (Lab metric)

Measures how long the main thread is blocked between:

First Contentful Paint

Time to Interactive

TBT correlates strongly with INP.

📌 15. Senior-Level Summary Answer

If asked:

How do you approach Core Web Vitals optimization?

You can answer:

I start by measuring real user metrics, then identify bottlenecks in network, rendering, and main-thread blocking. I optimize critical resources first, reduce JavaScript execution time, prevent layout shifts, and continuously monitor production metrics. Performance improvements must align with business impact and user experience.

🧠 Quick Memory Summary

LCP → Loading speed

CLS → Visual stability

INP → Responsiveness

TBT → Main-thread blocking

TTFB → Server response time

🎯 Final Advice for Interviews

At Senior Level:

They are not testing definitions.

They are testing:

Your debugging strategy

Your optimization prioritization

Your understanding of browser internals

Your ability to balance performance and maintainability

🚀 End of Document

You can include this in your project as:

README.md

If you'd like, I can also create:

🔥 A practical coding interview version

🧪 A performance debugging scenario Q&A

🏗 A system design + performance discussion version

📦 A Lighthouse case study README
