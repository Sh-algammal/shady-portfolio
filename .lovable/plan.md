# Green Network Operations Portfolio

Restyle Shady Algammal's existing portfolio around a green network-operations / cybersecurity identity while retaining all existing resume content, image, CV, project links, certifications, and contact form.

## Build
- Add a one-time, session-scoped glitch intro with keyboard/tap skip and immediate skip for reduced-motion preferences.
- Replace the red/charcoal styling with near-black green, lime accents, monospace typography, square frames, subtle scanlines, restrained hex rain, and green terminal-style labels.
- Add the fixed system ticker, Cairo clock, shell-prompt brand/navigation, boot-log hero, portrait treatment, and animated OSI layer scan.
- Reorder portfolio content to About → Skills → Certifications → Projects → Experience → Contact; prioritize networking/security without removing content.
- Keep the existing database backup for contact submissions and add a honeypot. Prepare email notifications to shadyalgmmal@gmail.com through Lovable app email once the sender domain is configured.

## Email setup
The requested sender subdomain is not currently configured. Open the email setup flow for `emailme.shady-algammal.tech`; continue the app-email setup after the user completes it. Until then, form submissions continue to save in the database, but email delivery cannot be verified or enabled.

## Technical details
Keep the one-page TanStack Start layout and existing data/components. Add focused portfolio components for global visual effects and terminal widgets; use client effects for browser-only behavior and respect reduced motion. Validate the preview at desktop and mobile sizes, confirm no horizontal overflow, and verify form persistence plus email delivery when setup is available.
