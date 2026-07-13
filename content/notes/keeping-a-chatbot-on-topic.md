---
title: "Getting a chatbot to stay on topic"
date: "2026-07-02"
excerpt: "Notes from building a Llama-based assistant for university career services."
---

In summer 2024 I did a co-op with RIT Dubai career services, building a chatbot on Llama 3.0. One requirement shaped the whole project: it should answer questions about careers, CVs, and interviews, and refuse everything else. A university assistant that improvises on random topics is a liability, not a feature.

The refusing turned out to be harder than the answering. A system prompt alone doesn't hold up, students are creative. What held up was layers: restrict what content the model can see to career-services material, check the incoming question before it reaches the model, and make the refusal messages polite enough that getting declined doesn't feel like an error.

The other half of the job was everything around the model. The university provided cloud GPU compute, and I set up and ran inference on it. I also built a management interface with Next.js and FastAPI so staff could monitor conversations and step in when needed. Handing a black box to a non-technical team doesn't end well, and they were the ones who had to live with it after my co-op ended.

Looking back, the model was a small part of the system. Most of the work, and most of what made it usable, was the guardrails and the admin tooling around it.
