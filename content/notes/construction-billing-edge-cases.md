---
title: "Construction billing has more edge cases than you think"
date: "2026-06-28"
excerpt: "What I ran into building an Odoo 19 module for a construction firm."
---

Last winter I built a custom Odoo 19 module for a construction firm, part-time through Zamakan Consultancies. The brief sounded contained: bills of quantities, structured billing, subcontract management, project tracking.

The bills of quantities are where the time went. A BOQ is a huge itemized list of everything a project needs, and almost every line can change after the contract is signed. Quantities get remeasured on site. Rates get renegotiated. A subcontractor takes over part of the scope, and suddenly the same line item lives in two agreements with different rates and different billing schedules.

Odoo gives you a lot out of the box: invoicing, accounting, approval chains. The real work is deciding what deserves to be its own model and what should stay a field on something that already exists. I got this wrong before I got it right, and the version that survived was the one tested against a real project's data instead of my assumptions.

The most useful hours of the whole engagement were the ones spent sitting next to the person who actually does the billing. She walked me through her process in an afternoon, and none of it was written down anywhere.

If you're doing ERP work: resist custom code until the standard flow genuinely breaks. Every model you add is something the client has to maintain after you're gone.
