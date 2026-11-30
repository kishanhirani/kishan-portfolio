# Changes and decisions

## 2026-11-30: WhatsApp and the no-phone-number rule
Kishan approved relaxing the no-phone-number rule for exactly one link: the WhatsApp `wa.me` link in the contact row.
The rule existed to keep client data from leaking, and Kishan's own contact details are fine to publish.
The only allowed pattern is `https://wa.me/919408088399`. `src/data/content.test.ts` enforces that no other phone number appears.

## 2026-11-30: Session 6 decisions from Kishan
- Business names and addresses in the dashboard screenshots are public business details, so there is no privacy issue and no further masking of them is needed. Session 6 still replaced the visible test data (names, transactions, the test address in the Mamma screens, the phone number, personal names in the Platforms capture) with sample data, and left the rest as the product shows it.
- Both "Email me" buttons (nav and hero) are now "Contact me" and jump to the Contact section, which keeps the mailto email button and the GitHub, LinkedIn and WhatsApp links.
- Phone mockups are plain black iPhone bezels with a soft shadow, no white outlines.
- Map Ranking web tabs: Platforms is second. Connectors (the MCP screen) is queued for Session 6B as the third tab.
- Real platform logos: Kishan decided on 2026-11-30 to keep them exactly as the product shows them in the Platforms screen (Google, Facebook, Instagram, YouTube, TikTok), with no changes.

## 2026-11-30: Session 6B decisions
- The whimsical artsy pointer trail was dropped entirely by Kishan before any code was written. Session 6B now covers only the Connectors tab and the store links.
- Connectors (the MCP screen) is the third Map Ranking web tab, built from a masked real capture with the real Claude, ChatGPT and Gemini logos kept.
- Store buttons now appear on the Map Ranking, LVL UP, Mamma Healthcare and Calendar Budget panels, and Map Ranking also has an "Open the web dashboard" button. Mamma Healthcare shows Google Play only because no App Store listing exists. LVL UP's App Store listing is India only, so its link uses the `/in/` storefront.

