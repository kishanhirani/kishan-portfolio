# Changes and decisions

## 2026-11-30: WhatsApp and the no-phone-number rule
Kishan approved relaxing the no-phone-number rule for exactly one link: the WhatsApp `wa.me` link in the contact row.
The rule existed to keep client data from leaking, and Kishan's own contact details are fine to publish.
The only allowed pattern is `https://wa.me/919408088399`. `src/data/content.test.ts` enforces that no other phone number appears.
