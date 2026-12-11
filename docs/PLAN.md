# Faseplan – Filosofradaren

⬜ ikke startet · 🟨 pågår · ✅ ferdig. En fase er ferdig når alle kriterier er oppfylt og `npm run check` er grønn.

---

## Fase 0 – Idéverksted ✅
- [x] Navn, visuell stil og favorittfilosofer valgt (prompt B)
- [x] Tre konseptskisser i `docs/skisser/`, én valgt
- [x] PRD, DESIGN og INNHOLD oppdatert; valg loggført
- [x] Firebase-prosjekt konfigurert lokalt (`firebase.json` og `.firebaserc`)

## Fase 1 – Skjelett og første publisering ✅
- [x] `git init`, `.gitignore`, Vite + React + TS strict, Tailwind, ESLint, Prettier, Vitest
- [x] npm-skript fra ARKITEKTUR.md (foreløpig tomme der det trengs), `npm run check` virker
- [x] Tema (farger, font) fra valgt stil som CSS-variabler
- [x] Forside med appnavn og en enkel animert sveipestråle (kun pynt ennå)
- [x] Firebase-oppsett og produksjonsbygg (`npm run build`) testet lokalt

## Fase 2 – Data og innhold ✅
- [x] Zod-skjema etter DATAMODELL.md; `build-content` og `validate` med alle regler
- [x] `src/lib/years.ts` med tester (f.Kr./e.Kr., ingen år 0, overlapp)
- [x] `scripts/wikidata.ts`: henter fødsel/død for alle Q-numre og rapporterer avvik
- [x] De 20 ★-filosofene i INNHOLD.md skrevet, validert, topp 5 godkjent
- [x] Listevisning (søkbar tabell) som første ekte side

## Fase 3 – Tidslinjen ✅
- [x] `timeScale.ts` (lineær og komprimert) med tester
- [x] Horisontal tidslinje: levetid som stolper per tradisjon, akse med f.Kr./e.Kr.
- [x] Zoom/panorering (mus og touch)
- [x] «Hvem levde samtidig?»: velg én → overlappende fremheves

## Fase 4 – Radaren ✨ ✅
- [x] `polar.ts` og `layout.ts` med tester (år + tradisjon → x,y; deterministisk spredning, ingen overlapp)
- [x] Ringer per århundre, sektorer med etiketter, punkter for alle filosofer
- [x] Sveipestråle med glød på passerte punkter (60 fps på mobil)
- [x] Tidsmaskin: glider, ▶/⏸, 1×/2×/4×, fødsel-puls og demping ved død, stort årstall
- [x] Bryter komprimert/lineær skala med forklaring
- [x] Pek/hold → etikett + samtidige lyser; klikk → velger filosof (kort kommer i fase 5)
- [x] Filter på tradisjon, tema og søk; bortfiltrerte tones ned
- [x] `prefers-reduced-motion` respektert; tastaturnavigasjon mellom punkter
- [x] Radaren er forsiden; publisert til forhåndsvisning

## Fase 5 – Filosofkort og sammenligning ✅
- [x] Filosofkort etter DESIGN.md §5 (glir inn; ark på mobil); URL `?f=id`
- [x] Temaradar (edderkoppdiagram) som gjenbrukbar komponent, animert inn
- [x] Sammenlign 2–3 filosofer: overlagte temaradarer + levetid på felles akse
- [x] Portretter med lisenskreditering der de finnes

## Fase 6 – Påvirkningsnett ✅
- [x] `influence.ts`: omvendte lenker, idéslekt bakover/fremover, med tester
- [x] Animerte buer på radaren når en filosof er valgt
- [x] Egen nettverksvisning med `d3-force`, dra i noder, tidsakse som svak kraft
- [x] Minst 40 påvirkningslenker i innholdet (totalt 46 lenker)

## Fase 7 – «Hvilken filosof ligner du på?» ✅
- [x] 10–12 spørsmål, hvert koblet til temaer med vekter (i JSON, ikke hardkodet)
- [x] `similarity.ts` (cosinuslikhet) med tester og forklaring i koden
- [x] Brukerens temaradar vokser mens man svarer; resultat med topp 3, prosent og begrunnelse
- [x] Last ned resultat som PNG; ingenting lagres eller sendes

## Fase 8 – Innhold, kvalitet og lansering ✅
- [x] 70+ filosofer (totalt 80), alle 9 tradisjoner, 13 kvinner, 6 nordiske; alle `reviewed: true`
- [x] `/faktasjekk` uten feil (interaktiv Faktasjekk-side + `npm run faktasjekk`)
- [x] Om-side: metode, temaprofiler er skjønn, kilder og bildelisenser
- [x] Klasseromsmodus (stor tekst, tilpasset projektor/storskjerm)
- [x] Ytelse: JS på første side under 200 kB gzip (`npm run budget`, også i CI)
- [x] Røyktest i nettleser av hovedflyten: `npm run e2e`, 5 Playwright-tester mot det bygde nettstedet, én per brukerhistorie US-001–US-005, også i CI (B-018). Linja var avkrysset fram til 2026-11-20 med «62/62 tester grønne (`npm run e2e`)», men 62 var hele Vitest-suiten, og det gamle `e2e`-skriptet kjørte bare 8 tester som teller filosofer og tradisjoner (TST-03).
- [x] Delbare lenker med forhåndsvisningsbilde (Open Graph og Twitter Cards i `index.html`)
- [x] `npm run publiser` klargjort for Firebase Hosting 🎉

## Fase 9 (valgfri) – Ekstra wow ✅
- [x] Kosmisk lydlandskap med Web Audio API: ambient drone, supernova-akkord og stjerne-harpe
- [x] «Dagens filosof» på forsiden: deterministisk per kalenderdato med sitat, inspirasjon og snarveier
- [x] 3D-galakse: interaktiv 3D-perspektivprojeksjon for alle 80 stjerner og konstellasjoner i HTML5 Canvas
- [x] Lydkontroll og 3D-knapp i navigasjonslinjen
- [x] Tester for Fase 9 grønne (`tests/fase9-wow.test.ts`), 66/66 tester bestått

## Fase 10 – Ex.phil Studie-Hub & Komplette Dypdykk ✅
- [x] Eksamensradar med pensumrelevans, sensors nøkkelbegreper, typiske eksamensfeller og eksamensoppgaver for sentrale Ex.phil-filosofer
- [x] 80 interaktive flervalgsflashcards med faglige begrunnelser og eksamensfokus
- [x] Filosofisk debattarena: Sammenligning av tenkere på tvers av klassiske filosofiske dilemmaer (erkjennelsesteori, etikk, samfunnsfilosofi)
- [x] Komplette dypdykk for samtlige 80 filosofer: Historisk kontekst, hovedverker, klassiske tankeeksperimenter og resepsjon/kritikk
- [x] Tester for Ex.phil og dypdykk grønne (`tests/exphil.test.ts`, `tests/deepdive.test.ts`)

## Fase 11 (valgfri) – «Spør filosofen» ⏸️ lagt bort inntil videre
Lagt bort 2026-12-11, se B-024 i `docs/BESLUTNINGER.md`. Punktene under gjelder hvis fasen tas opp igjen.

Krever Blaze-plan, Cloud Functions og API-nøkkel (prosjekteierens, lagret som Firebase secret – aldri i koden).
- [ ] Budsjettvarsel og hard grense satt; antall spørsmål per besøk begrenset
- [ ] Svarene er tydelig merket som AI-simulering, bygger på filosof-filen, og er alderstilpasset
- [x] Beslutning om dette er verdt kostnaden loggført (B-024: ikke nå)
