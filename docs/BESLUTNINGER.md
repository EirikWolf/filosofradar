# Beslutningslogg

```
## B-NNN – Tittel (ÅÅÅÅ-MM-DD)
Kontekst · Beslutning · Alternativer · Konsekvens
```

---

## B-001 – Statisk app uten backend
Kontekst: Første prosjekt for en nybegynner; skal være gratis og trygt å drifte.
Beslutning: Alt innhold som JSON i repoet, bygget inn i en statisk app på Firebase Hosting.
Alternativer: Firestore med admin-grensesnitt; headless CMS.
Konsekvens: Innhold endres med commits (bra for læring og historikk). Ingen persondata, ingen innlogging.

## B-002 – React tegner SVG, D3 regner
Kontekst: D3 og React vil begge styre DOM-en.
Beslutning: D3 brukes til skalaer, former og simulering; React rendrer alle elementer.
Konsekvens: Enklere å forstå og teste. Bytt punktlaget til canvas hvis ytelsen krever det.

## B-003 – Negative heltall for f.Kr., intet år 0
Kontekst: Årstall før og etter Kristi fødsel må kunne sammenlignes og vises riktig.
Beslutning: −470 = 470 f.Kr. All regning og visning går via `src/lib/years.ts` med tester.
Konsekvens: Levetid over årsskiftet 1 f.Kr./1 e.Kr. krever spesialhåndtering – dekket av tester.

## B-004 – Temaprofiler er redaksjonelt skjønn
Kontekst: «Hvor opptatt var X av etikk» har ingen fasit.
Beslutning: 0–5 per tema, begrunnet i `themeNotes`, og forklart åpent på Om-siden.
Konsekvens: Quizresultatet presenteres som en lek, ikke en sannhet.

## B-005 – Navn: Filosofradaren (2026-09-25)
Kontekst: Arbeidstittelen i PRD var «Filosofradaren». Alternativer som «Tankekartet», «Ideon» og «Filosfæren» ble vurdert.
Beslutning: Appen skal hete «Filosofradaren».
Alternativer: Tankekartet, Ideon, Filosfæren, TankeRadar.
Konsekvens: Arbeidstittelen stadfestes som offisielt appnavn. Brukes i UI, tittellinje og dokumentasjon.

## B-006 – Visuell stil: Observatoriet (2026-09-25)
Kontekst: Tre klikkbare konseptskisser ble bygget i `docs/skisser/` (Sonar, Observatoriet, Pergament) og testet i nettleseren.
Beslutning: Stilen «Observatoriet» ble valgt.
Alternativer: Sonar (retro CRT/ubåt-radar i grønt), Pergament (gammelt sjøkart i varme papirtoner).
Konsekvens: UI designes med dyp nattblå/kosmisk bakgrunn, stjernehvite glødende punkter, gylne sirkler og baner, celestial glassmorphism og elegant serif-typografi til overskrifter.

## B-007 – Prioriterte animasjoner og topp 5 favorittfilosofer (2026-09-25)
Kontekst: Fastsette kjerneopplevelsen og første innholdspulje, med vekt på læring av animasjon, design og webutvikling.
Beslutning: 
1. Tidsmaskinen implementeres med et energisk «supernova»-lysglimt (glitrende puls) idet filosofer blir født langs tidslinjen.
2. Påvirkningsnettverket visualiseres med elegante, gylne stjernebilder/konstellasjonsbuer.
3. Topp 5 favoritter settes til: Hypatia av Alexandria, Sokrates, Arne Næss, Buddha (Siddhartha Gautama) og Marcus Aurelius.
Alternativer: Myk innfading ved fødsel; stjernestøv/stjerneskudd for nettverk.
Konsekvens: De fem filosofene gis hedersplass øverst i `docs/INNHOLD.md` og implementeres først i Fase 2 for testing av tidsmaskin og stjernebilder.

## B-008 – Radarens geometri: fødselsår og deterministisk 2D-avlastning (2026-09-26)
Kontekst: DESIGN.md åpnet for å velge mellom fødselsår eller midten av levetiden for radarens radius, samt metode for å hindre at filosofer i samme epoke krasjer.
Beslutning:
1. Radius settes etter fødselsår (eller start på floruit).
2. Vinkel settes etter tradisjonssektor (9 sektorer à 40°) i historisk-geografisk rekkefølge.
3. Kollisjoner unngås deterministisk med alternerende viftevinkler og svak radial forskyvning (16 iterasjoner 2D-relaxation).
Alternativer: Midtpunkt i levetiden; tilfeldig Math.random()-spredning; kun vinkelspredning uten radial forskyvning (ga overlapp i trange antikk-klynger).
Konsekvens: Tidsmaskinen fungerer intuitivt: når tidsringen treffer punktets radius, fødes filosofen med supernova-puls. Alle 21 stjerner (og framtidige 70+) har garantert synlig separasjon.

## B-009 – Komponenttester med jsdom og Testing Library (2026-11-16)
Kontekst: Helhetsrevisjonen 2026-11-16 (HEL-02) fant at fire dialoger slapp tastaturfokus ut bak seg, selv om alle UU-testene var grønne. Testene leste bare kildekoden og så etter tekst, så de kunne ikke se hvor fokus faktisk havnet.
Beslutning: Ta inn `jsdom`, `@testing-library/react`, `@testing-library/dom` og `@testing-library/user-event` som dev-avhengigheter. Komponenttester slår på jsdom per fil med `// @vitest-environment jsdom`; resten av testene kjører fortsatt i Node. Felles fokuslogikk for dialoger ligger i `src/hooks/useDialogFocus.ts`.
Alternativer: Playwright (tyngre, krever nettleser i CI); happy-dom (lettere, men dårligere støtte for fokus og tastatur); fortsette med grep-tester (fanger ikke oppførsel).
Konsekvens: Dialoger testes nå på oppførsel: fokus inn, fokusfelle og fokus tilbake (`tests/dialog-focus.test.tsx`). Ingen påvirkning på det som lastes ned av brukerne, fordi alt er dev-avhengigheter.

## B-010 – Sitatregelen gjelder også dypdykk, Ex.phil, dilemmaer og turer (2026-11-16)
Kontekst: Helhetsrevisjonen 2026-11-16 (HEL-01) fant rundt 59 sitater uten kilde i TypeScript-filene for dypdykk, Ex.phil, dilemmaer og turer. Disse filene går ikke gjennom filosof-skjemaet, så sitatregelen i CLAUDE.md ble ikke håndhevet der. Samme sitat hadde også ulik ordlyd forskjellige steder.
Beslutning: Regelen «et sitat må ha verk og kilde» gjelder fullt ut i dypdykk, Ex.phil, dilemmaer og turer. I fortellingene (`storyData.ts`) er diktede replikker lov, men ekte sitater følger regelen. Håndheves med et sitatregister (`content/quotes/quote-register.json`) og en vakt-test (`tests/quote-guard.test.ts`). Sitater som manglet kilde da vakten kom, står på en liste som bare kan krympe (tak 59).
Alternativer: Flytte alt innholdet inn i `content/` med eget Zod-skjema (riktig på sikt, men stort); kildefelt per objekt i datafilene (sitatene står midt i løpende tekst, så det passer dårlig); unntak for alt utenom filosof-filene (avvist).
Konsekvens: Et nytt sitat uten kilde stopper `npm run check`. De 59 eksisterende rettes redaksjonelt, ett og ett. Fortellingene er ikke med i vakten ennå, fordi det først må avgjøres hvilke «…» der som er ekte sitater.

## B-011 – Besøksstatistikk med GoatCounter (2026-11-16, loggført i ettertid)
Kontekst: Prosjekteier ville vite hvor mange som bruker appen og hvilke deler som brukes, uten å bryte løftet om ingen innlogging og ingen sporingskapsler. GoatCounter ble tatt inn i `6155809` uten at beslutningen ble loggført. Helhetsrevisjonen 2026-11-16 (mistanke 4) påpekte det.
Beslutning: GoatCounter (`filosofradar.goatcounter.com`) teller sidevisninger og to hendelser (guidet tur startet, quiz fullført). Skriptet lastes fra `gc.zgo.at`, og CSP-en tillater bare det domenet i tillegg til egne filer. Ingen svar fra quizen sendes.
Alternativer: Ingen statistikk (vet ikke om noen bruker appen); Google Analytics (sporingskapsler og samtykkebanner); Plausible (betalt); egen innsamling via Firebase (krever backend, i strid med B-001).
Konsekvens: Appen gjør ett eksternt kall ved kjøring. GoatCounter er databehandler og står i `docs/databehandlere.md`. Om-siden og README beskriver hva som samles inn. Flåtefasiten (ADR 0052) har ingen rad for webanalyse, så valget er prosjektlokalt.

## B-012 – KI-genererte illustrasjoner uten merking (2026-11-16)
Kontekst: 48 illustrasjoner til tankeeksperimentene (`public/images/hooks/`) er generert på kitor. Bilderegelen i `CLAUDE.md` sa «Bilder kun fra Wikimedia Commons», og helhetsrevisjonen (mistanke 5) pekte på motsigelsen.
Beslutning (Eirik): Illustrasjonene beholdes og merkes ikke. Bilderegelen gjelder portretter av ekte personer, som fortsatt bare hentes fra Wikimedia Commons med fri lisens og kreditering.
Alternativer: Merke hvert bilde som KI-generert; bytte til bilder fra Commons; fjerne illustrasjonene.
Konsekvens: `CLAUDE.md` er presisert. Nye illustrasjoner kan genereres uten merking. Portretter følger den gamle regelen. Fra B-017 gjelder dette bare modeller som ikke selv krever merking.

## B-013 – ESLint 10 og React Compiler-reglene (2026-11-16)
Kontekst: Dependabot-PR #8 hevet `@eslint/js` til 10 mens `eslint` sto på 9. `@eslint/js` 10 krever `eslint` 10, så `main` hadde en ugyldig avhengighetskombinasjon som bare virket fordi låsefila var godtatt. Dependabot-PR #9 (`eslint-plugin-react-hooks` 7) slår på React Compiler-reglene og var rød med 13 funn.
Beslutning: Løft `eslint` til 10 og `eslint-plugin-react-hooks` til 7. Rett funnene i koden:
- Stjernestøvet i galaksen lages én gang i stedet for med `Math.random()` under rendring.
- Fokus fra guidet tur og nullstilling av flashcards gjøres uten `setState` i effekt.
- Supernova-glimtet utløses der tiden endres, ikke i en effekt. Det retter også at glimtene ble liggende mens tidsmaskinen spilte.

`react-hooks/preserve-manual-memoization` slås av, fordi React Compiler ikke brukes i bygget og regelen bare melder at kompilatoren ville hoppet over en komponent. Dependabot-gruppen `byggkjede` tar bare minor- og patch-oppdateringer. Store versjonshopp (Vite 8, Tailwind 4) kommer som egne PR-er.
Alternativer: Slå av alle de nye reglene (skjuler reelle mønstre); rulle `@eslint/js` tilbake til 9 (utsetter problemet); ta Vite 8 og Tailwind 4 nå (store migreringer uten plan).
Konsekvens: Lint-verktøyene er konsistente. Slås React Compiler på senere, må regelen slås på igjen og memoiseringen i `StoryModal` ryddes.

## B-014 – Personer utenfor radaren har ikke filosofkort (2026-11-17)
Kontekst: Revisjonen 2026-11-17 (ARK-01) fant at innholdet omtaler åtte tenkere som ikke er filosofer i radaren (Mill, Bentham, Foot, Singer, Løgstrup, Hippokrates, Jonas og Kuhn). ID-ene deres pekte på filosofer som ikke finnes, eller på stedfortredere: Kuhn-kortene åpnet Foucault og Popper.
Beslutning: Omtalte personer uten filosofkort står i `NOT_IN_RADAR` i `src/lib/philosopherIndex.ts`. Knapper til filosofkort vises bare for ID-er som finnes i `content/`, og `openCard` ignorerer ukjente ID-er. Kuhn har ingen `philosopherId`. `tests/philosopher-references.test.ts` krever at hver ID finnes eller står på lista, og at navnet stemmer med personen.
Alternativer: Legge alle åtte inn som filosofer nå (redaksjonelt arbeid som krever beslutning); beholde stedfortredere (gir feil fagstoff).
Konsekvens: Ingen døde eller feilpekende knapper. Etikk-labens tvilling «John Stuart Mill» vises uten knapp til radaren. Om Mill og Bentham skal bli filosofer i radaren, er fortsatt et åpent beslutningspunkt.

## B-015 – Tailwind CSS 4 (2026-11-17)
Kontekst: Dependabot-PR #24 løftet Tailwind fra 3 til 4 uten migrering, og bygget feilet fordi PostCSS-pluginen er flyttet til `@tailwindcss/postcss`.
Beslutning: Migrere med det offisielle `@tailwindcss/upgrade` og kontrollere med skjermbilder før og etter (10 visninger, desktop og mobil) og høydemåling per element. `@tailwindcss/postcss` erstatter `tailwindcss` som PostCSS-plugin, og `autoprefixer` er fjernet (Tailwind 4 håndterer prefikser selv). Kantfarge og hånd-markør på knapper beholdes som i Tailwind 3.
Alternativer: Bli på Tailwind 3 (krever at store versjonshopp ignoreres for godt); `@tailwindcss/vite` i stedet for PostCSS (større endring, ingen målt gevinst).
Konsekvens: Verktøyet endret ord i innholdet (`ring` i «Gyges' ring»), så innholdsfilene skal aldri tas med i en slik automatisk migrering. CSS-en ble 108 kB rå mot 63 kB før. JS på første side er uendret, 134,0 kB.

## B-016 – Mindre illustrasjoner i kort og galleri, laget med sharp (2026-11-18)
Kontekst: Illustrasjonene i `public/images/hooks/` er 1024–1280 px brede (snitt 114 kB), men vises høyst ca. 460 CSS-px brede i filosofkortet og historiegalleriet. Sokrates-kortet alene lastet 313 kB bilder (YTE-05).
Beslutning: Hver illustrasjon får en 960 px-variant (`<navn>-960w.webp`, WebP kvalitet 75) som kortet og galleriet bruker. Historievisningen og etikklaben, der bildet fyller mer av skjermen, bruker fortsatt originalen. Variantene lages med `npm run images` (`scripts/make-image-variants.ts`) og sjekkes inn. `sharp` er ny utviklingsavhengighet til dette; den brukes ikke i appen.
Alternativer: 800 px-variant med `srcset` (mobil med DPR 2,6–3 trenger 800–880 bildepunkter, så nettleseren ville valgt originalen der gevinsten trengs mest); bildeplugin i Vite-bygget (ny byggavhengighet og tregere bygg for 48 filer som sjelden endres); lage variantene i genereringsskriptene på kitor (dekker ikke de 48 som finnes).
Konsekvens: 61 % mindre bildedata i kort og galleri (5,5 MB → 2,1 MB for alle 48). Repoet får 48 nye filer (2,2 MB). Nye illustrasjoner må følges av `npm run images`; `tests/hook-images.test.tsx` feiler ellers.

## B-017 – Illustrasjoner til alle tankeeksperimenter, laget med Z-Image-Turbo (2026-11-19)
Kontekst: 48 av 107 tankeeksperimenter hadde illustrasjon, og 41 filosofer hadde ingen. Alle 48 var laget med MiniMax H3 på kitor. Lisensen til H3 (lest 2026-11-07, se `homelab-vault/02-Tjenester/AI/ComfyUI-Video.md`) forbyr at resultatene vises i EU, Storbritannia, Sør-Korea og USA, og krever at publisert innhold synlig merkes som maskingenerert. Filosofradaren er åpen for hele verden, og B-012 sier at illustrasjonene ikke merkes. H3 var heller ikke godkjent for publisering i dette prosjektet.
Beslutning (Eirik): Alle 107 tankeeksperimenter får en illustrasjon, og de 48 H3-bildene erstattes i samme runde. Bildene lages med Z-Image-Turbo (Apache-2.0) på kitor. Hvert tankeeksperiment har én scene i `content/illustrations/scenes.json` med en prompt som bare beskriver motivet; felles stil, negativ prompt og størrelse står én gang i fila. Genereringen skjer med `scripts/illustrations/generate_on_kitor.py`, som tar `image`-lease i kitor-arbiter. Fem gamle bilder som viste noe annet enn tankeeksperimentet sitt, får nytt motiv og nytt filnavn (`replaces` i manifestet). De tre gamle H3-skriptene er fjernet.
Alternativer: Qwen-Image-2512 (Apache-2.0): følger promptene mer bokstavelig og gir fargesterke, bildebok-aktige bilder, men bruker 66–86 s per bilde mot 8 s, og ga helt svarte bilder til ComfyUI fikk vanlig PyTorch-attention for modellen. Fortsette med H3 og avklare lisensen. Flux Dev (ikke-kommersiell lisens).
Konsekvens: Lisensen er ifølge modellkortene på Hugging Face Apache-2.0, uten krav til merking og uten territoriegrense; lisensfilene i repoene er ikke lest. Alle 107 kan lages på ca. 15 minutter, så mislykkede bilder lages heller på nytt med et annet frø enn rettes for hånd. `tests/illustration-scenes.test.ts` feiler hvis et tankeeksperiment mangler scene.

Tillegg 2026-11-20 (Eirik): Zapffes kjempehjort lages med Qwen-Image-2512. Z-Image-Turbo ga hjorten gevir i vanlig størrelse i alle forsøk, med to ulike prompter, og tankeeksperimentet handler nettopp om at geviret er for stort. Qwen fikk det til i alle tre forsøkene, og frø 202 er valgt. Scenen har `"model": "qwen"` i manifestet, og skriptet bruker scenens modell når `--model` ikke er oppgitt. Det er det eneste bildet laget med Qwen. Bildet er større enn snittet (132 kB mot ca. 82 kB, og 53 kB som 960 px-variant), og fordi filnavnet er uendret, kan tilbakevendende besøkende se det gamle bildet i opptil 7 dager (bildebuffer i `firebase.json`).

## B-018 – Røyktest med Playwright og axe-core (2026-11-20)
Kontekst: PLAN.md hadde krysset av en røyktest som ikke fantes (TST-03 i revisjonen 2026-11-17). «62/62» var hele Vitest-suiten, og `npm run e2e` kjørte 8 datatester. Ingenting viste at det bygde nettstedet starter under CSP-en, at kodesplittingen henter dypdykket, at rolig modus faktisk stopper animasjonene, eller hva axe-core finner. jsdom kan ikke se noe av dette.
Beslutning (Eirik): `@playwright/test` og `@axe-core/playwright` som utviklingsavhengigheter, bare Chromium. Én fil, `e2e/smoke.e2e.ts`, med én test per brukerhistorie US-001–US-005 i `docs/user-stories/`. Testene kjører mot `vite preview` av `dist/`, og `vite.config.ts` gir preview de samme headerne som Firebase Hosting, med CSP. GoatCounter besvares lokalt i testene, så de sender ingenting ut. axe sjekker WCAG 2.2 AA og feiler på «serious» og «critical»; vurderte unntak står i `ACCEPTED_AXE_FINDINGS` med begrunnelse. Ingen nye forsøk ved feil (`retries: 0`). Røyktesten ligger i CI-jobben «Sjekk og bygg» etter `build`, så den gjenbruker bygget og er påkrevd for `main` uten endring i regelsettet.
Alternativer: Vente til flere UU-tester var flyttet til jsdom (revisjonens innstilling, valgt bort av Eirik); egen CI-jobb (måtte legges til i regelsettet for å stoppe en merge); flere nettlesere (tre ganger tiden for liten gevinst i en app uten nettleserspesifikk kode); lighthouse-ci (måler ytelse, ikke flyt).
Konsekvens: Lokalt tar de fem testene ca. 10 s etter et bygg. Røyktesten fant to ting med en gang: GoatCounter ble lastet med `//gc.zgo.at`, som CSP-en blokkerer på http (rettet til `https://`), og axe leser ℹ-ikonet på Om-knappen som en bokstav (godtatt unntak, se testen). Nye avhengigheter: Playwright laster ned Chromium (ca. 125 MB) til utviklermaskinen og CI; i CI ligger den i mellomlager.

## B-019 – Filosofer før 650 f.Kr. på tidsaksen (2026-11-20)
Kontekst: Aksen startet i 650 f.Kr. på seks steder i koden, men Ptahhotep (ca. 2400 f.Kr.) og Gargi (ca. 700 f.Kr.) er eldre. Begge ble klemt inn til 650 f.Kr. uten at noe sa fra: på radaren sto de på samme radius, og på tidslinjen sto Ptahhotep 1 750 år for sent. Ingen test merket det, og uten klemmingen havnet Ptahhotep ytterst blant nålevende (TST-04 i revisjonen 2026-11-17).
Beslutning (Eirik): Den komprimerte skalaen, som er standard, får et smalt forsegment fra 2400 til 650 f.Kr. med 5 % av bredden; antikken går fra 35 % til 30 %. Den lineære skalaen starter fortsatt i 650 f.Kr., og filosofer født før det merkes «← eldre» på radaren og tidslinjen. Tidsmaskinen starter fortsatt i 650 f.Kr. Grensene står ett sted, `AXIS_START_YEAR`, `AXIS_EARLIEST_YEAR` og `AXIS_END_YEAR` i `src/lib/timeScale.ts`. `tests/axis-bounds.test.ts` feiler hvis en filosof er født før `AXIS_EARLIEST_YEAR`, og et år før aksen havner nå innerst, aldri ytterst.
Alternativer: Beholde klemmingen og bare merke den (minst arbeid, men plasseringen viser ikke avstanden i tid); hele aksen fra 2400 f.Kr. (i lineær skala ville 40 % av bredden gått til 1 750 år med én filosof).
Konsekvens: I komprimert skala står Ptahhotep innerst, Gargi like utenfor, og midten av radaren er merket 2400 f.Kr. Tidslinjen får et merke ved 1500 f.Kr. i stedet for 600 f.Kr., fordi antikken er smalere og etikettene ellers kolliderer. Idénettverket og 3D-galaksen har egne tidsakser og er ikke endret. Øvre grense er fortsatt 2025 på radaren og `CURRENT_YEAR` (2026) på tidslinjen, som før.

## B-020 – Regelen for UI-tekster: bare gjentatte tekster i nb.ts (2026-11-24)
Kontekst: CLAUDE.md sa «UI-tekster samles i `src/i18n/nb.ts`», men fila fantes ikke, og 373 tekster sto i 29 komponentfiler. Arkitekturrevisjonen 2026-11-17 viste at flytting av alt er stort arbeid uten gevinst for brukeren: engelsk er utenfor MVP, og prosjektet er et læreprosjekt der teksten skal være lett å finne der den vises. Det som faktisk hadde glidd, var tall skrevet inn for hånd (ARK-06) og tekster som sto flere steder.
Beslutning (Eirik, etter revisjonens innstilling): Regelen deles i to. (1) Tall som følger av innholdet, regnes ut fra dataene og skrives aldri inn for hånd. (2) Tekster som står for samme ting flere steder, samles i `src/i18n/nb.ts`; andre tekster står der de brukes. `tests/ui-texts.test.ts` finner faste tekster (JSX-tekst, `aria-label`, `title`, `placeholder`) som står i to eller flere filer, med en unntaksliste for like ord som betyr ulike ting («Nullstill», «Tema:», «Wikidata»). Maler med tall («Alle (N)», «Spørsmål i av N», «N filosofer funnet» …) ser ikke testen; de som sto flere steder, er samlet for hånd.
Alternativer: Beholde regelen og flytte gradvis (regelen ville stått brutt lenge); stryke regelen helt (gjentatte tekster ville glidd fra hverandre); revisjonens ordlyd tatt bokstavelig («gjentatte tekster og tekster med tall som følger av innholdet»), som ville flyttet ca. 35 tekster med tall som allerede regnes ut fra dataene.
Konsekvens: `nb.ts` har 12 faste tekster og 5 maler fra 14 filer. Ingen tekst er endret for brukeren. Den som legger samme tekst inn i en ny fil, får rød test og må enten bruke `nb` eller føre et begrunnet unntak.

## B-021 – Filosofdataene deles ikke i indeks og kortdata (2026-11-28)
Kontekst: Ytelsesrevisjonen 2026-11-17 (YTE-06) foreslo å dele `philosophers.json` i en indeks for radaren og søket og kortdata som lastes når de trengs. Dataene ligger i hovedbunten, og hver ny filosof koster ca. 0,4 kB gzip på første side.
Beslutning (Eirik): Ikke dele nå. Målt i ekte bygg med 82 filosofer gir delingen 14,6 kB gzip mindre hovedbunt (59,0 → 44,4 kB), men FCP og LCP med påført struping endret seg ikke målbart: median 3 132/3 020 ms mot 3 028/3 012 ms i to runder à 5 lastinger, med overlappende spenn. Tallene står under YTE-06 i revisjonen.
Alternativer: Dele ut kortfeltene (`quote`, `themeNotes`, `links`, `thinkAbout`, `wikidata`, `reviewed`); dele ut også `keyIdeas[].text` (25,4 kB, men søket på radaren bruker teksten).
Konsekvens: Ca. 12 komponenter slipper å hente kortdata asynkront. Det gjelder blant annet Dagens filosof på forsiden, som viser sitatet med en gang. Første side er ca. 143 kB av 200 kB, så det er plass til godt over 100 filosofer til. Saken tas opp igjen når første side nærmer seg budsjettet, eller når en måling viser en faktisk forskjell.

## B-022 – TypeScript 6, ikke 7 (2026-12-03)
Kontekst: Dependabot-PR #75 hevet TypeScript fra 5.7 til 7.0 og stoppet på `npm ci`. typescript-eslint, som lint bruker, godtar bare `typescript` fra 4.8.4 og under 6.1.0. Det gjelder siste versjon (8.74.0) og canary. TypeScript 7 er skrevet om i Go med et nytt API for verktøy, og typescript-eslint støtter det ikke ennå.
Beslutning (Eirik): Gå til TypeScript `~6.0.3` og lukke #75. TS 6 sjekker sideeffekt-importer som standard, så `import './index.css'` krever typedeklarasjon. `src/vite-env.d.ts` henter inn Vites klienttyper (`vite/client`), som er standardoppsettet i Vite-prosjekter. Dependabot ignorerer major-oppdateringer av `typescript`, med en kommentar om når regelen skal fjernes.
Alternativer: Bli på 5.7 og bare lukke #75 (to majors bak når 7 blir mulig); installere TS 7 med `--legacy-peer-deps` (lint ville kjørt mot et API typescript-eslint ikke støtter); slå av typesjekket lint (mister funn som bare typeinformasjon gir).
Konsekvens: Bare utviklingsverktøy er endret; den bygde appen er den samme. Regelen i `.github/dependabot.yml` fjernes når typescript-eslint godtar TypeScript 7, og da tas overgangen som egen PR.

## B-023 – Tidsrekkefølgen på radaren går foran avstanden mellom stjernene (2026-12-05)
Kontekst: På radaren betyr lenger ut senere, men filosofer i samme sektor kunne stå i feil rekkefølge. Med radarens egne innstillinger var 25 par født minst 50 år fra hverandre byttet om i komprimert skala og 41 i lineær. Verst stod al-Farabi (872) utenfor Ibn Rushd (1126), 254 år feil. Det gjaldt fem sektorer, ikke bare antikken. To ting i `src/lib/layout.ts` var årsaken. Stjerner i en klynge fikk faste radiale trinn (−5, +5, −9 … ±12 px) etter plassen i køen, ikke etter fødselsåret. Kollisjonsløkka skjøv dessuten stjerner som stod tett, radialt forbi hverandre.
Beslutning (Eirik): De faste trinnene er fjernet. Kollisjonsløkka får bare flytte en stjerne radialt innenfor ±25 år fra fødselsåret (`CHRONOLOGY_WINDOW_YEARS`). Da kan ingen filosof i samme sektor som er født minst 50 år senere, havne innenfor. Står den ene stjernen i et par mot sektorkanten, flytter den andre seg hele veien i vinkel, så par ved kanten ikke blir stående oppå hverandre. `tests/radar-chronology.test.ts` krever null par i feil rekkefølge i begge skalaer, og at ingen stjerne står nærmere en annen enn 5 px. Da dekker ingen midten av en annen. Radarens geometri står i `src/features/radar/radarGeometry.ts`, så testen bruker de samme tallene som appen.
Alternativer: Bare fjerne trinnene (8 par igjen i komprimert skala, verst 129 år, og 10 i lineær, med full avstand); gi antikken mer plass i den komprimerte skalaen (endrer også tidslinjen og går delvis tilbake på B-019, og fjerner bare to av overlappene); et bredere tidsvindu (færre tette par, men da kan par opptil dobbel vindusbredde bytte plass).
Konsekvens: I klassisk Hellas er ti filosofer født i løpet av 240 år, og der står noen tettere enn ønsket minsteavstand (14,5). Tettest i komprimert skala står Aspasia og Heraklit, 6,1 px, og i lineær skala Parmenides og Sokrates, 11,2 px. Treffsonene overlappet allerede før, så den stjernen som er tegnet sist, vinner et trykk der. Listevisningen og tastaturet når alle. Kommer flere filosofer inn i et trangt område, sier testen fra hvis de står nærmere enn 5 px.

## B-024 – «Spør filosofen» legges bort inntil videre (2026-12-11)
Kontekst: Fase 11 i PLAN.md er en valgfri chat der brukeren stiller spørsmål og får svar som om de kom fra en filosof. Den var den eneste åpne fasen, og planen krever en beslutning om den er verdt kostnaden.
Beslutning (Eirik): Fasen bygges ikke nå. Tre grunner: (1) En språkmodell som svarer som en filosof, kan finne på sitater og meninger, og det strider mot regelen om ingen oppdiktede sitater. (2) Ungdommer ville skrevet fritekst som sendes til en ekstern tjeneste, mens appen i dag ikke har noen backend. (3) Den krever Firebase Blaze, Cloud Functions, en API-nøkkel og løpende utgifter.
Alternativer: Bygge den med budsjettgrense, tak på antall spørsmål og tydelig merking, slik PLAN.md beskriver (kostnaden og merkingen er løst, men ikke faren for oppdiktede sitater eller personvernet).
Konsekvens: Appen forblir statisk og uten backend. Fasen blir stående i PLAN.md og kan tas opp igjen. Da må alle tre grunnene ha et svar, og en ny ekstern tjeneste føres i `docs/databehandlere.md`.
