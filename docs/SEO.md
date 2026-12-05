# SEO: page metadata

Every page sets its own metadata through `pageMeta()` in `src/lib/seo.ts`: the title, the description, the canonical URL, and the Open Graph / Twitter tags that WhatsApp, LinkedIn, Facebook and X read for link previews.

Guidelines:
- Keep the full title under about 60 characters and the description under about 155, so Google doesn't cut them off.
- Preview images are 1200×630 JPEGs in `public/og/`.
- After changing a page's title, regenerate its preview image so the two match.

| Page | URL | Title (chars) | Description (chars) | Preview image |
| --- | --- | --- | --- | --- |
| Root chooser | `/` | Azuma Solutions \| Financial, Tax & Digital Solutions (52) | Azuma Solutions: U.S. tax, bookkeeping and financial planning, and digital services from SaaS and websites to Shopify, social media and ads. (140) | `/og/home.jpg` |
| Finance home | `/finance` | U.S. Tax, Bookkeeping & Financial Planning \| Azuma Solutions (60) | U.S. tax preparation, bookkeeping and financial planning for small businesses, startups, individuals and international owners. (126) | `/og/finance.jpg` |
| Finance services | `/services` | Tax, Accounting & CFO Services \| Azuma Solutions (48) | Tax returns and planning, bookkeeping, financial statements, forecasting, corporate structuring and audit support for U.S. and international clients. (149) | `/og/services.jpg` |
| About | `/about` | About the Firm & Partners \| Azuma Solutions (43) | A U.S.-registered tax and accounting firm with offices in Chicago and Pakistan, led by partners Arsalan Zahid, Umair Mughal and Shahzeb Khan. (141) | `/og/about.jpg` |
| Insights | `/insights` | Insights: Tax & Finance Updates \| Azuma Solutions (49) | Plain-English tax and finance guidance for small businesses and international owners, from the accountants at Azuma Solutions. (126) | `/og/insights.jpg` |
| Article: tax planning 2025 | `/insights/tax-planning-strategies-small-businesses-2025` | Top 5 tax planning strategies for small businesses in 2025 (58) | Five practical ways small businesses can lower their tax bill and stay compliant, from the Managing Partner of Azuma Solutions. (127) | `/og/insights-tax-planning-strategies-small-businesses-2025.jpg` |
| Careers | `/careers` | Careers \| Azuma Solutions (25) | Join Azuma Solutions, a growing tax and finance firm serving clients in the U.S. and worldwide. Send your resume to info@azumasolution.com. (139) | `/og/careers.jpg` |
| Contact | `/contact` | Contact & Book a Free Consultation \| Azuma Solutions (52) | Book a free consultation with Azuma Solutions. Call +1 (920) 473-1934, WhatsApp us, or email info@azumasolution.com. (116) | `/og/contact.jpg` |
| Privacy policy | `/privacy` | Privacy Policy \| Azuma Solutions (32) | How Azuma Solutions collects, uses and protects the information you share with us, including tax return information, and the choices you have. (142) | `/og/privacy.jpg` |
| Terms of use | `/terms` | Terms of Use \| Azuma Solutions (30) | The terms for using the Azuma Solutions website. Content here is general information; services are provided only under a signed engagement letter. (146) | `/og/terms.jpg` |
| Disclaimer | `/disclaimer` | Disclaimer \| Azuma Solutions (28) | Content on the Azuma Solutions website, including Insights articles, is general information only. It isn't tax, legal or financial advice. (138) | `/og/disclaimer.jpg` |
| Digital home | `/digital` | Azuma Digital Solutions \| SaaS, Web, Shopify & Ads (50) | SaaS development, websites and maintenance, Shopify stores, social media marketing, Meta and Google ads, and LinkedIn branding for growing businesses. (150) | `/og/digital.jpg` |
| Digital contact | `/digital/contact` | Start a Project \| Azuma Digital Solutions (41) | Tell us about your website, store, app or marketing. Call, WhatsApp or send the form and we'll reply with a scope and a fixed price. (132) | `/og/digital-contact.jpg` |
| SaaS Development | `/digital/services/saas-development` | SaaS Development \| Azuma Digital Solutions (42) | Custom SaaS products built to scale, from MVP to multi-tenant platform: architecture, front and back end, logins, billing and cloud hosting. (140) | `/og/digital-saas-development.jpg` |
| Web Development & Maintenance | `/digital/services/web-development-maintenance` | Web Development & Maintenance \| Azuma Digital Solutions (55) | Fast, secure websites and ongoing care: design and build, updates, security patches, monitoring, speed audits and steady improvements. (134) | `/og/digital-web-development-maintenance.jpg` |
| Shopify & E-commerce | `/digital/services/shopify-ecommerce` | Shopify & E-commerce Stores \| Azuma Digital Solutions (53) | Shopify stores built to sell: store builds, theme and app customization, checkout optimization and integrations, designed around conversion. (140) | `/og/digital-shopify-ecommerce.jpg` |
| Social Media & Digital Marketing | `/digital/services/social-media-marketing` | Social Media & Digital Marketing \| Azuma Digital Solutions (58) | Social media content and campaigns that build real audiences: strategy, publishing and community work tied to measurable goals. (127) | `/og/digital-social-media-marketing.jpg` |
| Meta & Google Ads | `/digital/services/meta-google-ads` | Meta & Google Ads \| Azuma Digital Solutions (43) | Meta and Google ads built for return, not just reach: account structure, creative testing, tracking setup and ongoing optimization. (131) | `/og/digital-meta-google-ads.jpg` |
| LinkedIn Branding | `/digital/services/linkedin-branding` | LinkedIn Branding \| Azuma Digital Solutions (43) | LinkedIn branding for founders and companies: profile positioning, thought-leadership content and targeted outreach for B2B visibility. (135) | `/og/digital-linkedin-branding.jpg` |

The 404 page has the title "Page not found | Azuma Solutions". It has no canonical URL, and Next.js marks it `noindex`.

## Site-wide
- **Favicon:** `src/app/favicon.ico` (16, 32 and 48 px) and `src/app/icon.png` (512 px).
- **Structured data:** the root page has `Organization` and `WebSite` data (the site name for Google). The finance home adds `Organization` + `AccountingService`. Inner pages have `BreadcrumbList`, the services page has `OfferCatalog`, and the article has `Article`.
- **Sitemap and robots:** `/sitemap.xml` lists every page, and `/robots.txt` allows everything except the hidden form file.
