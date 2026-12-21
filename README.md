# Dynastic Root

**Interactive Estate, Heirship & Heritage Lineage App**

A Next.js console for the Briggs · Stewart · Philips lines of Trussville / Jefferson County, Alabama.

## Core Mechanics

- **Two-Record Gate** — A relationship only reaches `ETCHED_GOLD` when ≥ 2 distinct primary sources are confirmed. Live checklist simulation updates the gate in real time.
- **Overlays**
  - `LEGAL_ESTATE` — deeds, tax status, wills/estates, BLM GLO patents, Alabama heirs property / Auburn HE-0852
  - `CORROBORATION` — evidence count and promotion readiness
  - `BRANCH_LAYER` — Briggs / Stewart / Philips connections and alias checks
- **Dual Views** — WCAG-accessible Treegrid + Spatial coordinate map
- **Node Inspector** — status, confidence, effective record count, live verification checklist, notes
- **Seed Graph** — William L. Briggs (root) → Eddie Mae Stewart branch (Edward Stewart + Nine-Child Sibling Group) + Anna Ruth Briggs & Mary Philips land/heirs line

## Theme

Deep obsidian / forest surfaces with antique gold accents. Built for serious estate and heirship work.

## Guardrails

Nothing is verified until primary records prove it.  
No SSNs, passwords, private trust, banking, or ownership details belong in chat, email, or public materials.  
Drafts and this console are for technical, CPA, legal counsel, and Trustee review only.

## Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy

Connect this repo to Vercel (Hobby plan is free for personal use). Every push to `main` deploys automatically.

---

*Dynastic Root · Keep > The Echelon World · v1.3.0*
