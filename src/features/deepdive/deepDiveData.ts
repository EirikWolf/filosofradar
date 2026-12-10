import type { PhilosopherDeepDive } from './types';

export const PHILOSOPHER_DEEP_DIVES: Record<string, PhilosopherDeepDive> = {
  sokrates: {
    philosopherId: 'sokrates',
    historicalContext:
      'Levde i antikkens Athen under og etter Peloponneserkrigen mot Sparta. Byen gjennomgikk politisk uro, pest og nederlag som førte til en reaksjonær atmosfære. Da demokratiet ble gjenopprettet, ble Sokrates stilt for retten i 399 f.Kr., anklaget for å forderve ungdommen og fornekte byens guder, og dømt til å drikke giftbegeret.',
    majorWorks: [
      {
        title: 'Ingen egne skrifter',
        description: 'Sokrates skrev aldri et ord. Han mente at den levende, kritiske samtalen var den eneste sanne filosofiske formen.',
      },
      {
        title: 'Platons tidlige dialoger (Apologien, Kriton, Menon)',
        year: -390,
        description: 'Vår fremste kilde til den historiske Sokrates: Forsvarstalen i rettssaken og de sokratiske definisjonssamtalene.',
        url: "https://www.nb.no/items/URN:NBN:no-nb_digibok_2012101507137",
        urlLabel: "Les på norsk hos Nasjonalbiblioteket (nb.no)",
      },
    ],
    thoughtExperiments: [
      {
        title: 'Maieutikk (Jordmorkunsten)',
        storyKey: 'sokrates:maieutikk (jordmorkunsten)',
        icon: '🏺',
        image: '/images/hooks/sokrates-jordmorkunsten.webp',
        description: 'Sokrates sammenlignet seg med sin mor som var jordmor. Han tilførte ingen ny lærdom, men hjalp samtalepartneren med å forløse sannheter som allerede lå slumrende i deres eget sinn.',
        takeaway: 'Ekte visdom er selvinnsikt og kan aldri tvinges inn utenfra som dogmer.',
      },
      {
        title: 'Geometritesten med slavegutten (Menon)',
        icon: '📐',
        image: '/images/hooks/sokrates-geometrien.webp',
        description: 'Sokrates viser hvordan en uutdannet slavegutt kan løse et komplekst geometrisk teorem bare ved å bli stilt de rette spørsmålene.',
        takeaway: 'Indikerer at menneskesinnet har medfødte rasjonelle strukturer som kan vekkes til live.',
      },
    ],
    receptionAndCritique:
      'Ble stående som filosofiens fremste martyr og et evig ideal for selvkritisk fornuft. Samtidig er hans etiske intellektualisme («ingen gjør galt med vilje») blitt sterkt kritisert av bl.a. Aristoteles for å ignorere viljens svakhet (akrasia) og følelsenes makt.',
  },

  platon: {
    philosopherId: 'platon',
    historicalContext:
      'Født inn i en innflytelsesrik aristokratisk familie i Athen. Henrettelsen av Sokrates fylte ham med dyp avsky for det athenske folkestyret og motiverte ham til å søke en objektiv, urokkelig sannhet. Han grunnla Akademiet i Athen ca. 387 f.Kr. – forløperen til det moderne universitetet.',
    majorWorks: [
      {
        title: 'Staten (Politeia)',
        year: -375,
        description: 'Hovedverket om rettferdighet, menneskesjelen, hulelignelsen og den ideelle stat ledet av filosofkonger.',
        url: "https://www.nb.no/items/URN:NBN:no-nb_digibok_2008112700049",
        urlLabel: "Les på norsk hos Nasjonalbiblioteket (nb.no)",
      },
      {
        title: 'Symposion (Drikkegildet)',
        year: -385,
        description: 'En serie festtaler om kjærlighetens vesen (eros) som en stige fra fysisk skjønnhet til kjærlighet til selve Det Skjønne.',
        url: "https://www.nb.no/items/URN:NBN:no-nb_digibok_2008111800096",
        urlLabel: "Les på norsk hos Nasjonalbiblioteket (nb.no)",
      },
      {
        title: 'Faidon',
        year: -380,
        description: 'En dramatisk dialog om sjelens udødelighet og Sokrates’ siste timer i fengselscellen.',
        url: "https://www.nb.no/items/URN:NBN:no-nb_digibok_2008111800096",
        urlLabel: "Les på norsk hos Nasjonalbiblioteket (nb.no)",
      },
    ],
    thoughtExperiments: [
      {
        title: 'Hulelignelsen',
        storyKey: 'platon:hulelignelsen',
        icon: '🕯️',
        image: '/images/hooks/platon-hulen.webp',
        description: 'Fanger sitter lenket fast i en mørk hule og ser bare skygger på veggen kastet av et bål. En fange slipper fri, ledes opp til overflaten, blendes av sollyset, og ser til slutt solen – Det Godes Idé.',
        takeaway: 'Sanseverdenen er en skyggeverden; ekte kunnskap oppnås bare når fornuften skuer idéene bak de ytre fenomenene.',
      },
      {
        title: 'Gyges’ ring',
        icon: '💍',
        image: '/images/hooks/platon-gyges-ring.webp',
        description: 'En gjeter finner en magisk ring som gjør ham usynlig. Med ringen forfører han dronningen, dreper kongen og kupper tronen.',
        takeaway: 'Ville et menneske fortsatt være rettferdig dersom det visste med 100 % sikkerhet at det aldri ville bli avslørt eller straffet?',
      },
    ],
    receptionAndCritique:
      'Formet hele den vestlige metafysiske tradisjonen («den europeiske filosofiske tradisjonen består av en serie fotnoter til Platon» – A.N. Whitehead). Kritisert av sin elev Aristoteles for å splitte virkeligheten i to unødvendige verdener, og av Karl Popper for totalitære samfunnsidealer i Staten.',
  },

  aristoteles: {
    philosopherId: 'aristoteles',
    historicalContext:
      'Sønn av kongelig livlege i Makedonia, noe som ga ham en livslang interesse for biologi og empirisk observasjon. Elev ved Platons Akademi i 20 år. Ble privatlærer for den unge Aleksander den store, før han returnerte til Athen og grunnla sin egen skole, Lykeion (hvor studentene diskuterte mens de spaserte – de peripatetiske filosofene).',
    majorWorks: [
      {
        title: 'Den nikomakiske etikk',
        year: -340,
        description: 'Klassikeren om dydsetikk, karakterutvikling, eudaimonia (oppblomstring) og den gylne middelvei.',
        url: "https://www.nb.no/items/URN:NBN:no-nb_digibok_2008100600026",
        urlLabel: "Se boka hos Nasjonalbiblioteket (leses bare på biblioteket)",
      },
      {
        title: 'Politikken',
        year: -335,
        description: 'Analyse av styreformer og mennesket som et iboende samfunnsvesen (zoon politikon).',
        url: "https://www.nb.no/items/URN:NBN:no-nb_digibok_2015090706001",
        urlLabel: "Se boka hos Nasjonalbiblioteket (leses bare på biblioteket)",
      },
      {
        title: 'Metafysikken',
        year: -330,
        description: 'Læren om substans, form og stoff (hylomorfisme), akt og potens, og Den ubevegede beveger.',
        url: "https://classics.mit.edu/Aristotle/metaphysics.html",
        urlLabel: "Les hos Classics MIT (Metaphysics)",
      },
    ],
    thoughtExperiments: [
      {
        title: 'Eikenøtten og eiketreet (Teleologi)',
        icon: '🌰',
        image: '/images/hooks/aristoteles-eikenotten.webp',
        description: 'En eikenøtt er ikke bare en klump med materie; den bærer i seg en iboende hensikt (telos) om å bli et fullvoksent eiketre.',
        takeaway: 'Naturen gjør ingenting forgjeves; forandring er virkeliggjøring av slumrende muligheter (akt og potens).',
      },
      {
        title: 'De fire årsakene (Marmorstatuen)',
        storyKey: 'aristoteles:de fire årsakene (marmorstatuen)',
        icon: '🏛️',
        image: '/images/hooks/aristoteles-marmorstatuen.webp',
        description: 'For å forstå en statue må du kjenne: 1. Stoffet (marmoren), 2. Formen (statuens skikkelse), 3. Virkeårsaken (billedhuggerens meisel), og 4. Formålet (å hedre guden Apollo).',
        takeaway: 'Vitenskap krever en helhetlig forklaring som inkluderer både materiale, struktur og hensikt.',
      },
    ],
    receptionAndCritique:
      'Antikkens og middelalderens fremste encyklopediske geni; hans autoritet var så ubestridt i høymiddelalderen at han slett og rett ble kalt «Filosofen». Kritisert av den moderne naturvitenskapen på 1600-tallet for å tvinge formålsårsaker inn i fysikken, og for sitt forsvar for naturlig slaveri og kvinners underordning.',
  },

  descartes: {
    philosopherId: 'descartes',
    historicalContext:
      'Levde under Tredveårskrigens religiøse blodbad og Den vitenskapelige revolusjonen (Galileis teleskop, Keplers planetbaner). Sjokkert over at vitenskap og religion raste sammen, søkte han et matematisk, urokkelig fundament som ingen skeptiker kunne velte. Tilbrakte mye av sitt voksne liv i Nederland for å unngå sensur og inkvisisjon.',
    majorWorks: [
      {
        title: 'Meditasjoner over filosofiens grunnlag',
        year: 1641,
        description: 'Seks filosofiske meditasjoner der han gjennomfører metodisk tvil og etablerer «Cogito, ergo sum» og substansdualismen.',
        url: "https://www.nb.no/items/URN:NBN:no-nb_digibok_2015090708092",
        urlLabel: "Se boka hos Nasjonalbiblioteket (leses bare på biblioteket)",
      },
      {
        title: 'Om metoden',
        year: 1637,
        description: 'Selvbiografisk innføring i analytisk geometri og hans fire regler for fornuftig tenkning.',
        url: "https://www.gutenberg.org/ebooks/59",
        urlLabel: "Les på Project Gutenberg",
      },
    ],
    thoughtExperiments: [
      {
        title: 'Den onde demonen (Malin génie)',
        storyKey: 'descartes:det onde demon-eksperimentet',
        icon: '😈',
        image: '/images/hooks/descartes-demonen.webp',
        description: 'Tenk deg at det finnes en allmektig, ond demon som bruker all sin kraft på å lure sansene dine, slik at himmelen, jorden, farger og til og med 2+2=4 er ren illusjon.',
        takeaway: 'Selv om demonen lurer meg om alt i universet, kan han ikke lure meg om at jeg eksisterer mens jeg tenker denne tanken.',
      },
      {
        title: 'Voksstykket',
        icon: '🕯️',
        image: '/images/hooks/descartes-voksstykket.webp',
        description: 'Et stykke nylaget voks har lukt av blomster, farge, fasthet og lager lyd når man slår på det. Nærmer man det ilden, forsvinner lukten, fargen endres og det smelter til en væske.',
        takeaway: 'Hva var voksen egentlig? Ikke sansekvalitetene, men en utstrakt, formbar substans som bare fornuften kan begripe.',
      },
    ],
    receptionAndCritique:
      'Grunnla den moderne filosofiens erkjennelsesteoretiske vending og inspirerte all senere rasjonalisme. Samtidig har hans substansdualisme (skillet mellom sjel og kropp) skapt et av filosofiens største uløste mysterier: Hvordan kan en uutstrakt sjel interagere fysisk med hjernen?',
  },

  spinoza: {
    philosopherId: 'spinoza',
    historicalContext:
      'Sønn av sefardiske jøder som flyktet fra inkvisisjonen i Portugal til det relativt tolerante Amsterdam. I 1656, 23 år gammel, ble han rammet av en historisk nådeløs bannlysning (cherem) fra synagogen for kjetterske tanker. Han takket nei til et prestisjefylt professorat i Heidelberg for å beholde sin intellektuelle uavhengighet, og levde et enkelt liv som finsliper av optiske linser.',
    majorWorks: [
      {
        title: 'Etikken (Ethica)',
        year: 1677,
        description: 'Bygget opp med geometrisk stringens (aksiomer, teoremer, bevis) og presenterer hans panteistiske monisme: Deus sive Natura.',
        url: "https://www.gutenberg.org/ebooks/3800",
        urlLabel: "Les på Project Gutenberg (Ethics)",
      },
      {
        title: 'Teologisk-politisk traktat',
        year: 1670,
        description: 'En banebrytende historisk-kritisk lesning av Bibelen og et glødende forsvar for ytringsfrihet og demokrati.',
        url: "https://www.gutenberg.org/ebooks/980",
        urlLabel: "Les på Project Gutenberg",
      },
    ],
    thoughtExperiments: [
      {
        title: 'Deus sive Natura (Gud eller Naturen)',
        storyKey: 'spinoza:deus sive natura (gud eller naturen)',
        icon: '🔍',
        image: '/images/hooks/spinoza-linsen.webp',
        description: 'Det finnes ikke en konge i himmelen som skapte universet utenfra. Hele kosmos – stjernene, naturlovene, menneskekroppen og tankene – er uttrykk for én og samme evige substans.',
        takeaway: 'Vi er ikke isolerte herskere over naturen; vi er bølger på det samme uendelige havet.',
      },
    ],
    receptionAndCritique:
      'Lenge beryktet og fordømt som en farlig ateist på 1600- og 1700-tallet. Ble på slutten av 1700-tallet gjenoppdaget av Goethe, Lessing og Hegel, og dikteren Novalis kalte ham «en gudberuset mann». I dag regnes han som en forløper for moderne sekularisme, nevrovitenskap og økologisk helhetstenkning.',
  },

  locke: {
    philosopherId: 'locke',
    historicalContext:
      'Levde gjennom en dramatisk epoke i engelsk historie med borgerkrig, restaurasjon og Den ærerike revolusjonen i 1688 som etablerte et konstitusjonelt monarki. Som lege og rådgiver for den liberale jarlen av Shaftesbury måtte Locke flykte i eksil til Nederland i flere år før han kunne vende tilbake med sine epokegjørende skrifter.',
    majorWorks: [
      {
        title: 'To avhandlinger om styresettet (Two Treatises of Government)',
        year: 1689,
        description: 'Det moderne demokratiets bibel: Naturrettigheter (liv, frihet, eiendom), samfunnskontrakt og retten til opprør.',
        url: "https://www.gutenberg.org/ebooks/7370",
        urlLabel: "Les på Project Gutenberg",
      },
      {
        title: 'Et essay om den menneskelige forstand',
        year: 1689,
        description: 'Empirismens grunnlag: Menneskesinnet som en tabula rasa (blank tavle) uten medfødte idéer.',
        url: "https://www.gutenberg.org/ebooks/10604",
        urlLabel: "Les på Project Gutenberg",
      },
      {
        title: 'Et brev om toleranse',
        year: 1689,
        description: 'Forsvar for religiøs samvittighetsfrihet og et strengt skille mellom kirke og stat.',
      },
    ],
    thoughtExperiments: [
      {
        title: 'Tabula Rasa (Den blanke tavlen)',
        storyKey: 'locke:tabula rasa (den blanke tavlen)',
        icon: '📜',
        image: '/images/hooks/locke-vokstavlen.webp',
        description: 'Tenk deg sinnet ved fødselen som et hvitt papirark uten et eneste tegn. Hvor kommer alle forestillingene fra? Fra én eneste kilde: erfaring (sansning og refleksjon).',
        takeaway: 'Ingen mennesker er født med ferdige sannheter; kunnskap krever erfaringsbasert læring.',
      },
      {
        title: 'Eiendomsrettens opprinnelse (Eikenøttene i skogen)',
        icon: '🌰',
        image: '/images/hooks/locke-eikenottene.webp',
        description: 'Jorden tilhører i utgangspunktet hele menneskeheten. Men når du plukker eikenøtter under treet, har du blandet ditt eget kroppslige arbeid med naturen.',
        takeaway: 'Arbeid gjør en del av felleseiet til rettmessig privat eiendom.',
      },
    ],
    receptionAndCritique:
      'Formet den liberale staten og den amerikanske uavhengighetserklæringen (Thomas Jefferson siterte Locke nesten ordrett). Kritisert av sosialister for at hans ubegrensede forsvar for privat eiendom legitimerer ekstrem ulikhet, og av epistemologer for det problematiske skillet mellom primære og sekundære sansekvaliteter.',
  },

  hume: {
    philosopherId: 'hume',
    historicalContext:
      'Sentral skikkelse i Den skotske opplysningstiden i Edinburgh, og en nær venn av økonomen Adam Smith. Til tross for sin enestående intellektuelle briljans ble han to ganger nektet et universitetsprofessorat (i Edinburgh og Glasgow) fordi kirken og byens ledelse fryktet hans radikale skepsis og antatte ateisme.',
    majorWorks: [
      {
        title: 'En avhandling om menneskets natur (A Treatise of Human Nature)',
        year: 1739,
        description: 'Humes mesterverk om sansning, årsakssammenheng, lidenskaper og moralens opprinnelse i følelser fremfor fornuft.',
        url: "https://www.gutenberg.org/ebooks/4705",
        urlLabel: "Les på Project Gutenberg",
      },
      {
        title: 'Undersøkelse av den menneskelige forstand',
        year: 1748,
        description: 'En mer tilgjengelig og spisset versjon av hans empiristiske kunnskapssyn og skepsis mot mirakler.',
        url: "https://www.gutenberg.org/ebooks/9662",
        urlLabel: "Les på Project Gutenberg",
      },
      {
        title: 'Dialoger om den naturlige religion',
        year: 1779,
        description: 'Utgitt posthumt; en knusende filosofisk kritikk av det teleologiske gudsbeviset (urmakeranalogien).',
      },
    ],
    thoughtExperiments: [
      {
        title: 'Biljardkulene (Årsak og virkning)',
        storyKey: 'hume:biljardkulene (årsak og virkning)',
        icon: '🎱',
        image: '/images/hooks/hume-biljardkulene.webp',
        description: 'Du ser den hvite kulen rulle over bordet og treffe den røde, og deretter ser du den røde rulle videre. Men så du noen gang selve «nødvendigheten» eller «årsakskraften»?',
        takeaway: 'Vi observerer bare hendelse A etterfulgt av B i tid og rom. At B *må* skje, er en forventningsvane skapt i vårt eget sinn, ikke en logisk lov i naturen.',
      },
      {
        title: 'Humes giljotin (Er/Bør-problemet)',
        image: '/images/hooks/hume-giljotinen.webp',
        description: 'Forfattere begynner ofte med lange fakta om menneskets biologi eller samfunn (ER), og plutselig glir de over i påstander om hva man BØR gjøre.',
        takeaway: 'Et normativt bør kan aldri utledes logisk fra et rent deskriptivt er.',
      },
    ],
    receptionAndCritique:
      'Regnes av mange filosofer som den skarpeste og mest innflytelsesrike engelskspråklige tenkeren noensinne. Vekket Immanuel Kant fra hans «dogmatiske slummer». Kritisert for at hans radikale skepsis til induksjon gjør det umulig å begrunne naturvitenskapens objektivitet på et strengt logisk grunnlag.',
  },

  kant: {
    philosopherId: 'kant',
    historicalContext:
      'Professoren i Königsberg (i dag Kaliningrad) som tilbrakte hele sitt liv i samme by med en legendarisk punktlig dagsrutine (byens borgere skal ha stilt klokkene etter hans faste ettermiddagstur). Han levde under den prøyssiske opplysningstiden under kong Fredrik den store. Dypt grepet av Newtons fysikk og Rousseaus moralske likeverd, bestemte han seg for å redde vitenskapen og etikken fra Humes skepsis.',
    majorWorks: [
      {
        title: 'Kritikk av den rene fornuft',
        year: 1781,
        description: 'Filosofihistoriens kanskje mest krevende verk: Den kopernikanske vending, tid og rom som anskuelsesformer, og grensene for menneskelig erkjennelse.',
        url: "https://www.gutenberg.org/ebooks/4280",
        urlLabel: "Les på Project Gutenberg",
      },
      {
        title: 'Grunnlegging av moralens metafysikk',
        year: 1785,
        description: 'Den klareste innføringen i Kants etikk: Det kategoriske imperativ og menneskeverdets ukrenkelighet.',
        url: "https://www.nb.no/items/URN:NBN:no-nb_digibok_2017072007213",
        urlLabel: "Les på norsk hos Nasjonalbiblioteket (nb.no)",
      },
      {
        title: 'Kritikk av den praktiske fornuft',
        year: 1788,
        description: 'Videreutvikling av moralfilosofien, viljens frihet og det moralske gudsbevis.',
      },
      {
        title: 'Til den evige fred',
        year: 1795,
        description: 'Politisk filosofi som la grunnlaget for Folkeforbundet og FN: Fred krever republikanske stater og internasjonal folkerett.',
        url: "https://www.gutenberg.org/ebooks/50922",
        urlLabel: "Les på Project Gutenberg (Perpetual Peace)",
      },
    ],
    thoughtExperiments: [
      {
        title: 'Morderen ved døren',
        storyKey: 'kant:morderen ved døren',
        icon: '🚪',
        image: '/images/hooks/kant-morderen-ved-doren.webp',
        description: 'En venn søker tilflukt i huset ditt. Like etter banker en morder på døren og spør om vennen din er inne. Kan du lyve for å redde vennens liv?',
        takeaway: 'Kant fastholder at løgn er uforenlig med moralloven fordi en universell lov om løgn opphever selve begrepet sannhet.',
      },
      {
        title: 'De fargede brillene (Kopernikansk vending)',
        icon: '👓',
        image: '/images/hooks/kant-fargede-briller.webp',
        description: 'Hvis du har på deg blå briller hele livet, vil alt fremstå blått. Menneskesinnet har innebygde briller: tid, rom og årsakssammenheng (kategoriene).',
        takeaway: 'Vi erkjenner aldri tingen i seg selv (Ding an sich), bare tingen slik den fremtrer for våre kognitive sanser og forstand.',
      },
    ],
    receptionAndCritique:
      'Gjorde en uutslettelig revolusjon i all moderne tenkning og ga det filosofiske fundamentet for menneskerettighetene. Kritisert for ekstrem plikt-rigiditet i moralske dilemmaer, og for at «tingen i seg selv» forblir et utilgjengelig og problematisk spøkelse i systemet hans.',
  },

  wollstonecraft: {
    philosopherId: 'wollstonecraft',
    historicalContext:
      'Virket i London og Paris under Den franske revolusjonens stormfulle dager. Opplevde personlig familiær vold og et kvinnefiendtlig rettssystem der gifte kvinner mistet enhver juridisk og økonomisk handleevne. Hun reiste til revolusjonens Paris alene som utenlandskorrespondent og levde et kompromissløst fritt liv. Døde tragisk i barselseng etter å ha født datteren Mary Shelley (forfatteren av Frankenstein).',
    majorWorks: [
      {
        title: 'Et forsvar for kvinnens rettigheter (A Vindication of the Rights of Woman)',
        year: 1792,
        description: 'Feminismens grunntekst: Kvinner og menn har samme fornuftsevne; ulikheter i dyder og intellekt skyldes samfunnets feilaktige oppdragelse.',
        url: "https://www.gutenberg.org/ebooks/3420",
        urlLabel: "Les på Project Gutenberg",
      },
      {
        title: 'Et forsvar for menneskets rettigheter',
        year: 1790,
        description: 'Et lidenskapelig oppgjør med Edmund Burkes konservative forsvar for arvelige privilegier og monarki.',
        url: "https://www.gutenberg.org/ebooks/52431",
        urlLabel: "Les på Project Gutenberg",
      },
    ],
    thoughtExperiments: [
      {
        title: 'Fuglene i gullburet',
        storyKey: 'wollstonecraft:fuglene i gullburet',
        icon: '🕊️',
        image: '/images/hooks/wollstonecraft-gullburet.webp',
        description: 'Kvinner i samtiden ble oppdratt til å være pyntelige, svake og følelsesstyrte vesener som bare skulle sjarmere menn, lik finkultiverte sangfugler i forgylte bur.',
        takeaway: 'Når samfunnet klipper vingene av kvinner, kan man ikke etterpå håne dem for at de ikke kan fly.',
      },
    ],
    receptionAndCritique:
      'Grunnleggeren av moderne feministisk filosofi. Ble etter sin død grovt baktalt og skandalisert av 1800-tallets viktorianske patriarkat, men ble gjenoppdaget på 1900-tallet som en av opplysningstidens modigste og mest konsekvente fornuftstenkere.',
  },

  hegel: {
    philosopherId: 'hegel',
    historicalContext:
      'Levde gjennom Napoleonskrigene og Europas oppbrudd fra føydalsamfunnet. Han opplevde slaget ved Jena i 1806 på kloss hold, og da han så Napoleon ri gjennom gatene, skrev han i et brev at han hadde sett verdenssjelen til hest. Ble senere professor i Berlin og Det prøyssiske kongerikets mest feirede offisielle filosof.',
    majorWorks: [
      {
        title: 'Åndens fenomenologi',
        year: 1807,
        description: 'Beskrivelsen av bevissthetens stormfulle utvikling fra naiv sansning til absolutt viten, inkludert herre-trell-dialektikken.',
      },
      {
        title: 'Rettsfilosofiens grunnlinjer',
        year: 1821,
        description: 'Hegels samfunnsteori om familien, det borgerlige samfunnet og staten som virkeliggjøringen av den etiske fornuft (Sittlichkeit).',
      },
    ],
    thoughtExperiments: [
      {
        title: 'Herre-trell-dialektikken',
        storyKey: 'hegel:herre-trell-dialektikken',
        icon: '⛓️',
        image: '/images/hooks/hegel-herre-og-trell.webp',
        description: 'To bevisstheter møtes og kjemper en kamp på liv og død om anerkjennelse. Den ene frykter døden og underkaster seg (trellen), mens den andre blir herren. Men gjennom sitt arbeid med den fysiske verdenen oppnår trellen etter hvert en dypere mestring og frihet enn den passive herren.',
        takeaway: 'Menneskelig bevissthet og frihet er sosial og oppstår bare gjennom gjensidig anerkjennelse og arbeid.',
      },
    ],
    receptionAndCritique:
      'En av de mektigste skikkelsene i 1800-tallets idéhistorie; inspirerte både «venstre-hegelianerne» (Marx) og den moderne statsteorien. Kritisert av Schopenhauer og Kierkegaard for tåkefullt språk og for å ofre det sårbare enkeltmennesket på historiens store alter.',
  },

  bentham: {
    philosopherId: 'bentham',
    historicalContext:
      'Vokste opp i London som sønn av en advokat, og begynte på universitetet i Oxford da han var tolv år. Han utdannet seg til jurist, men ble opprørt over hvor vilkårlige og grusomme mange lover var, og viet livet til å reformere dem. Han levde i en tid med den amerikanske og den franske revolusjonen, og var med på å grunnlegge University College London. Etter eget ønske ble skjelettet hans kledd i hans egne klær og stilt ut der, med et voksansikt.',
    majorWorks: [
      {
        title: 'Et fragment om styresett (A Fragment on Government)',
        year: 1776,
        description: 'Utgitt anonymt. Her slår Bentham fast at den største lykke for det største antall er målestokken for rett og galt, og angriper den rådende juristen Blackstone.',
      },
      {
        title: 'En innføring i moralens og lovgivningens prinsipper (An Introduction to the Principles of Morals and Legislation)',
        year: 1789,
        description: 'Hovedverket: nytteprinsippet, lykkekalkylen og hvordan straff kan begrunnes. Fotnoten om at dyr kan lide er blitt et utgangspunkt for moderne dyreetikk.',
        url: 'https://en.wikisource.org/wiki/An_Introduction_to_the_Principles_of_Morals_and_Legislation',
        urlLabel: 'Les på Wikisource',
      },
      {
        title: 'Panoptikon (Panopticon; or, The Inspection-House)',
        year: 1791,
        description: 'Tegningen av et rundt fengsel der en vokter i midten kan se alle fangene uten selv å bli sett. Bentham mente det var en human reform; Michel Foucault gjorde det senere til et bilde på overvåkningssamfunnet.',
      },
    ],
    thoughtExperiments: [
      {
        title: 'Kan de lide?',
        icon: '🐕',
        image: '/images/hooks/bentham-kan-de-lide.webp',
        description: 'En hund kan ikke regne eller snakke, og en baby kan heller ikke det. Vi syns likevel det er galt å plage en baby. Hva er det da som gjør det galt å plage en hund?',
        takeaway: 'Bentham mente at grensen ikke går ved fornuft eller språk, men ved evnen til å lide. Kan et vesen kjenne smerte, må smerten telle når vi vurderer hva som er rett.',
      },
      {
        title: 'Lykkekalkulatoren',
        icon: '🧮',
        image: '/images/hooks/bentham-lykkekalkulatoren.webp',
        description: 'Du må velge mellom en fest i kveld og å lese til en prøve i morgen. Bentham ville at du skulle regne på det: Hvor sterk og hvor lang er gleden? Hvor sikker? Hvor snart kommer den? Fører den til mer glede eller til smerte senere? Og hvor mange berøres?',
        takeaway: 'Bentham beskrev sju mål for glede og smerte: styrke, varighet, sikkerhet, nærhet i tid, fruktbarhet, renhet og hvor mange det gjelder. Kritikerne spør om lykke virkelig lar seg måle og legge sammen.',
      },
    ],
    receptionAndCritique:
      'Regnes som grunnleggeren av den moderne utilitarismen, som John Stuart Mill videreutviklet. Ideene hans fikk stor betydning for lovreformer i Storbritannia, for velferdsøkonomi og for dyreetikk, blant annet hos Peter Singer. Kritikere mener at han gjør lykke til noe som kan måles som tall, og at han ikke skiller mellom gleder av ulik kvalitet. Det var nettopp det Mill forsøkte å rette på.',
  },

  mill: {
    philosopherId: 'mill',
    historicalContext:
      'Vokste opp i London under den industrielle revolusjonen. Faren James Mill og vennen hans Jeremy Bentham ville gjøre ham til utilitarismens fremste forsvarer: han lærte gresk fra han var tre år og latin fra han var sju. Som 20-åring fikk han en dyp psykisk krise, og fant tilbake til livsgleden blant annet gjennom Wordsworths dikt. Han arbeidet i over 30 år for Ostindiakompaniet i London, og satt i det britiske parlamentet 1865–1868.',
    majorWorks: [
      {
        title: 'Et system av logikk (A System of Logic)',
        year: 1843,
        description: 'Hvordan vi kan slutte fra erfaring til generelle lover. Her beskriver Mill metodene for å finne årsaker, som fortsatt brukes i vitenskapelig metode.',
      },
      {
        title: 'Om friheten (On Liberty)',
        year: 1859,
        description: 'Forsvaret for individets frihet og ytringsfriheten, med skadeprinsippet: samfunnet får bare gripe inn for å hindre skade på andre.',
        url: 'https://www.gutenberg.org/ebooks/34901',
        urlLabel: 'Les på Project Gutenberg',
      },
      {
        title: 'Utilitarismen (Utilitarianism)',
        year: 1863,
        description: 'Den klassiske framstillingen av nytteetikken, med skillet mellom høyere og lavere gleder og svarene på de vanligste innvendingene.',
        url: 'https://www.gutenberg.org/ebooks/11224',
        urlLabel: 'Les på Project Gutenberg',
      },
      {
        title: 'Kvinnenes underkuelse (The Subjection of Women)',
        year: 1869,
        description: 'Argumentet for full likestilling mellom kjønnene i ekteskap, arbeid og politikk, skrevet i en tid da kvinner ikke hadde stemmerett.',
        url: 'https://www.gutenberg.org/ebooks/27083',
        urlLabel: 'Les på Project Gutenberg',
      },
    ],
    thoughtExperiments: [
      {
        title: 'Den fornøyde grisen og den misfornøyde Sokrates',
        icon: '🐖',
        image: '/images/hooks/mill-grisen-og-sokrates.webp',
        description: 'Tenk deg at du kunne bytte livet ditt mot livet til en gris som alltid er mett, varm og fornøyd. Den kjenner aldri tvil, sorg eller kjedsomhet. Ville du byttet?',
        takeaway: 'Mill mente at gleder har ulik kvalitet. Den som har kjent både de enkle og de høyere gledene, som vennskap, kunnskap og kunst, velger de høyere, selv om de kommer med mer uro.',
      },
      {
        title: 'Mannen på den usikre brua',
        icon: '🌉',
        image: '/images/hooks/mill-den-usikre-brua.webp',
        description: 'En mann skal til å gå over en bru som er kjent for å være usikker, og det er ikke tid til å advare ham. Har du lov til å gripe ham og holde ham tilbake?',
        takeaway: 'Ja, sier Mill: han ønsker ikke å falle i elva, så du hindrer ham ikke i å gjøre det han vil. Men vet han om faren og velger å gå likevel, er det hans eget valg. Da kan du advare, ikke tvinge.',
      },
    ],
    receptionAndCritique:
      'Utilitarismen hans er fortsatt en av de tre store retningene i etikken, sammen med pliktetikk og dydsetikk, og står sentralt i Ex.phil. Om friheten brukes stadig i debatter om ytringsfrihet og om hva staten bør forby. Kritikere mener at nytteetikken kan forsvare å ofre enkeltmennesker for flertallets lykke, og spør hvem som skal avgjøre hvilke gleder som er de høyere. Han var en tidlig mannlig forkjemper for kvinners rettigheter.',
  },

  marx: {
    philosopherId: 'marx',
    historicalContext:
      'Virket under Den industrielle revolusjonens verste utbyttingsfase i London, Manchester og Paris. Bygde sitt intellektuelle virke i tett partnerskap med fabrikkeiersønnen Friedrich Engels. Levde i tiår med fattigdom i Londons Soho, landsforvist fra både Preussen, Frankrike og Belgia for sine radikale politiske skrifter.',
    majorWorks: [
      {
        title: 'Kapitalen (Das Kapital)',
        year: 1867,
        description: 'En monumental økonomisk og filosofisk obduksjon av kapitalismen: Merverdilæren, varefetisjismen og akkumulasjonens kriser.',
        url: "https://www.marxists.org/archive/marx/works/1867-c1/",
        urlLabel: "Les på Marxists Internet Archive (Capital Vol 1)",
      },
      {
        title: 'Det kommunistiske manifest',
        year: 1848,
        description: 'Verdenshistoriens mest berømte politiske kampskrift («Historien til alle hittil eksisterende samfunn er historien om klassekamper»).',
        url: "https://www.marxists.org/norsk/marx-engels/1848/01/manifestet/",
        urlLabel: "Les fulltekst på norsk (marxists.org)",
      },
      {
        title: 'Økonomisk-filosofiske manuskripter',
        year: 1844,
        description: 'Den unge Marx’ humanistiske analyse av arbeiderens fremmedgjøring under industrikapitalismen.',
      },
    ],
    thoughtExperiments: [
      {
        title: 'Fremmedgjøringens fire former',
        storyKey: 'marx:fremmedgjøringens fire former',
        icon: '🏭',
        image: '/images/hooks/marx-fabrikken.webp',
        description: 'Under kapitalismen mister fabrikkarbeideren kontroll over: 1. Produktet (som tilhører kapitaleieren), 2. Arbeidsprosessen (mekanisk slit), 3. Sin menneskelige natur (artsvesen redusert til et tannhjul), og 4. Sine medmennesker (konkurrenter i stedet for feller).',
        takeaway: 'Arbeid burde være menneskets fremste kilde til kreativ selvrealisering, ikke kilden til tap av verdighet.',
      },
    ],
    receptionAndCritique:
      'Endret verdenshistorien fundamentalt. Grunnla historisk materialisme og kritisk sosiologi. Kritisert av liberale tenkere for økonomisk determinisme, for å undervurdere rettsstatens og demokratiets reformerbarhet, og for de brutale autoritære regimene som på 1900-tallet brukte hans navn.',
  },

  kierkegaard: {
    philosopherId: 'kierkegaard',
    historicalContext:
      'Vandret rundt i Københavns gater under den danske gullalderen. Han brøt den borgerlige forlovelsen med sin elskede Regine Olsen for å vie sitt liv til forfatterskapet og Gud. Kjempet en ensom krig mot den danske folkekirkens overfladiske «søndagskristendom» og mot professor Hegels altomfattende akademiske system.',
    majorWorks: [
      {
        title: 'Enten – Eller',
        year: 1843,
        description: 'Kontrasten mellom estetikerens søken etter nytelse og etikeren som velger seg selv og tar ansvar.',
      },
      {
        title: 'Frykt og beven',
        year: 1843,
        description: 'Analyse av Abrahams prøve og troens paradoksale sprang bortenfor den allmenne fornuft og moral.',
      },
      {
        title: 'Begrepet angst',
        year: 1844,
        description: 'Psykologisk og teologisk studie av angsten som «frihetens svimmelhet».',
      },
    ],
    thoughtExperiments: [
      {
        title: 'Frihetens svimmelhet (Klippekanten)',
        storyKey: 'kierkegaard:frihetens svimmelhet (klippekanten)',
        icon: '🧗',
        image: '/images/hooks/kierkegaard-klippekanten.webp',
        description: 'Når du står på kanten av et stup, skyldes angsten ikke bare at du kan falle ned, men den skremmende vissheten om at du *kan velge å kaste deg ut*.',
        takeaway: 'Angst er ikke frykt for en ytre fare; angst er bevisstheten om din egen radikale valgfrihet.',
      },
    ],
    receptionAndCritique:
      'Gjennombrøt som «eksistensialismens far» og fornyet litteratur, psykologi og teologi i det 20. århundre. Kritisert for å forherlige det irrasjonelle og for å gjøre troen til et blindt sprang som undergraver rasjonell fellesetikk.',
  },

  nietzsche: {
    philosopherId: 'nietzsche',
    historicalContext:
      'Ble utnevnt til professor i klassisk gresk filologi ved universitetet i Basel som bare 24-åring. Trakk seg tilbake på grunn av invalidiserende migrene og magesmerter, og levde et ensomt nomadeliv på billige pensjonater i Sils-Maria i Sveits og Genova i Italia. Brøt sammen mentalt på gaten i Torino i 1889 etter å ha omfavnet en mishandlet hest.',
    majorWorks: [
      {
        title: 'Slik talte Zarathustra',
        year: 1883,
        description: 'Poetisk filosofisk profeti om Guds død, Overmennesket og Den evige gjenkomst.',
        url: "https://www.gutenberg.org/ebooks/1998",
        urlLabel: "Les på Project Gutenberg",
      },
      {
        title: 'Moralens genealogi',
        year: 1887,
        description: 'Kritisk historisk analyse av herremoral kontra slavemoral og ressentimentets opprinnelse.',
        url: "https://www.gutenberg.org/ebooks/52319",
        urlLabel: "Les på Project Gutenberg",
      },
      {
        title: 'Hinsides godt og ondt',
        year: 1886,
        description: 'Oppgjør med tradisjonell filosofi, kristendom og dogmatiske fordommer.',
        url: "https://www.gutenberg.org/ebooks/4363",
        urlLabel: "Les på Project Gutenberg",
      },
    ],
    thoughtExperiments: [
      {
        title: 'Den evige gjenkomst',
        icon: '⏳',
        image: '/images/hooks/nietzsche-evig-gjenkomst.webp',
        description: 'Hva om en demon kom inn på rommet ditt i natt og sa: «Dette livet, slik du nå lever det og har levd det, må du leve én gang til og utallige ganger til»?',
        takeaway: 'Ville du kastet deg ned i fortvilelse, eller elsket skjebnen din (amor fati) så høyt at du jublet over beskjeden?',
      },
      {
        title: 'Det gale mennesket med lykten',
        storyKey: 'nietzsche:det gale mennesket med lykten',
        icon: '🏮',
        image: '/images/hooks/nietzsche-lykten.webp',
        description: 'En mann løper inn på markedsplassen midt på dagen med en tent lykt og roper: «Jeg søker Gud! … Vi har drept ham – dere og jeg!»',
        takeaway: 'Guds død betyr at det metafysiske ankeret for vestlig moral er borte, og mennesket står i fare for å synke ned i passiv nihilisme.',
      },
    ],
    receptionAndCritique:
      'Eksploderte som en av modernitetens mest leste og siterte tenkere. Hans søster Elisabeth forfalsket notatene hans etter hans død til inntekt for tysk nasjonalisme og rasisme, men etterkrigstidens forskning renvasket Nietzsche som en kompromissløs motstander av flokkmentalitet og antisemittisme.',
  },

  popper: {
    philosopherId: 'popper',
    historicalContext:
      'Vokste opp i Wien med jødisk familiebakgrunn under opptrappingen til fascismen. Som sosialist og vitenskapsteoretiker måtte han flykte til New Zealand like før Anschluss i 1938, før han etter krigen ble professor ved London School of Economics.',
    majorWorks: [
      {
        title: 'Forskningens logikk (The Logic of Scientific Discovery)',
        year: 1934,
        description: 'Vitenskapsteoriens hjørnestein: Falsifikasjonisme og løsningen på demarkasjonsproblemet.',
      },
      {
        title: 'Det åpne samfunn og dets fiender',
        year: 1945,
        description: 'Det liberale demokratiets forsvarsskrift og et nådeløst oppgjør med Platon, Hegel og Marx som opphavsmenn til totalitær tenkning.',
      },
    ],
    thoughtExperiments: [
      {
        title: 'Svaneproblemet (Asymmetrien)',
        storyKey: 'popper:svaneproblemet (asymmetrien)',
        icon: '🦢',
        image: '/images/hooks/popper-svanen.webp',
        description: 'Uansett hvor mange tusen hvite svaner du observerer, kan du aldri være logisk sikker på at «alle svaner er hvite». Men ser du én eneste sort svane, vet du med 100 % logisk sikkerhet at hypotesen er falsk.',
        takeaway: 'Verifikasjon er logisk umulig; falsifikasjon er logisk tvingende.',
      },
    ],
    receptionAndCritique:
      'Formet hvordan moderne naturvitenskapelige forskere forstår sin egen praksis. Kritisert av vitenskapshistorikere (særlig Thomas Kuhn) for å presentere et idealistisk glansbilde av vitenskapen som ikke stemmer med hvordan forskere faktisk opptrer i historiske kriser.',
  },

  sartre: {
    philosopherId: 'sartre',
    historicalContext:
      'Var krigsfange i tysk leir under andre verdenskrig, deltok i den franske motstandsbevegelsen og opplevde Paris’ frigjøring i 1944. Grunnla tidsskriftet Les Temps Modernes sammen med Simone de Beauvoir. Ble etter krigen Frankrikes mest synlige intellektuelle superstjerne og en glødende støttespiller for frigjøringsbevegelser i Algerie og den tredje verden. Takket nei til Nobelprisen i litteratur i 1964.',
    majorWorks: [
      {
        title: 'Væren og intet (L\'Être et le Néant)',
        year: 1943,
        description: 'Eksistensialismens filosofiske hovedverk: Bevissthetens frihet (pour-soi), angsten og ond tro.',
      },
      {
        title: 'Eksistensialisme er humanisme',
        year: 1946,
        description: 'Den legendariske forelesningen som populariserte eksistensialismen for allmennheten.',
      },
      {
        title: 'Kvalmen (La Nausée)',
        year: 1938,
        description: 'Filosofisk roman om hovedpersonen Roquentin som plutselig overveldes av tingenes rå, meningsløse eksistens.',
      },
    ],
    thoughtExperiments: [
      {
        title: 'Kelneren på kaféen (Ond tro)',
        storyKey: 'sartre:kelneren på kaféen (ond tro)',
        icon: '☕',
        image: '/images/hooks/sartre-kelneren.webp',
        description: 'Se på kafékelneren: Bevegelsene hans er litt for presise, stemmen litt for høflig, balansen med brettet litt for overdrevet. Han spiller rollen som «kelner» for å late som om han *er* en gjenstand med fastlagte funksjoner.',
        takeaway: 'Ond tro er å flykte fra din egen ubegrensede frihet og gjemme deg bak en sosial fasade.',
      },
      {
        title: 'Eleven under krigen',
        image: '/images/hooks/sartre-eleven.webp',
        description: 'En ung student kommer til Sartre under krigen for råd: Skal han bli i Frankrike for å pleie sin syke mor, eller reise til England for å kjempe mot nazistene?',
        takeaway: 'Ingen etisk lære (verken kristen nestekjærlighet eller pliktetikk) kan regne ut svaret; uansett hva han velger, må han velge selv og bære ansvaret alene.',
      },
    ],
    receptionAndCritique:
      'Gjorde eksistensialismen til en verdensomspennende kulturell bevegelse. Kritisert av sosiologer og marxister for å overdrive individets absolutte frihet og ignorere at fattigdom, rasisme og vold i praksis kan knuse menneskers handlingsrom.',
  },

  'de-beauvoir': {
    philosopherId: 'de-beauvoir',
    historicalContext:
      'En av de første kvinnene som tok den prestisjetunge agrégation-eksamenen i filosofi ved Sorbonne i Paris. Levde i et livslangt intellektuelt og personlig partnerskap med Jean-Paul Sartre, men kjempet hardt for å bli vurdert som en selvstendig filosofisk stemme. Utgivelsen av Det annet kjønn i 1949 vakte voldsom moralsk forargelse i Frankrike og ble satt på Vatikanets indeks over forbudte bøker.',
    majorWorks: [
      {
        title: 'Det annet kjønn (Le Deuxième Sexe)',
        year: 1949,
        description: 'Moderne kvinne- og kjønnsforsknings ubestridte grunntekst: «Man fødes ikke som kvinne, man blir det».',
        url: "https://www.nb.no/items/URN:NBN:no-nb_digibok_2021062348604",
        urlLabel: "Les på norsk hos Nasjonalbiblioteket (nb.no)",
      },
      {
        title: 'Tvetydighetens etikk',
        year: 1947,
        description: 'Eksistensialistisk moralfilosofi om forholdet mellom egen frihet og andres frigjøring.',
        url: "https://www.marxists.org/reference/subject/ethics/de-beauvoir/ambiguity/",
        urlLabel: "Les på Marxists Internet Archive",
      },
    ],
    thoughtExperiments: [
      {
        title: 'Kvinnen som «den Andre»',
        storyKey: 'de-beauvoir:kvinnen som den andre',
        icon: '🪞',
        image: '/images/hooks/de-beauvoir-den-andre.webp',
        description: 'I all historisk mytologi og samfunnsteori er mannen satt som det universelle Subjektet («Mennesket»), mens kvinnen defineres som det relative, det avvikende – «den Andre».',
        takeaway: 'Kvinners underordning er ikke en biologisk skjebne, men resultatet av en historisk og kulturell konstruksjon.',
      },
    ],
    receptionAndCritique:
      'Utløste den «andre bølgen» av internasjonal feminisme på 1960- og 70-tallet. Lenge feilaktig redusert til «Sartres elev», men anerkjennes i dag som den som tilførte eksistensialismen den nødvendige forankringen i levde kropper, sosial situasjon og etisk ansvar overfor medmennesker.',
  },

  'arne-naess': {
    philosopherId: 'arne-naess',
    historicalContext:
      'Ble utnevnt til professor i filosofi ved Universitetet i Oslo som 27-åring i 1939 – Norges yngste professor noensinne. Han moderniserte ex.phil for titusenvis av norske studenter gjennom sin lære om saklighet og tolkning. Sa opp professoratet i 1969 for å vie seg helt til økologisk aktivisme og friluftsliv, og bodde lange perioder i sin enkle hytte Tvergastein under Hallingskarvet.',
    majorWorks: [
      {
        title: 'Økologi, samfunn og livsstil',
        year: 1974,
        description: 'Dypøkologiens manifest: Økosofi T, biosfærisk egalitarisme og et oppgjør med den vestlige vekstfilosofien.',
        url: "https://www.nb.no/items/URN:NBN:no-nb_digibok_2007052500001",
        urlLabel: "Les hos Nasjonalbiblioteket (nb.no)",
      },
      {
        title: 'Tolkning og presisering',
        year: 1953,
        description: 'En klassiker i semantikk og saklighetslære som la grunnlaget for norsk akademisk debattkultur.',
        url: "https://www.nb.no/search?q=%22Tolkning%20og%20presisering%22&creator=%22N%C3%A6ss%2C%20Arne%22",
        urlLabel: "Se utgaver hos Nasjonalbiblioteket (nb.no)",
      },
      {
        title: 'Livsfilosofi',
        year: 1998,
        description: 'Folkelig bestselger om følelser, fornuft og gleden ved et enkelt liv i samklang med naturen.',
      },
    ],
    thoughtExperiments: [
      {
        title: 'Det utvidede Selv',
        storyKey: 'arne-naess:det utvidede selv',
        icon: '🏔️',
        image: '/images/hooks/arne-naess-tvergastein.webp',
        description: 'Når du ser et vakkert tre bli hugget ned, eller en elv bli lagt i rør, opplever du det ikke som et abstrakt tap; du kjenner det som et slag mot deg selv.',
        takeaway: 'Menneskelig modning handler om å utvide sin empati og identifikasjon til å omfatte hele det levende økosystemet.',
      },
    ],
    receptionAndCritique:
      'Norges mest kjente filosof internasjonalt og en global inspirasjonskilde for miljøbevegelsen. Kritisert av enkelte samfunnsforskere for å være politisk naiv i møte med global kapitalisme og for at begrepet «den like retten til å leve og blomstre» skaper uløselige dilemmaer i praksis.',
  },

  hobbes: {
    philosopherId: 'hobbes',
    historicalContext:
      'Levde gjennom en av Englands mest voldelige epoker, der kong Karl I ble henrettet og borgerkrigen rev samfunnet fra hverandre. Hobbes måtte flykte til Paris i ti år. Han skrev selv at moren hans fødte tvillinger: ham og frykten. Frykten for borgerkrig og kaos formet hele hans autoritære politiske filosofi.',
    majorWorks: [
      {
        title: 'Leviathan',
        year: 1651,
        description: 'Statsfilosofiens store mesterverk om menneskenaturen, naturtilstanden og opprettelsen av en mektig statssuveren.',
        url: "https://www.gutenberg.org/ebooks/3207",
        urlLabel: "Les på Project Gutenberg",
      },
      {
        title: 'De Cive (Om borgeren)',
        year: 1642,
        description: 'En tidlig og konsis formulering av samfunnskontrakten og statens rettigheter overfor kirken.',
      },
    ],
    thoughtExperiments: [
      {
        title: 'Naturtilstanden (Alles krig mot alle)',
        storyKey: 'hobbes:naturtilstanden (alles krig mot alle)',
        icon: '👑',
        image: '/images/hooks/hobbes-leviathan.webp',
        description: 'Se for deg hva som skjer hvis politiet, domstolene og lovene forsvinner over natten. Uten en felles overordnet makt vil alles frykt for alle føre til forebyggende angrep.',
        takeaway: 'Uten en sterk stat er menneskelivet «ensomt, fattig, ekkelt, brutalt og kort».',
      },
    ],
    receptionAndCritique:
      'Grunnlegger av moderne statsvitenskap og realistisk politisk teori. Kritisert av liberale og demokratiske tenkere (som Locke og Rousseau) for å overdrive menneskets egoisme og for å gi statssuverenen ubegrenset makt over borgerne.',
  },

  rousseau: {
    philosopherId: 'rousseau',
    historicalContext:
      'Født i Genève som urmakersønn. Levde et omflakkende liv og følte seg aldri hjemme i de parisiske salongenes intellektuelle overfladiskhet. Skriftene hans ble fordømt og brent i både Paris og Genève, og han levde på flukt mye av sitt liv. Hans idéer om folkesuverenitet og likhet ble den intellektuelle ammunisjonen under Den franske revolusjonen.',
    majorWorks: [
      {
        title: 'Samfunnskontrakten (Du contrat social)',
        year: 1762,
        description: '«Mennesket er født fritt, men overalt er det i lenker». Læren om allmennviljen og ekte folkestyre.',
        url: "https://www.gutenberg.org/ebooks/46333",
        urlLabel: "Les på Project Gutenberg",
      },
      {
        title: 'Émile – eller om oppdragelsen',
        year: 1762,
        description: 'Pedagogikkens klassiker: La barnet utvikle seg i pakt med naturen uten å bli ødelagt av samfunnets kunstigheter.',
        url: "https://www.gutenberg.org/ebooks/5427",
        urlLabel: "Les på Project Gutenberg",
      },
      {
        title: 'Om ulikheten blant menneskene',
        year: 1755,
        description: 'Hvordan privat eiendomsrett og sivilisasjon korrumperte menneskets opprinnelige godhet.',
      },
    ],
    thoughtExperiments: [
      {
        title: 'Den første inngjerdringen av jord',
        storyKey: 'rousseau:den første inngjerdringen av jord',
        icon: '🪵',
        image: '/images/hooks/rousseau-gjerdet.webp',
        description: '«Den første som gjerdet inn et stykke jord og sa: Dette er mitt!, og fant folk enfoldige nok til å tro ham, var det borgerlige samfunns sanne grunnlegger.»',
        takeaway: 'Menneskelig ulikhet og krig er ikke en naturnødvendighet, men en historisk oppfinnelse.',
      },
    ],
    receptionAndCritique:
      'Inspirerte både romantikken, pedagogikken og den moderne demokratiske nasjonalstaten. Samtidig har hans påstand om at den som nekter å adlyde allmennviljen må «tvinges til å være fri» fått liberalere til å advare mot totalitære tendenser.',
  },

  wittgenstein: {
    philosopherId: 'wittgenstein',
    historicalContext:
      'Sønn av en av Østerrikes rikeste stålmagnater i Wien. Kjempet frivillig i skyttergravene under første verdenskrig hvor han fullførte sin første bok. Ga bort hele sin enorme farsarv og jobbet som barneskolelærer og gartner i østerrikske landsbyer, før han ble lokket tilbake til Cambridge University som professor.',
    majorWorks: [
      {
        title: 'Tractatus Logico-Philosophicus',
        year: 1921,
        description: 'Den tidlige logiske atomismen: Språket avbilder virkeligheten; «hva man ikke kan tale om, må man tie om».',
        url: "https://www.gutenberg.org/ebooks/5740",
        urlLabel: "Les på Project Gutenberg",
      },
      {
        title: 'Filosofiske undersøkelser (Philosophische Untersuchungen)',
        year: 1953,
        description: 'Utgitt posthumt; et totalt oppgjør med sin egen tidligere filosofi: Mening er ikke avbildning, men *bruk* i sosiale språkspill.',
      },
    ],
    thoughtExperiments: [
      {
        title: 'Bille i esken (Privatspråkargumentet)',
        storyKey: 'wittgenstein:bille i esken (privatspråkargumentet)',
        icon: '🪲',
        image: '/images/hooks/wittgenstein-bille-eske.webp',
        description: 'Anta at alle mennesker har en liten eske med noe inni som kalles en «bille». Ingen kan noensinne se inn i en annens eske. Kunne ordet «bille» bety en privat følelse?',
        takeaway: 'Språklig mening kan ikke være rent privat i sinnet; mening forutsetter felles sosiale regler.',
      },
      {
        title: 'And-kanin-figuren',
        icon: '🦆',
        image: '/images/hooks/wittgenstein-and-kanin.webp',
        description: 'En tegning som kan sees både som et andehode vendt mot venstre og et kaninhode vendt mot høyre.',
        takeaway: 'Vi ser ikke bare passive lysbølger; vi «ser som» (fortolker) basert på begrepene våre.',
      },
    ],
    receptionAndCritique:
      'Regnes som det 20. århundrets største språkfilosof. Han er unik i idéhistorien ved å ha ledet to motstridende intellektuelle revolusjoner (tidlig logisk positivisme og sen pragmatisk hverdagspråksfilosofi). Kritisert av tradisjonelle metafysikere for å redusere dype eksistensielle spørsmål til språklige knuter.',
  },

  augustin: {
    philosopherId: 'augustin',
    historicalContext:
      'Levde i Hippo (i dagens Algerie) i Romerrikets kaotiske nedgangstid. Var vitne til at vestgoterne plyndret selve Roma i 410 e.Kr. – en hendelse som sjokkerte samtiden og fikk hedninger til å gi kristendommen skylden for imperiets fall. Augustin skrev sitt store verk for å forsvare kristendommen og forklare historiens åndelige mening.',
    majorWorks: [
      {
        title: 'Bekjennelser (Confessiones)',
        year: 400,
        description: 'Verdenslitteraturens første dype psykologiske selvbiografi: Om ungdommens synder, begjær og hans dramatiske omvendelse til Gud.',
        url: "https://www.gutenberg.org/ebooks/3296",
        urlLabel: "Les på Project Gutenberg",
      },
      {
        title: 'Om Gudsstaten (De Civitate Dei)',
        year: 426,
        description: 'Historiens kamp mellom to riker: Den jordiske staten (bygget på egenkjærlighet) og Gudsstaten (bygget på kjærlighet til Gud).',
      },
    ],
    thoughtExperiments: [
      {
        title: 'Pæretreet i naboens hage',
        storyKey: 'augustin:pæretreet i naboens hage',
        icon: '🍐',
        image: '/images/hooks/augustin-paeretreet.webp',
        description: 'Som tenåring snek Augustin seg inn i en hage og stjal umodne pærer bare for å kaste dem til grisene. Hvorfor? Ikke fordi han var sulten, men fordi han nøt selve overtredelsen.',
        takeaway: 'Menneskets vilje er skadet av arvesynden og drives mot det gale for dets egen skyld uten Guds nåde.',
      },
    ],
    receptionAndCritique:
      'Formet hele den katolske og protestantiske teologien (både Luther og Calvin var dypt influert av Augustin). Kritisert av moderne tenkere for sitt dystre syn på seksualitet, kvinnekjønn og predestinasjon.',
  },

  aquinas: {
    philosopherId: 'aquinas',
    historicalContext:
      'Dominikanermunk og professor ved universitetet i Paris på 1200-tallet. Dette var høymiddelalderens gullalder, da Aristoteles’ tapte skrifter kom tilbake til Europa via arabiske oversettelser og rystet den kristne kirken. Aquinas viet sitt liv til å bevise at Aristoteles’ fornuft og Bibelens åpenbaring ikke motsier hverandre, men danner en harmonisk enhet.',
    majorWorks: [
      {
        title: 'Summa Theologiae',
        year: 1274,
        description: 'Middelalderens intellektuelle katedral: De fem gudsbevis, naturretten og menneskets dyder.',
        url: "https://www.newadvent.org/summa/",
        urlLabel: "Les på New Advent (Summa Theologiae)",
      },
      {
        title: 'Summa contra Gentiles',
        year: 1264,
        description: 'Et filosofisk forsvar for kristendommen rettet mot ikke-kristne filosofer og lærde.',
      },
    ],
    thoughtExperiments: [
      {
        title: 'De fem veier (Gudsbevisene)',
        storyKey: 'aquinas:de fem veier (gudsbevisene)',
        icon: '⚙️',
        image: '/images/hooks/aquinas-urverket.webp',
        description: 'Alt som beveger seg i universet, beveges av noe annet. Men en uendelig kjede av bevegere bakover i tid er umulig.',
        takeaway: 'Det må finnes en Første Ubevegede Beveger som setter alt i gang uten selv å bli beveget – og dette kaller vi Gud.',
      },
    ],
    receptionAndCritique:
      'Ble utnevnt til kirkelærer (Doctor Angelicus) og utgjør den offisielle filosofiske bærebjelken i den katolske kirke (thomismen). Kritisert av tidligmoderne tenkere for spissfindig skolastisk hårkløveri og for å underkaste fri fornuft teologiske dogmer.',
  },

  foucault: {
    philosopherId: 'foucault',
    historicalContext:
      'Professor ved Collège de France i Paris. Aktiv i fangeopprør, antirasistisk arbeid og homobevegelsen på 1960- og 70-tallet. Han analyserte hvordan moderne institusjoner (fengsler, psykiatriske sykehus, klinikker og skoler) i det skjulte disiplinerer og former menneskers kropp og seksualitet.',
    majorWorks: [
      {
        title: 'Overvåkning og straff (Surveiller et punir)',
        year: 1975,
        description: 'Fra offentlig tortur på torget til moderne disiplinering, timeplaner og overvåkning.',
      },
      {
        title: 'Seksualitetens historie',
        year: 1976,
        description: 'Et oppgjør med «undertrykkingshypotesen»: Seksualitet er ikke noe samfunnet undertrykker, men en diskurs samfunnet produserer for å styre oss.',
      },
      {
        title: 'Galskapens historie',
        year: 1961,
        description: 'Hvordan fornuftens opplysningstid skapte «galskapen» som sitt eget utstøtte motstykke.',
      },
    ],
    thoughtExperiments: [
      {
        title: 'Panoptikon',
        storyKey: 'foucault:panoptikon',
        icon: '👁️',
        image: '/images/hooks/foucault-panoptikon.webp',
        description: 'Et sirkulært fengsel tegnet av Jeremy Bentham der et sentralt tårn kan se inn i alle celler, men fangene kan aldri se om vakten er der eller ikke.',
        takeaway: 'Makt fungerer mest effektivt når den overvåkede internaliserer blikket og disiplinerer seg selv.',
      },
    ],
    receptionAndCritique:
      'En av verdens mest siterte intellektuelle innen humaniora og samfunnsvitenskap. Kritisert av Jürgen Habermas for mangel på et normativt kompass: Hvis all kunnskap er makt, på hvilket grunnlag kan vi da kritisere urettferdighet?',
  },

  arendt: {
    philosopherId: 'arendt',
    historicalContext:
      'Tysk-jødisk filosof som ble arrestert av Gestapo i Berlin i 1933, rømte til Paris og overlevde interneringsleir i Frankrike før hun i 1941 klarte å flykte med båt til USA. Dekket rettssaken mot holocaust-arkitekten Adolf Eichmann i Jerusalem i 1961 for magasinet The New Yorker.',
    majorWorks: [
      {
        title: 'Eichmann i Jerusalem: En rapport om ondskapens banalitet',
        year: 1963,
        description: 'Rapporten som sjokkerte verden: Eichmann var ikke et monster, men en skremmende ordinær byråkrat som manglet evnen til å tenke selv.',
      },
      {
        title: 'Menneskets vilkår (The Human Condition / Vita Activa)',
        year: 1958,
        description: 'Hovedverket om menneskelig handling: Skillet mellom arbeid (overlevelse), verk (gjenstander) og handling (politisk fellesskap).',
      },
      {
        title: 'Totalitarismens opprinnelse',
        year: 1951,
        description: 'Analyse av nazismens og stalinismens fremvekst gjennom antisemittisme, imperialisme og massesamfunnets ensomhet.',
      },
    ],
    thoughtExperiments: [
      {
        title: 'Ondskapens banalitet',
        storyKey: 'arendt:ondskapens banalitet',
        icon: '🏛️',
        image: '/images/hooks/arendt-glassburet.webp',
        description: 'I rettssalen så Arendt ikke en demonisk morder, men en mann som snakket i klisjeer og bare «gjorde plikten sin» for å fremme karrieren i et byråkrati.',
        takeaway: 'Den største ondskapen i moderne tid begås av mennesker som frasier seg sin egen dømmekraft og slutter å tenke.',
      },
    ],
    receptionAndCritique:
      'En av det 20. århundrets modigste og mest innflytelsesrike politiske tenkere. Rapporten om Eichmann skapte en voldsom storm og førte til at mange venner brøt med henne fordi de mente hun bagatelliserte skyld, men i dag står begrepet «ondskapens banalitet» som en universell etisk advarsel.',
  },

  anscombe: {
    philosopherId: 'anscombe',
    historicalContext:
      'Professor i filosofi ved Oxford og Cambridge, og en av Ludwig Wittgensteins nærmeste elever. Da Oxford University i 1956 ville tildele USAs tidligere president Harry S. Truman et æresdoktorat, stilte Anscombe seg modig opp i protest: Truman hadde bevisst beordret drap på hundretusenvis av uskyldige sivile i Hiroshima og Nagasaki, og en slik handling kunne aldri legitimeres, uansett krigsformål.',
    majorWorks: [
      {
        title: 'Modern Moral Philosophy',
        year: 1958,
        description: 'Artikkelen som startet den moderne dydsetikkens renessanse ved å kritisere både pliktetikk og utilitarisme.',
      },
      {
        title: 'Intention',
        year: 1957,
        description: 'En klassiker innen handlingsfilosofi om hva som skiller en villet handling fra en utilsiktet hendelse.',
      },
    ],
    thoughtExperiments: [
      {
        title: 'Sporvognsdilemmaet (Trolley-problemet)',
        icon: '🚋',
        image: '/images/hooks/philippa-foot-sporvogn.webp',
        description: 'En løpsk sporvogn dundrer nedover sporet mot fem banearbeidere. Du står ved en sporveksel og kan styre den inn på et sidespor der én mann arbeider. Trekker du i spaken?',
        takeaway: 'Formulert av Philippa Foot i forlengelsen av Anscombes etikk: Er det tillatt å omdirigere en eksisterende trussel (dobbel virkning), selv om det koster ett liv å redde fem?',
      },
      {
        title: 'Doktrinen om dobbel virkning',
        icon: '⚖️',
        image: '/images/hooks/anscombe-dobbel-virkning.webp',
        description: 'En bonde planter en bombe for å drepe en fiendtlig offiser vel vitende om at et barn i nærheten også vil omkomme, kontra en kirurg som fjerner en kreftsvulst vel vitende om at pasienten kan dø under inngrepet.',
        takeaway: 'Det er en moralsk fundamental forskjell på å ville et onde som middel, og å forutse et onde som en uunngåelig bieffekt.',
      },
    ],
    receptionAndCritique:
      'Gjenskapte dydsetikken som en av de tre store retningene i moderne normativ etikk. Kritisert av utilitarister for å være for opphengt i aktørens indre motiver i stedet for de faktiske konsekvensene i verden.',
  },

  epikur: {
    philosopherId: 'epikur',
    historicalContext:
      'Virket i Athen under den hellenistiske krisetiden etter Aleksander den stores død. Han kjøpte et hus med en hage utenfor bymurene (Kepos) hvor han inviterte alle – inkludert slaver, kvinner og prostituerte – til å leve et enkelt liv viet til vennskap og filosofi, borte fra politikkens maktspill og stress.',
    majorWorks: [
      {
        title: 'Brev til Menoikeus',
        year: -300,
        description: 'Det mest berømte brevet om døden, lykken og hvordan man oppnår sjelefred (ataraxia).',
      },
      {
        title: 'Hovedlæresetninger (Kyriai Doxai)',
        year: -290,
        description: '40 aforismer og leveregler om nytelse, frykt og vennskap.',
      },
    ],
    thoughtExperiments: [
      {
        title: 'Tetrapharmakos (De fire medisinene mot frykt)',
        image: '/images/hooks/epikur-hagen.webp',
        description: '1. Frykt ikke gudene (de bryr seg ikke om oss). 2. Frykt ikke døden (når vi er, er ikke døden; når døden er, er ikke vi). 3. Det gode er lett å oppnå (enkle behov som brød og vann). 4. Det vonde er lett å utholde (enten kortvarig eller dør vi).',
        takeaway: 'Menneskets lidelse skyldes unødvendige begjær og irrasjonell frykt for døden.',
      },
    ],
    receptionAndCritique:
      'Grovt baktalt av stoikere og tidlige kristne som en umoralsk «hedonist» og fråtser (derav det moderne ordet «epikureer»). I realiteten levde Epikur på brød, vann og oliven, og advarte mot sanselig overflod fordi det skaper bakrus og uro.',
  },

  'marcus-aurelius': {
    philosopherId: 'marcus-aurelius',
    historicalContext:
      'Romersk keiser i det 2. århundre e.Kr. Sto overfor enorme kriser: Den antoninske pesten som utslettet store deler av befolkningen, opprør og bitre kriger ved rikets nordgrense mot germanske stammer. Han skrev sine refleksjoner i teltet ved felttogfronten langs Donau som en personlig dagbok for å holde hodet kaldt.',
    majorWorks: [
      {
        title: 'Til meg selv (Meditasjoner)',
        year: 180,
        description: 'Verdenshistoriens mest leste personlige selvhjelpsbok og etiske dagbok om plikt, ydmykhet og fatning.',
        url: "https://www.nb.no/items/URN:NBN:no-nb_digibok_2008071604024",
        urlLabel: "Se boka hos Nasjonalbiblioteket (leses bare på biblioteket)",
      },
    ],
    thoughtExperiments: [
      {
        title: 'Synet fra oven',
        image: '/images/hooks/marcus-aurelius-synet-fra-oven.webp',
        description: 'Lukk øynene og se for deg jorden høyt oppe fra stjernene: Se keiserdømmene, hærene, domstolene og rikdommene som ørsmå maurtuer som forsvinner i det uendelige rommet.',
        takeaway: 'Våre daglige bekymringer og sårede stolthet krymper til ingenting når de sees i lys av kosmos og evigheten.',
      },
    ],
    receptionAndCritique:
      'Står som det fremste eksempelet på Platons ideal om en «filosofkonge». Beundret gjennom to årtusener av ledere, tenkere og vanlige mennesker for sin kompromissløse ærlighet overfor seg selv og sin etiske standhaftighet.',
  },

  seneca: {
    philosopherId: 'seneca',
    historicalContext:
      'Romersk senator, forfatter og keiser Neros privatlærer og rådgiver. Levde midt i Romas farligste maktintriger, ble forvist til Korsika i åtte år, ble ufattelig rik, og ble til slutt beordret av den gale keiser Nero til å begå selvmord i år 65 e.Kr., noe han gjennomførte med stoisk verdighet.',
    majorWorks: [
      {
        title: 'Brev til Lucilius (Epistulae Morales)',
        year: 65,
        description: '124 brev med praktiske råd om vennskap, tidssløsing, alderdom og frykt for døden.',
        url: "https://en.wikisource.org/wiki/Moral_letters_to_Lucilius",
        urlLabel: "Les på Wikisource (Moral Letters)",
      },
      {
        title: 'Om livets korthet (De Brevitate Vitae)',
        year: 49,
        description: '«Livet er langt hvis du vet å bruke det.» Problemet er ikke at vi har lite tid, men at vi kaster bort mye av den.',
        url: "https://en.wikisource.org/wiki/On_the_shortness_of_life",
        urlLabel: "Les på Wikisource",
      },
    ],
    thoughtExperiments: [
      {
        title: 'Premeditatio Malorum (Foregrip det verste)',
        image: '/images/hooks/seneca-premeditatio.webp',
        description: 'Tenk hver morgen over det verste som kan skje i dag: Du kan bli syk, miste pengene dine, eller bli sviktet av en venn.',
        takeaway: 'Når du har sett det verste i øynene på forhånd, kan ingenting overrumple eller knekke deg.',
      },
    ],
    receptionAndCritique:
      'En mester i det latinske essayspråket. Kritisert i samtiden og ettertiden for hykleri: Han forkynte nøysomhet og forakt for rikdom, men var samtidig en av Romerrikets rikeste menn og tjente en tyrann som Nero.',
  },

  epiktet: {
    philosopherId: 'epiktet',
    historicalContext:
      'Født som slave i Hierapolis (i dag Tyrkia). Hans romerske herre mishandlet ham så grovt at han ble halt for resten av livet. Fikk etter hvert sin frihet og grunnla en berømt filosofiskole i Hellas. Han eide nesten ingenting annet enn en stråmatte og en leirlykt.',
    majorWorks: [
      {
        title: 'Håndbok i livskunst (Encheiridion)',
        year: 125,
        description: 'En ultrakonsis praktisk guide til stoisk sjelefred og mental motstandskraft.',
        url: "https://www.nb.no/items/URN:NBN:no-nb_digibok_2011102106034",
        urlLabel: "Se boka hos Nasjonalbiblioteket (leses bare på biblioteket)",
      },
      {
        title: 'Samtaler (Diatribai)',
        year: 108,
        description: 'Nedtegnelser av hans muntlige undervisning gjort av eleven Arrian.',
      },
    ],
    thoughtExperiments: [
      {
        title: 'Kontrollens todeling (Dichotomy of Control)',
        image: '/images/hooks/epiktet-kontrollens-todeling.webp',
        description: 'Del verden strengt i to: 1. Ting som er under din kontroll (dine meninger, verdier, reaksjoner og valg). 2. Ting som ikke er under din kontroll (kroppen din, ryktet ditt, været, andre menneskers handlinger og døden).',
        takeaway: 'Hvis du bare bryr deg om det du har kontroll over, kan ingen i hele verden noensinne gjøre deg ulykkelig.',
      },
    ],
    receptionAndCritique:
      'Var keiser Marcus Aurelius’ store åndelige helt og inspirasjonskilden til moderne kognitiv atferdsterapi (CBT / Aaron Beck). Viser at ekte indre frihet er fullstendig uavhengig av ytre lenker.',
  },

  diogenes: {
    philosopherId: 'diogenes',
    historicalContext:
      'Levde i Athen og Korint på 300-tallet f.Kr. Drev kynismen (fra gresk kyon, «hund») til sitt ytterste ved å forkaste enhver borgerlig bekvemmelighet, kleskode og skikk. Han bodde i en stor krukke/tønne (pithos) på torget, tigget til livets opphold og gjorde narr av intellektuelt snobberi.',
    majorWorks: [
      {
        title: 'Ingen skrifter (Levd filosofi)',
        description: 'Diogenes skrev ingen overleverte bøker. Hans liv og offentlige provokasjoner var selve filosofien.',
      },
    ],
    thoughtExperiments: [
      {
        title: 'Lykten i dagslys',
        storyKey: 'diogenes:lykten i dagslys',
        icon: '🏮',
        image: '/images/hooks/diogenes-lykten.webp',
        description: 'Diogenes gikk rundt i Athens gater med en tent lykt midt på blanke formiddagen. Da folk spurte hva han drev med, svarte han: «Jeg leter etter et menneske.»',
        takeaway: 'Menneskene gjemmer seg bak masker av sosial prestisje og hykleri.',
      },
      {
        title: 'Møtet med Aleksander den store',
        icon: '👑',
        image: '/images/hooks/diogenes-aleksander.webp',
        description: 'Verdensherskeren Aleksander kom til Diogenes og sa: «Be meg om hva du vil!» Diogenes svarte: «Flytt deg litt til siden, du skygger for solen min.»',
        takeaway: 'Ekte frihet er å trenge så lite at selv verdens mektigste mann ikke har noe å friste eller true deg med.',
      },
    ],
    receptionAndCritique:
      'En legendarisk motkulturell skikkelse. Beundret av stoikerne for sin ubøyelige viljestyrke og forakt for luksus, men fryktet og avskydd av samtidens borgerskap for sin ublu oppførsel.',
  },

  schopenhauer: {
    philosopherId: 'schopenhauer',
    historicalContext:
      'Sønn av en rik handelsmann i Danzig og Hamburg. Levde i Frankfurt som uavhengig privatskolelærer. La forelesningene sine ved universitetet i Berlin på nøyaktig samme tidspunkt som den feirede Hegel for å utfordre ham – men opplevde den ydmykelsen at alle studentene gikk til Hegel mens Schopenhauers auditorium sto tomt. Var den første store vestlige tenkeren som leste og integrerte indiske Upanishader og buddhisme.',
    majorWorks: [
      {
        title: 'Verden som vilje og forestilling',
        year: 1818,
        description: 'Hovedverket: Virkeligheten bak sanseverdenen er en blind, rastløs og hensynsløs «Vilje til liv» som dømmer oss til lidelse og savn.',
        url: "https://www.gutenberg.org/ebooks/38427",
        urlLabel: "Les på Project Gutenberg",
      },
      {
        title: 'Kunsten å alltid ha rett',
        year: 1831,
        description: '38 kyniske dialektiske knep for å vinne en debatt, uavhengig av sannheten.',
      },
    ],
    thoughtExperiments: [
      {
        title: 'Pinnsvinenes dilemma',
        storyKey: 'schopenhauer:pinnsvinenes dilemma',
        icon: '🦔',
        image: '/images/hooks/schopenhauer-piggsvinene.webp',
        description: 'På en kald vinterdag må en flokk pinnsvin rykke tett sammen for å holde varmen. Men når de kommer for nær, stikker piggene deres hverandre smertefullt. Rygger de unna, fryser de i hjel.',
        takeaway: 'Menneskelige relasjoner er en evig balanse mellom ensomhetens kulde og nærhetens sår.',
      },
    ],
    receptionAndCritique:
      'Fascinert og formet både den unge Nietzsche, Sigmund Freud (det ubevisste og driftene) og Leo Tolstoj. Kritisert for overdreven pessimisme og for at hans livsførsel (god mat og luksus) ikke helt matchet hans asketiske buddhisme-ideal.',
  },

  logstrup: {
    philosopherId: 'logstrup',
    historicalContext:
      'Født i København i 1905. Han studerte teologi og hadde studieopphold ved flere tyske universiteter, blant annet hos Martin Heidegger i Freiburg. Fra 1936 til 1943 var han prest på Vest-Fyn, og under den tyske okkupasjonen deltok han i motstandsbevegelsen. Fra 1943 til 1976 var han professor i etikk ved Aarhus Universitet. Boka om den etiske fordring fra 1956 fikk stor innflytelse.',
    majorWorks: [
      {
        title: 'Den etiske fordring',
        year: 1956,
        description: 'Hovedverket om tilliten vi møter hverandre med, og det uuttalte kravet om å ta vare på den andre som følger av den. Skrevet i et allment språk, ikke bare for kristne.',
        url: 'https://www.nb.no/items/URN:NBN:no-nb_digibok_2010071508075',
        urlLabel: 'Les på norsk hos Nasjonalbiblioteket (nb.no)',
      },
      {
        title: 'Norm og spontanitet',
        year: 1972,
        description: 'Videreutvikler tanken om de spontane livsytringene, som tillit og barmhjertighet, og knytter dem til politikk og økonomi.',
      },
      {
        title: 'Metafysik I–IV',
        year: 1976,
        description: 'Bokserien om det vi alle er avhengige av, men ikke rår over: språket, sansningen, livsytringene og døden. De to siste bindene kom ut etter hans død.',
      },
    ],
    thoughtExperiments: [
      {
        title: 'Hilsenen som ikke ble besvart',
        icon: '👋',
        image: '/images/hooks/logstrup-hilsenen.webp',
        description: 'Du smiler og hilser på en klassekamerat i gangen, men hun ser bort og går forbi. Det er bare et øyeblikk, men det henger i resten av dagen. Hvorfor kan noe så lite bety så mye?',
        takeaway: 'Løgstrup mente at vi alltid møter hverandre med litt tillit, og at vi dermed legger noe av livet vårt i den andres hender. Holdningen vår gjør den andres verden større eller mindre, lysere eller mørkere.',
      },
      {
        title: 'Vennen som ber om hjelp til å lyve',
        icon: '🤝',
        image: '/images/hooks/logstrup-vennen.webp',
        description: 'En venn ber deg dekke over at hun skulket, og si til foreldrene hennes at hun var hos deg. Hun stoler på deg. Tar du vare på henne best ved å gjøre som hun ber om?',
        takeaway: 'Den etiske fordring sier at du skal handle for den andres skyld, ikke for din egen. Men den sier ikke hva du skal gjøre, og det er ikke alltid det samme som det den andre ønsker. Det må du vurdere selv.',
      },
    ],
    receptionAndCritique:
      'Regnes som en av de viktigste nordiske etikerne i det 20. århundret. Sammen med den svenske teologen Gustaf Wingren hørte han til den skandinaviske skapelsesteologien. Den etiske fordring brukes mye i undervisning i etikk og omsorgsfag. Kritikere har spurt om et krav som ikke sier hva vi skal gjøre, kan veilede oss, og om etikken hans forutsetter en kristen skapertro.',
  },

  skjervheim: {
    philosopherId: 'skjervheim',
    historicalContext:
      'Vokste opp på garden Skjervheim i Myrkdalen ved Voss, som den eldste av tre søsken. Han studerte ved Universitetet i Oslo fra 1947 og tok magistergraden i filosofi i 1957, med Arne Næss som veileder. Forholdet til Næss var ofte stormfullt, for Skjervheim kritiserte den vitenskapsfilosofien Næss sto for. Etter fire år i München arbeidet han i Oslo og fra 1969 i Bergen, der han ble professor i 1982. Samme år var han med på å starte Nytt Norsk Tidsskrift. Han skrev det meste på nynorsk.',
    majorWorks: [
      {
        title: 'Deltakar og tilskodar',
        year: 1957,
        description: 'Essayet om de to måtene vi kan forholde oss til et annet menneske på: ta del i det den andre sier, eller betrakte det utenfra som et faktum. Kåret til en av de viktigste norske sakprosatekstene etter krigen.',
        url: 'https://www.nb.no/items/URN:NBN:no-nb_digibok_2010062120010',
        urlLabel: 'Les på nynorsk hos Nasjonalbiblioteket (nb.no)',
      },
      {
        title: 'Objectivism and the Study of Man',
        year: 1959,
        description: 'Magisteravhandlingen om grensene for å studere mennesker som objekter, slik naturvitenskapen studerer naturen.',
      },
      {
        title: 'Det liberale dilemma',
        year: 1968,
        description: 'Essays om grunnlaget for liberalismen, og en kritikk av den politiske radikalismen på 1960-tallet.',
      },
      {
        title: 'Ideologianalyse, dialektikk, sosiologi',
        year: 1973,
        description: 'Regnes som hovedverket: om forholdet mellom samfunnsvitenskap, historie og filosofi, og om grensene for å avsløre andres meninger som ideologi.',
      },
    ],
    thoughtExperiments: [
      {
        title: 'Du er bare sur',
        icon: '🗣️',
        image: '/images/hooks/skjervheim-du-er-bare-sur.webp',
        description: 'En venn sier at læreren var urettferdig mot ham i dag. Du kan spørre hva som skjedde, og tenke over om han har rett. Eller du kan si: «Du er bare sur fordi du fikk dårlig karakter.» Hva er forskjellen på de to svarene?',
        takeaway: 'Det første svaret gjør deg til deltaker: dere snakker om saken sammen. Det andre gjør deg til tilskuer: du forklarer det han sier som et faktum om humøret hans. Skjervheim mente at tilskuerrollen kan bli en måte å slippe å ta den andre på alvor.',
      },
      {
        title: 'Overtale eller overbevise',
        icon: '🎓',
        image: '/images/hooks/skjervheim-overtale-eller-overbevise.webp',
        description: 'To lærere vil få klassen til å forstå hvorfor demokrati er viktig. Den ene lover belønning til dem som svarer riktig. Den andre legger fram grunner og lar elevene prøve dem og protestere. Hvem lærer elevene mest av?',
        takeaway: 'Skjervheim skilte mellom å overtale, der eleven blir et objekt som skal påvirkes, og å overbevise, der læreren og eleven er likeverdige i en samtale om saken. Han så samtalene til Sokrates som forbildet.',
      },
    ],
    receptionAndCritique:
      'Regnes som en av de mest innflytelsesrike norske filosofene etter krigen, særlig i samfunnsfag og pedagogikk. Deltakar og tilskodar ble i 2011 tatt med i Norsk sosiologisk kanon, og tankene hans ble kjent i Europa blant annet gjennom vennen Jürgen Habermas. Kritikere har ment at han kunne være for skarp mot samfunnsvitenskapens metoder, og at skillet mellom deltaker og tilskuer ikke alltid er så klart i praksis.',
  },

  zapffe: {
    philosopherId: 'zapffe',
    historicalContext:
      'Norsk jurist, filosof, forfatter og fjellklatrer fra Tromsø. Skrev sin doktoravhandling Om det tragiske ved Universitetet i Oslo i 1941 midt under den tyske okkupasjonen. Bodde store deler av livet i en enkel hytte i Asker og viet seg til klatring, natur og eksistensielle grublerier. Valgte bevisst å forbli barnløs for ikke å påføre nye sjeler eksistensens tragedie.',
    majorWorks: [
      {
        title: 'Om det tragiske',
        year: 1941,
        description: 'Filosofisk doktoravhandling om menneskets eksistensielle overutrustning og det tragiske i naturen.',
        url: "https://www.nb.no/items/URN:NBN:no-nb_digibok_2008061704041",
        urlLabel: "Les hos Nasjonalbiblioteket (nb.no)",
      },
      {
        title: 'Den siste Messias',
        year: 1933,
        description: 'Klassisk essay om de fire forsvarsmekanismene mennesket bruker for ikke å gå til grunne i eksistensiell panikk.',
        url: "https://www.nb.no/search?q=%22Den%20siste%20Messias%22&creator=%22Zapffe%22",
        urlLabel: "Se tekst hos Nasjonalbiblioteket (nb.no)",
      },
    ],
    thoughtExperiments: [
      {
        title: 'Kjempehjorten med for store gevir',
        storyKey: 'zapffe:kjempehjorten med for store gevir',
        icon: '🦌',
        image: '/images/hooks/zapffe-kjempehjorten.webp',
        description: 'Den forhistoriske kjempehjorten utviklet gjennom evolusjonen så enorme gevir at den til slutt ikke klarte å løfte hodet eller rømme fra rovdyr. Mennesket har på samme måte utviklet en overdimensjonert bevissthet.',
        takeaway: 'Mennesket krever mening og rettferdighet av et univers som er blindt og meningsløst; vi er en biologisk feilkonstruksjon.',
      },
    ],
    receptionAndCritique:
      'Norges mest originale eksistensielle tenker. Inspirerte Arne Næss og generasjoner av norske intellektuelle og forfattere. Kritisert for å være for nattsvart og for å overse menneskets evne til å skape genuin glede og fellesskap på tross av universets taushet.',
  },

  holberg: {
    philosopherId: 'holberg',
    historicalContext:
      'Født i Bergen, men virket som professor og rektor ved Københavns Universitet under Danmark-Norges opplysningstid. Reiste på kryss og tvers i Europa til fots og brakte med seg moderne europeiske opplysningsidéer (John Locke, naturretten og vitenskapelig rasjonalitet) til Norden.',
    majorWorks: [
      {
        title: 'Nils Klims underjordiske reise',
        year: 1741,
        description: 'Satirisk science-fiction-roman om en bergenser som faller inn i jordens indre og oppdager utopiske samfunn hvor trær snakker og kvinner og menn er likestilt.',
        url: "https://www.gutenberg.org/ebooks/15479",
        urlLabel: "Les på Project Gutenberg",
      },
      {
        title: 'Moralske tanker',
        year: 1744,
        description: 'Kloke, humoristiske og tolerante essays om menneskenaturen, fordommer og etikk.',
      },
      {
        title: 'Erasmus Montanus',
        year: 1723,
        description: 'Komedie som parodierer studenters oppblåste latin-snobberi mot sunn fornuft.',
      },
    ],
    thoughtExperiments: [
      {
        title: 'Potu-riket under jorden',
        image: '/images/hooks/holberg-potu.webp',
        description: 'Nils Klim havner i landet Potu under jorden, der kloke trær styrer. I Potu har kvinner og menn nøyaktig samme rettigheter, men den som foreslår en ny lov må ha en løkke rundt halsen mens forslaget debatteres – blir det avvist, heises han opp!',
        takeaway: 'Kritikk av forhastede politiske innfall og hyllest til likeverd og fornuftig toleranse.',
      },
    ],
    receptionAndCritique:
      'Nordens fremste opplysningsmann og grunnleggeren av moderne dansk-norsk litteratur og dramatikk. Kritisert i samtiden av konservative pietister for sine uærbødige satirer, men elsket som fornuftens og humorens talsmann.',
  },

  heraklit: {
    philosopherId: 'heraklit',
    historicalContext:
      "Virket i den joniske handelsbyen Efesos (i dag Tyrkia) ca. 500 f.Kr., i en brytningstid preget av persisk ekspansjon og gresk bystatskultur. Han tilhørte byens arvelige fyrsteslekt, men frasa seg sine kongelige privilegier til fordel for sin bror for å vie seg helt til filosofisk kontemplasjon. Han ble kalt «den dunkle» (skoteinos) på grunn av sin gåtefulle aforistiske stil og tilbaketrukne forakt for massenes overfladiskhet.",
    majorWorks: [
      {
        title: "Om naturen (overleverte fragmenter)",
        year: -500,
        description: "En samling aforismer og poetiske fragmenter om Logos, kosmisk ild og motsetningenes dynamiske harmoni.",
      },
    ],
    thoughtExperiments: [
      {
        title: "Elven du aldri stiger ned i to ganger",
        image: '/images/hooks/heraklit-elven.webp',
        description: "Går du ut i en elv, er det aldri det samme vannet som omgir deg andre gang – nye vannmasser strømmer uavbrutt til, og du selv har i mellomtiden også endret deg.",
        takeaway: "Virkeligheten er ikke en samling statiske ting, men en uopphørlig prosess av forandring (panta rhei).",
      },
      {
        title: "Buen og lyren (Motsetningenes spenning)",
        image: '/images/hooks/heraklit-buen-og-lyren.webp',
        description: "Både buen og lyren fungerer bare fordi strengen trekkes i motsatt retning av treverket; det er motstridende krefter i balanse som skaper pilens kraft og musikkens harmoni.",
        takeaway: "Konflikt og motsetninger er ikke onder som skal utryddes, men selve universets skapende drivkraft.",
      },
    ],
    receptionAndCritique:
      "Inspirerte stoikerne, Hegel og Nietzsche, som hyllet ham som den første tenkeren som forsto at væren er kontinuerlig vorden. Samtidig ble han skarpt kritisert av Parmenides og Platon for å oppheve muligheten for stabil viten: Hvis alt flyter, hvordan kan noe erkjennes med sikkerhet?",
  },

  parmenides: {
    philosopherId: 'parmenides',
    historicalContext:
      "Levde i den greske kolonien Elea i Sør-Italia ca. 500 f.Kr. Han grunnla den eleatiske skolen og formulerte et lovverk for sin hjemby som borgerne sverget troskap til i generasjoner. Han var den første i vestlig tenkning som stilte opp et rent deduktivt, logisk bevis for virkelighetens natur, uavhengig av hva sansene forteller oss.",
    majorWorks: [
      {
        title: "Om naturen (Læredikt)",
        year: -480,
        description: "Et heksameterdikt delt i to deler: «Sannhetens vei» (Aletheia), som beviser at det værende er ett og uforanderlig, og «Meningenes vei» (Doxa), som forklarer sanseverdenens illusjoner.",
      },
    ],
    thoughtExperiments: [
      {
        title: "Intethetens umulighet",
        image: '/images/hooks/parmenides-intet.webp',
        description: "Prøv å tenke på eller snakke om «ingenting». I samme øyeblikk som du tenker på det, tenker du på noe. Derfor er det umulig for noe å oppstå fra intet (ex nihilo nihil fit), eller å forsvinne inn i intet.",
        takeaway: "Forandring krever at noe blir til av intet; ettersom intet ikke kan eksistere, må forandring være en logisk umulighet og sansenes illusjon.",
      },
    ],
    receptionAndCritique:
      "Grunnla den strenge rasjonalismen og ontologien (læren om væren). Hans elev Zeno forsvarte ham med berømte paradokser (f.eks. Akilles og skilpadden). Platon kalte ham med ærefrykt «den ærverdige og fryktinngytende Parmenides», men måtte begå et «fadermord» i dialogen Sofisten for å gjeninnføre mangfold og forandring i filosofien.",
  },

  pytagoras: {
    philosopherId: 'pytagoras',
    historicalContext:
      "Født på øya Samos i Egeerhavet, men flyktet fra tyrannen Polykrates og slo seg ned i Kroton i Sør-Italia ca. 530 f.Kr. Der etablerte han et strengt religiøst og vitenskapelig brorskap (pytagoreerne) der menn og kvinner delte all eiendom, praktiserte vegetarisme og studerte musikk, geometri og kosmologi. Skolen ble etter hvert møtt med mistenksomhet fra lokalbefolkningen og brent ned under et politisk opprør.",
    majorWorks: [
      {
        title: "Ingen skriftlige verker (Hemmelig muntlig tradisjon)",
        year: -520,
        description: "Pytagoras overlot læren muntlig til sine innvidde disipler (mathematikoi og akousmatikoi) under taushetsløfte.",
      },
    ],
    thoughtExperiments: [
      {
        title: "Den vibrerende strengen (Musikkens matematiske vesen)",
        image: '/images/hooks/pytagoras-strengen.webp',
        description: "Deler du en streng i to nøyaktige halvdeler (forholdet 1:2), høres den samme tonen én oktav høyere. Deler du den 2:3, får du en ren kvint; 3:4 gir en kvart.",
        takeaway: "Skjønnhet og harmoni i sanseverdenen hviler på usynlige, matematiske proporsjoner; pytagoreerne mente at alt i bunn og grunn er tall.",
      },
      {
        title: "Sfærenes harmoni",
        image: '/images/hooks/pytagoras-sfaerenes-harmoni.webp',
        description: "Himmellegemene beveger seg i faste, matematiske baner og må derfor frembringe en uendelig vakker kosmisk klang (musica universalis), som vi ikke hører fordi vi har levd i den siden fødselen.",
        takeaway: "Universet er et ordnet og harmonisk kosmos, ikke et kaotisk kaos.",
      },
    ],
    receptionAndCritique:
      "La grunnsteinen for matematisk naturvitenskap og påvirket Platons idélære og Johannes Keplers planetlover dypt. Kritisert av rasjonelle tenkere i antikken for esoterisk mystikk, kultlignende hemmelighold og forbud mot å røre hestebønner.",
  },

  aspasia: {
    philosopherId: 'aspasia',
    historicalContext:
      "Født i Milet i Lilleasia, en by kjent for friere utdanning for kvinner enn Athen. Hun flyttet til Athen på 400-tallet f.Kr. Som innflytter (metoik) var hun ikke bundet av de strenge athenske lovene som stengte borgerkvinner inne i hjemmet. Hun ble partneren til Athens mektigste statsmann, Perikles, og hennes hjem ble byens fremste intellektuelle salong hvor Sokrates, Anaxagoras og Sofokles møttes for å diskutere filosofi, politikk og retorikk.",
    majorWorks: [
      {
        title: "Perikles’ gravtale (tillagt Aspasia i Platons Menexenos)",
        year: -431,
        description: "Demokratiets mest berømte hyllesttale til de falne i krigen; Platon lar Sokrates hevde at Aspasia forfattet talen.",
      },
    ],
    thoughtExperiments: [
      {
        title: "Den sokratiske dialogens opprinnelse",
        image: '/images/hooks/aspasia-dialogen.webp',
        description: "I Aischines’ dialog lar Aspasia et ektepar innse at uansett hvor rik naboens hest eller kones smykker er, vil de alltid foretrekke den beste ektefellen – og at dyd derfor krever at man gjør seg selv til det beste mennesket for sin partner.",
        takeaway: "Gjennom ledende, empatiske spørsmål kan mennesker bringes til å erkjenne etiske sannheter på egen hånd – forløperen til den sokratiske metoden.",
      },
    ],
    receptionAndCritique:
      "Vant enorm beundring fra Sokrates som kalte henne sin læremester i retorikk og kjærlighetens kunst. Samtidig ble hun utsatt for nådeløse angrep og rettssaker fra athenske komedieforfattere og konservative politikere som svertet henne som en kurtisane (hetaira) fordi en kvinne med makt og intellekt brøt med alle tradisjonelle kjønnsroller.",
  },

  hypatia: {
    philosopherId: 'hypatia',
    historicalContext:
      "Virket i Alexandria i Egypt på slutten av 300-tallet og begynnelsen av 400-tallet e.Kr., datter av matematikeren Theon. Hun ble leder for den nyplatonske skolen i Alexandria og underviste kristne, jødiske og hedenske studenter i matematikk, astronomi og filosofi. I 415 e.Kr. ble hun brutalt myrdet på åpen gate av en kristen mobb hisset opp under en politisk og religiøs maktkamp i byen.",
    majorWorks: [
      {
        title: "Kommentar til Diofants Aritmetikk",
        year: 400,
        description: "Et banebrytende verk innen tidlig algebra og ligningsteori som bidro til å bevare gresk matematikk.",
      },
      {
        title: "Kommentar til Apollonios’ Kjeglesnitt",
        year: 405,
        description: "Avhandling om geometriske kurver (ellipser, parabler, hyperbler) som senere ble sentrale for planetbaner.",
      },
    ],
    thoughtExperiments: [
      {
        title: "Astrolabiet og himmelens mekanikk",
        image: '/images/hooks/hypatia-astrolabiet.webp',
        description: "Ved å holde et astrolabium mot nattehimmelen kan man beregne nøyaktig tid og stjernenes posisjon ut fra geometriske prinsipper.",
        takeaway: "Menneskets fornuft kan avlese og forstå universets storslåtte lover uten å ty til blind overtro.",
      },
    ],
    receptionAndCritique:
      "Ble stående i historien som antikkens fremste kvinnelige vitenskapskvinne og et tragisk symbol på opplysningens undergang i overgangen til middelalderen. Voltaire, opplysningstidens tenkere og moderne feminister har hyllet henne som en martyr for intellektuell frihet og vitenskapelig nysgjerrighet.",
  },

  xunzi: {
    philosopherId: "xunzi",
    historicalContext: "Het egentlig Xun Kuang, og Xunzi betyr Mester Xun. Han ble født i staten Zhao rundt 310 f.Kr., midt i De stridende staters tid, da kinesiske stater kriget mot hverandre i over hundre år. Som ung dro han til staten Qi, der Jixia-akademiet var det viktigste møtestedet for filosofer, og der lærte han alle de store retningene i sin tid å kjenne. Senere reiste han mellom statene og prøvde å få herskere til å styre etter hans ideer, blant annet i Qin. Til slutt fikk han et embete i Lanling i staten Chu, men mistet det da beskytteren hans, Lord Chunshen, ble myrdet i 238 f.Kr.",
    majorWorks: [
      {
        title: "Xunzi",
        description: "Samling av Xunzis skrifter i 32 kapitler. De fleste er sammenhengende essays, ikke samtaler eller fabler, og samlingen er den største fra det tidlige Kina som kan knyttes til én forfatter. Den ble satt sammen av bibliotekaren Liu Xiang i det første århundret f.Kr.",
        url: "https://ctext.org/xunzi",
        urlLabel: "Les på Chinese Text Project (ctext.org)"
      },
      {
        title: "Menneskenaturen er ond (Xing'e)",
        description: "Kapittel 23, det mest siterte i boka. Xunzi argumenterer mot Mengzi og hevder at vi fødes med lyster som fører til strid, og at alt godt i oss kommer fra læring og bevisst innsats."
      },
      {
        title: "Om himmelen (Tianlun)",
        description: "Kapittel 17. Himmelen følger faste mønstre og griper ikke inn i menneskenes liv. Rare ting på himmelen er ingen varsler, og seremonier har ingen magisk virkning."
      },
      {
        title: "Å rette opp navnene (Zhengming)",
        description: "Kapittel 22, om språk. Ord får betydningen sin ved avtale, men de må passe med virkeligheten. Xunzi angriper ordkløverier som påstanden om at en hvit hest ikke er en hest."
      }
    ],
    thoughtExperiments: [
      {
        title: "Det krokete treet",
        icon: "🪵",
        image: "/images/hooks/xunzi-det-krokete-treet.webp",
        description: "En snekker har et krokete trestykke. Det blir ikke rett av seg selv, uansett hvor lenge han venter. Det må spennes fast i en ramme som retter det ut. En klump leire blir heller aldri en krukke uten en pottemaker. Tenk på noe du kan i dag, som å sykle, skrive eller spille et instrument. Kunne du det da du ble født?",
        takeaway: "Xunzi mente at mennesket er som det krokete treet: Det gode kommer ikke av seg selv, men gjennom læring, øving og gode forbilder. Derfor er lærere og ritualer så viktige for ham. Samtidig var han optimist, for han mente at alle kan bli gode, også de som starter krokete."
      },
      {
        title: "Regnofferet",
        icon: "🌧️",
        image: "/images/hooks/xunzi-regnofferet.webp",
        description: "Det har vært tørke lenge, og folk holder en stor seremoni der de ber om regn. Dagen etter regner det. Virket seremonien? Kanskje kjenner du igjen tanken fra lykkesokker før en kamp, eller en bestemt penn som du alltid bruker på prøver.",
        takeaway: "Xunzi svarte at det ville ha regnet uansett. Himmelen følger faste mønstre og svarer ikke på bønner. Likevel mente han at seremonier er verdt å holde, fordi de er vakre og binder folk sammen. Feilen er å tro at de har magisk kraft."
      }
    ],
    receptionAndCritique: "Mot slutten av livet var Xunzi den mest kjente læreren i Kina, og flere av elevene hans fikk stor makt, blant dem Han Fei og Li Si i staten Qin. Senere fikk han skylden for det harde styret i Qin-dynastiet, og etter at Zhu Xi tok avstand fra ham på 1100-tallet, ble Mengzi i stedet regnet som Konfucius' rette arvtaker. Kritikere har ment at når moralen må komme utenfra, blir den lett et redskap for strenge herskere, og noen kinesiske tenkere rundt 1900 ga ham skylden for lang tids autoritært styre. I dag regnes han som en av Kinas største tenkere, og mange forskere mener at han og Mengzi sto nærmere hverandre enn det ser ut, fordi begge mente at alle mennesker kan bli gode."
  },

  'zhu-xi': {
    philosopherId: "zhu-xi",
    historicalContext: "Født i 1130 i Fujian i Sør-Kina, under Det sørlige Song-dynastiet, som lå i strid med jurchenernes Jin-rike i nord. Faren mistet embetet sitt fordi han var imot at regjeringen ga etter for jurchenerne. Som femåring skal Zhu Xi ha spurt hva som lå bortenfor himmelen. I ungdommen studerte han både daoisme og chan-buddhisme, og han besto den høyeste embetseksamenen allerede som 19-åring, før læreren Li Tong overbeviste ham om at den konfucianske veien var den rette. Han holdt seg helst unna hoffpolitikken og tok stillinger som tempelvokter, så han fikk tid til å studere, skrive og undervise hundrevis av elever. I 1196 ble læren hans stemplet som falsk av motstandere ved hoffet, og han mistet stillingene sine, men nesten tusen mennesker kom likevel i begravelsen hans i 1200.",
    majorWorks: [
      {
        title: "Kommentarer til de fire bøkene (Sishu zhangju jizhu)",
        description: "Zhu Xi valgte ut fire tekster, Konfucius’ Samtaler, Mengzi, Den store lærdom og Læren om midten, som en samlet inngang til konfucianismen, og skrev kommentarer til dem. Fra 1313 til 1905 var de grunnlaget for de keiserlige embetseksamenene i Kina.",
        url: "https://zh.wikisource.org/wiki/%E5%9B%9B%E6%9B%B8%E7%AB%A0%E5%8F%A5%E9%9B%86%E8%A8%BB",
        urlLabel: "Les på klassisk kinesisk hos Wikisource"
      },
      {
        title: "Jinsilu (Refleksjoner over det som er nær)",
        year: 1175,
        description: "En lesebok satt sammen med vennen Lü Zuqian, med utvalgte tekster av de nykonfucianske tenkerne før dem, blant andre Zhou Dunyi, brødrene Cheng og Zhang Zai. Den skulle hjelpe nybegynnere å finne fram i en stor og vanskelig litteratur.",
        url: "https://zh.wikisource.org/wiki/%E8%BF%91%E6%80%9D%E9%8C%84",
        urlLabel: "Les på klassisk kinesisk hos Wikisource"
      },
      {
        title: "Renshuo (Avhandling om menneskelighet)",
        description: "Et kort skrift der menneskelighet (ren) knyttes til naturens egen trang til å skape og la ting vokse. Hos mennesket blir denne trangen til omsorg og ansvar for andre. Definisjonen hans av ren ble stående i tradisjonen etter ham."
      },
      {
        title: "Zhuzi yulei (Mester Zhus samtaler, ordnet etter emne)",
        year: 1270,
        description: "Elevene skrev ned tusenvis av samtaler med Zhu Xi. Notatene ble samlet og ordnet etter emne av Li Jingde i 1270, sytti år etter Zhu Xis død. Her ser vi ham forklare, svare på spørsmål og tenke høyt.",
        url: "https://zh.wikisource.org/wiki/%E6%9C%B1%E5%AD%90%E8%AA%9E%E9%A1%9E",
        urlLabel: "Les på klassisk kinesisk hos Wikisource"
      }
    ],
    thoughtExperiments: [
      {
        title: "Skjellene i fjellet",
        icon: "🐚",
        image: "/images/hooks/zhu-xi-skjellene-i-fjellet.webp",
        description: "Du er på tur høyt oppe i fjellet, langt fra havet, og finner små skjell som sitter fast i steinen. Hvordan kan skjell havne på en fjelltopp? Zhu Xi fant slike skjell og tenkte seg at stedet en gang hadde vært havbunn, og at havbunnen senere ble løftet opp og ble til fjell.",
        takeaway: "For Zhu Xi var dette å undersøke ting: å se nøye på noe konkret med et spørsmål i tankene, og lete etter mønsteret bak. Forklaringen hans var ikke vitenskap slik vi kjenner den i dag, men han forklarte det han så, bare med naturlige årsaker."
      },
      {
        title: "Oksekjerra og regelen",
        icon: "🐂",
        image: "/images/hooks/zhu-xi-oksekjerra.webp",
        description: "Du har lært at man aldri skal dytte gamle mennesker. Så ser du en eldre kvinne som står midt i veien, og en okse som har slitt seg, kommer løpende med kjerra bak seg. Skal du følge regelen, eller dytte henne unna?",
        takeaway: "Zhu Xi mente at regler og skikker fungerer godt i vanlige situasjoner, men at noen situasjoner krever at man veier saken selv (quan). Bruddet på regelen må da tjene en dypere verdi, som menneskelighet. Han advarte også: Bare den som har øvd lenge og kjenner situasjonen godt, bør stole på sin egen vurdering framfor regelen."
      }
    ],
    receptionAndCritique: "Zhu Xi regnes som den viktigste nykonfucianske tenkeren, og Store norske leksikon skriver at han fikk nesten like stor innflytelse på Kinas åndsliv som Konfucius selv. Kommentarene hans var grunnlaget for embetseksamenene i Kina fra 1313 til 1905, og skolen hans fikk stor makt også i Korea, Japan og Vietnam. Den største kritikeren, Wang Yangming, prøvde i ungdommen å undersøke bambusen utenfor porten sin i flere dager uten å bli klokere, og mente at metoden var for utadvendt: det gode måtte søkes i ens eget sinn. Senere tenkere som Wang Fuzhi og Dai Zhen mente at Zhu Xi leste sin egen lære om mønster og qi inn i de gamle klassikerne, og andre har ment at læren ble stiv og pugge-preget da den ble eksamenspensum, selv om Stanford-leksikonet mener at Zhu Xis egne skrifter og samtaler er langt mer nyanserte enn eksamensutgaven."
  },

  'wang-yangming': {
    philosopherId: "wang-yangming",
    historicalContext: "Født i 1472 i Yuyao i Zhejiang, under Ming-dynastiet, som sønn av en høy embedsmann. Egentlig het han Wang Shouren; navnet Yangming tok han etter Yangming-grotten på Kuaiji-fjellet, der han bodde en tid. Som ung pugget han Zhu Xis tolkning av de konfucianske klassikerne, for den var grunnlaget for statseksamenene, men han var også lenge dratt mot daoisme og buddhisme. Etter eksamen i 1499 ble han embedsmann, men i 1506 forsvarte han kolleger som en mektig evnukk ved hoffet hadde fått fengslet. Han fikk 40 slag og ble sendt i eksil til fjellene i Guizhou, og der kom han i 1508 fram til kjernen i sin egen filosofi. Senere ble han guvernør og general, slo ned flere opprør, bygde skoler og samlet hundrevis av elever, før han døde i 1529 på vei hjem fra et felttog.",
    majorWorks: [
      {
        title: "Chuanxilu (Instruksjoner for praktisk liv)",
        description: "Samtaler og brev der Wang forklarer læren sin for elevene. Elevene hans samlet og ga ut tekstene i tre deler. Her står blant annet læren om at kunnskap og handling er ett, og fortellingen om bambusen.",
        url: "https://zh.wikisource.org/wiki/%E5%82%B3%E7%BF%92%E9%8C%84",
        urlLabel: "Les originalteksten på kinesisk (Wikisource)"
      },
      {
        title: "Daxue wen (Spørsmål om Den store lærdom)",
        year: 1527,
        description: "En kort innføring for nye elever, skrevet ned av en elev kvelden før Wang dro for å slå ned et opprør. Den åpner med tanken om at det gode mennesket er én kropp med himmel, jord og alle ting, og gir en annen tolkning av klassikeren Den store lærdom enn den Zhu Xi hadde gitt.",
        url: "https://zh.wikisource.org/wiki/%E5%A4%A7%E5%AD%B8%E5%95%8F",
        urlLabel: "Les originalteksten på kinesisk (Wikisource)"
      }
    ],
    thoughtExperiments: [
      {
        title: "Sju dager foran bambusen",
        icon: "🎋",
        image: "/images/hooks/wang-yangming-bambusen.webp",
        description: "Som ung ville Wang følge det han trodde var Zhu Xis råd: Gransk tingene i verden, så finner du mønsteret som forteller hvordan alt henger sammen, også hva som er rett. Han og en venn som het Qian, satte seg foran bambusen i hagen. Qian stirret på den dag og natt, og etter tre dager ble han syk. Wang holdt ut i sju dager, og så ble også han syk. Hvis du ville finne ut hvordan du skal være et godt menneske, hvor ville du lett?",
        takeaway: "Mange år senere, i eksilet i Guizhou, mente Wang at han hadde lett på feil sted. Det rette finnes ikke ute i tingene, men i ens eget sinn. Det er likevel ikke sikkert at Wang forsto Zhu Xi riktig: Zhu Xi la mest vekt på å studere klassikerne, ikke på å stirre på planter."
      },
      {
        title: "Den tette nesen",
        icon: "👃",
        image: "/images/hooks/wang-yangming-den-tette-nesen.webp",
        description: "Du har såret en venn, og du sier til deg selv at du vet at du burde si unnskyld. Men dagene går, og du gjør det aldri. Wang ville spurt: Visste du det egentlig? Han sammenlignet med en vond lukt. Når du kjenner stanken, misliker du den med en gang. Du bestemmer deg ikke for å mislike den etterpå. Men den som er tett i nesen, kjenner ikke lukten og bryr seg ikke om den.",
        takeaway: "For Wang er det å kjenne det gode og det å bli dratt mot det én og samme ting. Når kunnskap ikke blir til handling, er det fordi egoistiske ønsker står i veien, som en tett nese. En innvending er at man godt kan forstå at noe er galt uten å få lyst til å gjøre noe med det."
      }
    ],
    receptionAndCritique: "Sammen med Lu Xiangshan regnes Wang som en av grunnleggerne av sinnets skole, den ene av nykonfucianismens to hovedretninger, og etter hans død ble den svært utbredt i Kina. I Japan ble læren kalt Yōmeigaku, og den inspirerte tenkere som Nakae Tōju og noen av lederne bak Meiji-restaurasjonen i 1868. Kritikerne var mange: Luo Qinshun fryktet at læren gjorde moralen vilkårlig og subjektiv, og på 1700-tallet mente Dai Zhen at nykonfucianere som Wang fikk folk til å ta sine egne meninger for en ufeilbarlig moralsk sans, og at de overså verdien av vanlige kroppslige behov. I dag mener mange nye konfucianere, som Mou Zongsan, at Wang forsto konfucianismen bedre enn Zhu Xi."
  },

  'yi-hwang': {
    philosopherId: "yi-hwang",
    historicalContext: "Yi Hwang, ofte kalt Toegye, ble født i 1501 i landsbyen Ongye-ri ved Andong i provinsen Gyeongsang, som den yngste av åtte barn. Landet ble da styrt av Joseon-dynastiet, som helt fra starten i 1392 hadde gjort nykonfucianismen til offisiell lære. Han studerte ved det statlige akademiet Sungkyunkwan i Seoul, besto embetseksamen med topp resultat i 1534 og tjente fire konger gjennom rundt førti år. Han ble lei av maktkampene ved hoffet og trakk seg flere ganger tilbake til hjemtraktene, og i 1560 grunnla han en liten skole der han studerte og underviste. Etter hans død gjorde elevene skolen om til akademiet Dosan seowon i 1574.",
    majorWorks: [
      {
        title: "Ti diagrammer om vismannslæren (Seonghak sipdo)",
        year: 1568,
        description: "Yi Hwangs siste store verk, skrevet til den unge kongen Seonjo da han selv var for gammel og syk til å undervise ham. Ti kapitler som hvert begynner med et diagram, og som til sammen viser hele nykonfucianismen, fra synet på universet til hvordan man lever et godt liv. Det er hans mest kjente verk.",
        url: "https://faculty.washington.edu/mkalton/",
        urlLabel: "Les på engelsk i Michael Kaltons oversettelse (faculty.washington.edu)"
      },
      {
        title: "Brevvekslingen med Ki Daeseung om de fire og de sju",
        year: 1559,
        description: "Lange brev mellom Yi Hwang og den 26 år yngre Ki Daeseung fra 1559 til 1566, om hvordan Mengzis fire gode spirer henger sammen med de sju vanlige følelsene. Regnes som den viktigste filosofiske debatten i Koreas historie."
      },
      {
        title: "Tolv sanger fra Dosan (Dosan sibigok)",
        description: "En samling sijo, en kort koreansk diktform på tre linjer som var populær blant de lærde. Diktene handler blant annet om å følge veien de gamle vismennene gikk, og om grønne fjell og vann som renner dag og natt."
      }
    ],
    thoughtExperiments: [
      {
        title: "Brevet fra den unge lærde",
        icon: "✉️",
        image: "/images/hooks/yi-hwang-brevet-fra-kobong.webp",
        description: "Tenk deg at du er den mest kjente læreren i landet. En dag får du høre at en ung lærd, 26 år yngre enn deg, mener at noe du har skrevet, er feil. Dette skjedde med Yi Hwang i 1559, da Ki Daeseung begynte å stille spørsmål ved hvordan han forklarte de fire spirene og de sju følelsene. Yi Hwang kunne ha avfeid ham. Hva ville du ha gjort?",
        takeaway: "Yi Hwang skrev tilbake, og de to brevvekslet i sju år. Han gikk gjennom kritikken punkt for punkt og skrev ned hvor han hadde misforstått Ki, hvor han selv hadde tatt feil, hvor de var enige, og hvor de fortsatt var uenige. Han presset ikke på for at de skulle bli helt enige. Debatten tvang ham til å tenke skarpere, og den ble den mest berømte i Koreas filosofihistorie."
      },
      {
        title: "Ti bilder på en skjerm",
        icon: "🖼️",
        image: "/images/hooks/yi-hwang-ti-bilder.webp",
        description: "Da Yi Hwang var gammel og syk og ikke lenger kunne undervise den unge kongen, laget han ti diagrammer med korte tekster om hvordan man blir et klokt og godt menneske. Han ønsket at de skulle settes opp på en skjerm med ti paneler i kongens rom, så blikket hele tiden kunne falle på dem. Tenk på det du ser hver dag, på veggen på rommet ditt eller på mobilen. Former det deg?",
        takeaway: "Yi Hwang mente at man ikke blir vis av å lese noe én gang. Det man ser og tenker over igjen og igjen, blir til slutt en del av en selv. Han mente også at det ikke var noen grunnleggende forskjell på kongen og alle andre når det gjaldt å lære å bli et godt menneske."
      }
    ],
    receptionAndCritique: "Yi Hwang regnes ofte som Koreas viktigste filosof, og portrettet hans står på den sørkoreanske 1000-wonseddelen, med Dosan seowon på baksiden. Elevene hans førte tenkningen videre i Yeongnam-skolen, og tolkningen hans av nykonfucianismen ble også lest i Japan. Ki Daeseung og senere Yi I (Yulgok) kritiserte ham for å skille for skarpt mellom de to slagene følelser, og for å la prinsippet sette ting i gang selv, noe tradisjonen vanligvis ikke hadde gjort. Striden mellom de to retningene varte helt inn på 1900-tallet, og på 1700-tallet avviste tenkerne i bevegelsen for praktisk lærdom (silhak) hele dette metafysiske rammeverket fordi de ville ha en filosofi som var nærmere samfunnets virkelige problemer."
  },

  nishida: {
    philosopherId: "nishida",
    historicalContext: "Nishida Kitarō ble født i 1870 i landsbyen Unoke ved Japanhavet, nord for byen Kanazawa. Han vokste opp i Meiji-tiden, da Japan åpnet seg etter rundt 250 år med nesten stengte grenser og raskt tok inn vestlige skoler, vitenskap og filosofi. Ved universitetet i Tokyo studerte han Kant, Hegel og Schopenhauer, og i nesten ti år etterpå drev han hard zenmeditasjon ved siden av jobben som lærer. I 1910 kom han til universitetet i Kyoto, der han ble professor i filosofi i 1914 og samlet elever og kolleger som senere ble kalt Kyoto-skolen; en kanalsti i byen heter i dag Filosofens vei fordi han ifølge tradisjonen gikk tur der. Livet hans var preget av sorg, for han mistet sin første kone og fire av sine åtte barn. Han døde i Kamakura i juni 1945, to måneder etter at han hadde fullført sitt siste store essay.",
    majorWorks: [
      {
        title: "Zen no kenkyū (En undersøkelse av det gode)",
        year: 1911,
        description: "Den første boka hans, om ren erfaring, om hva virkeligheten er, om det gode og om religion. Den ble hans mest leste bok og ga ham jobben ved universitetet i Kyoto.",
        url: "https://www.aozora.gr.jp/cards/000182/card946.html",
        urlLabel: "Les originalteksten på japansk (Aozora Bunko)"
      },
      {
        title: "Basho (Stedet)",
        year: 1926,
        description: "Essayet der han første gang la fram logikken om stedet: tanken om at alt som finnes, finnes i noe, og at det siste stedet er det absolutte intet."
      },
      {
        title: "Zettai mujunteki jiko dōitsu (De absolutte motsetningenes selvidentitet)",
        year: 1939,
        description: "Et sent essay om hvordan motsetninger som jeg og verden, én og mange, holdes sammen uten å bli det samme. Nishida skrev selv at han her hadde gjort grunntanken sin tydelig.",
        url: "https://www.aozora.gr.jp/cards/000182/card1755.html",
        urlLabel: "Les originalteksten på japansk (Aozora Bunko)"
      },
      {
        title: "Bashoteki ronri to shūkyōteki sekaikan (Stedets logikk og det religiøse verdensbildet)",
        year: 1945,
        description: "Det siste essayet han fullførte, våren 1945. Her skriver han at religion springer ut av at et menneske blir klar over sin egen død, og han legger kjernen i religionen hos den enkelte, ikke hos staten."
      }
    ],
    thoughtExperiments: [
      {
        title: "Klatreren og musikeren",
        icon: "🧗",
        image: "/images/hooks/nishida-klatreren-og-musikeren.webp",
        description: "Tenk deg at du klatrer opp en bratt fjellvegg og må konsentrere deg om hvert eneste grep. Eller at du spiller en sang du kan så godt at fingrene går av seg selv. Akkurat da tenker du ikke at det er du som klatrer eller spiller. Det finnes bare klatringen og musikken. Nishida brukte selv disse to eksemplene.",
        takeaway: "Nishida kalte slike øyeblikk ren erfaring. Her er det ennå ikke noe skille mellom et jeg og en verden. Skillet kommer først når vi stopper opp og tenker over det som skjedde. Derfor mente han at erfaringen kommer før jeget, og at jeget vokser fram av den."
      },
      {
        title: "Hvor er du egentlig?",
        icon: "🌌",
        image: "/images/hooks/nishida-hvor-er-du-egentlig.webp",
        description: "Du skriver adressen din på en konvolutt: navnet, gata, byen, Norge. Så fortsetter du: Jorda, solsystemet, Melkeveien, universet. Alt ligger inne i noe som er større. Men hva ligger universet i? Og hvor er tankene dine mens du skriver?",
        takeaway: "Nishida mente at det å være alltid vil si å være i noe, i et sted (basho). Han tenkte ikke bare på rom, men også på bevissthet: en tanke er i bevisstheten, og bevisstheten er i verden. Det siste stedet, som rommer alt, kan ikke selv ligge i noe annet. Det kalte han det absolutte intet."
      }
    ],
    receptionAndCritique: "Nishida regnes som den viktigste japanske filosofen i det 20. århundre, og som den første japaneren som skapte et eget filosofisk system ved å forene vestlig filosofi med zen og andre asiatiske tradisjoner. Tankene hans har inspirert alt fra samtaler mellom buddhister og kristne til arkitekten Andō Tadao og fysikeren Yukawa Hideki, som fikk Nobelprisen. Mange mener likevel at tekstene hans er tunge, svært abstrakte og fulle av gjentakelser. Mest omstridt er det han skrev under krigen etter oppfordring fra regjeringen, om Japans ledende rolle i Asia og om keiseren: noen leser det som støtte til japansk nasjonalisme og ekspansjon, mens andre peker på at han i en tale for keiseren advarte mot totalitært styre og ble angrepet av ytterliggående nasjonalister for å være for lite opptatt av Japan."
  },

  tagore: {
    philosopherId: "tagore",
    historicalContext: "Rabindranath Tagore ble født i Calcutta (i dag Kolkata) i 1861, som den yngste av mange søsken i en rik og kulturell familie. Faren, Debendranath Tagore, var en av lederne i Brahmo Samaj, en bevegelse som ville fornye hinduismen ut fra de gamle Upanishadene. Tagore kjedet seg på skolen og fikk det meste av utdannelsen hjemme, og et studieopphold i England endte uten eksamen. Fra 1890 styrte han familiens gods i Øst-Bengal, i dag Bangladesh, og der ble han kjent med landsbylivet og folkesangene. I 1901 startet han en skole i Santiniketan, som i 1921 også fikk universitetet Visva-Bharati, et sted der Østens og Vestens kulturer skulle møtes. I 1913 ble han den første ikke-europeeren som fikk en nobelpris, og i 1919 ga han fra seg den britiske adelstittelen i protest mot massakren i Amritsar.",
    majorWorks: [
      {
        title: "Gitanjali (Sangoffer)",
        year: 1910,
        description: "Diktsamling på bengali med sanger til det guddommelige, om natur, lengsel og glede. Den engelske utgaven fra 1912 er et utvalg Tagore oversatte selv, også med dikt fra andre samlinger, og det var først og fremst den som ga ham Nobelprisen.",
        url: "https://www.nb.no/items/URN:NBN:no-nb_digibok_2008040804049",
        urlLabel: "Les på nynorsk hos Nasjonalbiblioteket (nb.no)"
      },
      {
        title: "Sadhana: The Realisation of Life",
        year: 1913,
        description: "Essays på engelsk om forholdet mellom mennesket og universet, om det onde, om kjærlighet og om skjønnhet. Tankene kom fra samtaler Tagore hadde holdt for elevene på skolen sin, og han bygger på Upanishadene og Buddhas lære.",
        url: "https://www.gutenberg.org/ebooks/6842",
        urlLabel: "Les på Project Gutenberg"
      },
      {
        title: "Ghare Baire (Hjemmet og verden)",
        year: 1916,
        description: "Roman om Nikhil, som vil ha reformer og større frihet for kvinner, men er skeptisk til nasjonalisme, kona hans Bimala og den flammende nasjonalisten Sandip. Boka viser hvordan begeistret nasjonalisme kan gli over i hat og vold mot dem som ikke vil være med."
      },
      {
        title: "Nationalism",
        year: 1917,
        description: "Foredrag fra reisene i Japan og USA i 1916–1917, om nasjonalismen i Vesten, i Japan og i India. Tagore skiller mellom samfunnet, som er et mål i seg selv, og nasjonen, som er et folk organisert for et mekanisk formål: makt og egen vinning.",
        url: "https://www.gutenberg.org/ebooks/40766",
        urlLabel: "Les på Project Gutenberg"
      }
    ],
    thoughtExperiments: [
      {
        title: "Papegøyens opplæring",
        icon: "🦜",
        image: "/images/hooks/tagore-papegoyens-opplaering.webp",
        description: "I en fortelling Tagore skrev i 1918, synes en konge at en liten fugl er ubrukelig: den synger og flyr, men leser ikke de hellige skriftene. Han gir ordre om at den skal få opplæring. De lærde bygger et prektig gullbur, skriverne lager fjell av bøker, og mange blir rike på prosjektet. Lærerne stapper boksider inn i nebbet på fuglen, så den verken kan synge eller skrike. Til slutt dør fuglen, og kongen får høre at opplæringen er fullført.",
        takeaway: "Fortellingen gjør narr av skoler som bryr seg mer om bygninger, penger og pensum enn om eleven. Tagore mente at god undervisning skal vekke nysgjerrighet og ikke bare fylle hodet med pugg. På skolen hans i Santiniketan var det få eksamener, og mye av undervisningen foregikk ute, under trærne."
      },
      {
        title: "Statuen ingen ser",
        icon: "🏛️",
        image: "/images/hooks/tagore-statuen-ingen-ser.webp",
        description: "I 1930 møtte Tagore fysikeren Albert Einstein, og samtalen deres ble trykt i avisen The New York Times. Einstein spurte om en berømt marmorstatue fra antikken, Apollon fra Belvedere, fortsatt ville være vakker hvis det ikke fantes noen mennesker lenger. Tenk deg at alle mennesker forsvant, men at statuen ble stående. Ville den fortsatt være vakker? Og ville det som er sant, fortsatt være sant?",
        takeaway: "Tagore svarte nei: uten mennesker ville statuen ikke være vakker, og det var Einstein enig i. Men Einstein mente at sannheten finnes uansett om noen kjenner den. Tagore mente at også sannhet blir virkelig gjennom mennesker. For ham var både skjønnhet og sannhet noe som oppstår i møtet mellom mennesket og verden."
      }
    ],
    receptionAndCritique: "Etter Nobelprisen ble Tagore lest over hele verden og påvirket blant andre Pablo Neruda, Juan Ramón Jiménez og Yasunari Kawabata, og sangene hans er i dag nasjonalsangene til både India og Bangladesh. I Vesten falt interessen raskt: Yeats, som hadde skrevet forordet til Gitanjali, kalte senere bøkene hans sentimentale, og økonomen Amartya Sen mener at bildet av Tagore som en fjern og mystisk vismann skjulte den moderne og kritiske tenkeren han var. Foredraget om nasjonalismen i India ble både hyllet og hånet, og den ungarske filosofen Georg Lukács kalte romanen Hjemmet og verden en karikatur av Gandhi. Mange reagerte også på at Tagore i 1926 først omtalte Mussolini med beundring, før han offentlig tok avstand fra fascismen."
  },

  gandhi: {
    philosopherId: "gandhi",
    historicalContext: "Mohandas Gandhi ble født i 1869 i Porbandar i Gujarat, i det britiskstyrte India, der faren var førsteminister i en liten fyrstestat. Moren levde etter jainismens prinsipper om ikke å skade noe levende, og holdt strenge løfter og faster. Han studerte juss i London og reiste i 1893 til Sør-Afrika, der han ble i over 20 år og kjempet mot diskrimineringen av indere. Der tok han i 1906 i bruk kampmetoden satyagraha, i protest mot en lov som tvang indere og kinesere til å registrere seg med fingeravtrykk. Etter at han kom hjem i 1915, ble han etter hvert lederen for frigjøringskampen mot britene, og folk kalte ham Mahatma, «stor sjel». India ble selvstendig i 1947, delt i India og Pakistan, og 30. januar 1948 ble Gandhi skutt og drept av en hindunasjonalist.",
    majorWorks: [
      {
        title: "Hind Swaraj (Indisk selvstyre)",
        year: 1909,
        description: "Skrevet på gujarati om bord på et skip fra London til Sør-Afrika, som en samtale mellom en leser og en redaktør. Gandhi forklarer hva ekte selvstyre er, hvorfor vold ikke fører fram, og kritiserer den moderne vestlige sivilisasjonen. Britene forbød boka i India.",
        url: "https://en.wikisource.org/wiki/Indian_Home_Rule_(5th_edition)",
        urlLabel: "Les Gandhis egen engelske oversettelse på Wikisource"
      },
      {
        title: "Mine eksperimenter med sannheten (selvbiografi)",
        year: 1927,
        description: "Skrevet i ukentlige avsnitt fra 1925 til 1929 og utgitt i to bind i 1927 og 1929. Boka følger livet hans fram til 1921. Gandhi forteller åpent om feil og svakheter, og beskriver livet sitt som en rekke forsøk på å leve etter sannhet og ikkevold.",
        url: "https://en.wikisource.org/wiki/The_Story_of_My_Experiments_with_Truth",
        urlLabel: "Les Mahadev Desais engelske oversettelse på Wikisource"
      },
      {
        title: "Vi er alle søsken (tekstutvalg på norsk)",
        year: 1999,
        description: "Et utvalg av Gandhis tekster om ikkevold, religion og samfunn, satt sammen av Krishna Kripalani og oversatt til norsk av Olav Hr. Rue, med et innledende essay av fredsforskeren Johan Galtung.",
        url: "https://www.nb.no/items/URN:NBN:no-nb_digibok_2008090800080",
        urlLabel: "Les på norsk hos Nasjonalbiblioteket (nb.no)"
      }
    ],
    thoughtExperiments: [
      {
        title: "Natten på stasjonen",
        icon: "🚂",
        image: "/images/hooks/gandhi-natten-pa-stasjonen.webp",
        description: "Det er vinter i Sør-Afrika i 1893. En ung indisk advokat har billett på første klasse, men en hvit passasjer klager, og en politimann skyver ham av toget i Pietermaritzburg. Han sitter hele natten i et mørkt og iskaldt venterom. Han kan reise hjem til India, late som ingenting har skjedd, eller bli og kjempe. Har du opplevd å bli behandlet urettferdig på grunn av hvem du er? Hva gjorde du?",
        takeaway: "Gandhi skrev senere at han så ydmykelsen som et tegn på en dyp sykdom: fordommer mot mennesker med annen hudfarge. Han bestemte seg for å bli og kjempe mot sykdommen, og heller tåle lidelse selv enn å gi igjen. Han ble i Sør-Afrika i over 20 år."
      },
      {
        title: "En klype salt",
        icon: "🧂",
        image: "/images/hooks/gandhi-en-klype-salt.webp",
        description: "I 1930 var det forbudt for indere å lage sitt eget salt. Britene hadde enerett og la skatt på det, selv om saltet lå fritt i havet. Gandhi gikk nesten 390 kilometer til havet ved Dandi, først med 78 tilhengere og etter hvert med mange flere. Der lagde han salt av sjøvann og brøt loven med vilje. En stor avis skrev at det var vanskelig ikke å le. Hvorfor kan en så liten handling bli så sterk?",
        takeaway: "Alle trenger salt, så alle kunne forstå hva saken gjaldt, både rike og fattige, hinduer og muslimer. Over 60 000 ble fengslet, og nyhetene om fredelige demonstranter som ble slått ned av politiet, gikk verden rundt. Satyagraha virker ved å gjøre uretten synlig for alle, også for dem som utøver den."
      }
    ],
    receptionAndCritique: "Gandhis ikkevoldskamp inspirerte blant andre Martin Luther King og Nelson Mandela, og i Norge skrev Arne Næss og Johan Galtung boka Gandhis politiske etikk (1955); han ble nominert til Nobels fredspris fem ganger, men fikk den aldri. Som ung i Sør-Afrika omtalte han svarte afrikanere nedsettende og ville at indere ikke skulle regnes sammen med dem, selv om synet hans endret seg senere. Dalitlederen B.R. Ambedkar mente at Gandhi ville beholde kastesystemet og bare fjerne diskrimineringen av de kasteløse, og i 1932 sultestreiket Gandhi mot at dalitene skulle få egne valgkretser, slik Ambedkar krevde. Vennen Rabindranath Tagore mente at Gandhis spinnerokk-kampanje gjorde folk til ensformige arbeidere i stedet for tenkende mennesker, og kalte det overtro da Gandhi i 1934 sa at et jordskjelv i Bihar var en straff for synden mot de kasteløse."
  },

  thales: {
    philosopherId: "thales",
    historicalContext: "Thales levde i Milet, en rik handelsby på kysten av det som i dag er Tyrkia, med mange kolonier rundt Svartehavet og en handelsstasjon i Egypt. Han skrev trolig ingenting selv, og hvis han gjorde det, er alt tapt. Det vi vet, kommer fra senere forfattere: Historikeren Herodot skrev over hundre år etter hans død, Aristoteles enda senere, og Diogenes Laertios samlet historier om ham nesten 800 år etter. Herodot forteller at Thales hadde varslet en solformørkelse som kom midt i et slag mellom lyderne og mederne, så de sluttet å kjempe og ble enige om fred. Astronomer har regnet ut at formørkelsen skjedde 28. mai 585 f.Kr., og det er ut fra den at livet hans tidfestes. Grekerne regnet ham blant De sju vise, og han skal ha gitt råd i politikken, blant annet om at de joniske byene burde slå seg sammen.",
    majorWorks: [
      {
        title: "Ingen bevarte skrifter",
        description: "Allerede i antikken var folk uenige om Thales skrev noe. Diogenes Laertios forteller at noen mente han skrev om solverv og jevndøgn, mens andre mente at han ikke etterlot seg noe skriftlig. Ingenting er bevart, og vi har ingen setninger som sikkert er hans egne."
      },
      {
        title: "Herodot: Historie, bok 1",
        description: "Den eldste bevarte kilden om Thales. Herodot forteller om solformørkelsen han varslet, og om noe mange grekere trodde: at Thales hjalp kong Krøsus over elva Halys ved å grave et nytt løp, så elva ble delt i to. Den siste historien trodde ikke Herodot selv på.",
        url: "https://www.nb.no/items/URN:NBN:no-nb_digibok_2010070603044",
        urlLabel: "Les på norsk hos Nasjonalbiblioteket (nb.no)"
      },
      {
        title: "Aristoteles: Metafysikken, bok 1",
        description: "Her kaller Aristoteles Thales grunnleggeren av naturfilosofien og forteller at han mente vann er det første prinsippet, og at jorda flyter på vann. Begrunnelsen Aristoteles gir, sier han selv er en gjetning. Historien om olivenpressene står i et annet verk av ham, Politikken, bok 1.",
        url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0052:book=1:section=983b",
        urlLabel: "Les på engelsk hos Perseus Digital Library"
      },
      {
        title: "Diogenes Laertios: Berømte filosofers liv, bok 1",
        description: "En samling fra 200-tallet e.Kr. med de fleste historiene om Thales: at han lærte geometri hos prester i Egypt, at han målte pyramidene med skyggen deres, ordtak som ble knyttet til ham, og hvordan han døde. Diogenes gjengir ofte flere kilder som sier hverandre imot, uten å avgjøre hvem som har rett.",
        url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0258:book=1:chapter=1",
        urlLabel: "Les på engelsk hos Perseus Digital Library"
      }
    ],
    thoughtExperiments: [
      {
        title: "Hva er alt laget av?",
        icon: "💧",
        image: "/images/hooks/thales-alt-er-vann.webp",
        description: "Se deg rundt: et eple, en stein, lufta du puster inn, din egen kropp. Det ser ut som tusen forskjellige ting. Kan alt sammen egentlig være laget av ett og samme stoff? Thales gjettet på vann. Hvorfor, vet vi ikke. Aristoteles trodde det var fordi all næring og alle frø er fuktige. Noen forskere i dag peker også på at vann kan bli både is og damp, og at elva ved Milet la igjen ny jord der den rant ut i havet.",
        takeaway: "Svaret var feil, men spørsmålet var nytt. Thales lette etter én naturlig forklaring på mange forskjellige ting, uten å vise til gudene. De neste tenkerne i Milet ga andre svar: Anaximander mente alt kom fra noe grenseløst, og Anaximenes mente det var lufta. Spørsmålet om hva alt består av, arbeider fysikere med fortsatt."
      },
      {
        title: "Skyggen av pyramiden",
        icon: "📐",
        image: "/images/hooks/thales-pyramidens-skygge.webp",
        description: "Hvordan kan du måle høyden på et tre eller en flaggstang uten å klatre opp? Det fortelles at Thales gjorde det med en pyramide i Egypt. Han ventet til tidspunktet på dagen da hans egen skygge var like lang som han selv var høy. Da måtte også pyramidens skygge, målt fra midten av pyramiden, være like lang som pyramiden var høy.",
        takeaway: "Historien viser kraften i en regel som gjelder overalt: Det som stemmer for en mann og skyggen hans, stemmer også for en pyramide. Men den kommer fra Hieronymus fra Rhodos, gjengitt av Diogenes Laertios, og ble skrevet ned flere hundre år etter Thales. Om han virkelig gjorde det, vet vi ikke, og forskere er uenige om hvor mye geometri han faktisk kunne."
      }
    ],
    receptionAndCritique: "Aristoteles begynte oversikten over de tidlige filosofene med Thales, og derfor kalles han ofte den første filosofen og den første vitenskapsmannen i gresk tradisjon, selv om det ble en vanlig oppfatning blant historikere først på 1700-tallet. Mange forskere tviler på at han virkelig forutså solformørkelsen, fordi de mener at verken babylonerne eller egypterne hadde kunnskapen som trengtes på hans tid, og de tror heller ikke at han førte geometriske bevis slik senere greske matematikere gjorde. Det vi kjenner, er dessuten Aristoteles' bilde av ham, og Aristoteles beskrev de eldre tenkerne med sine egne begreper. Likevel bærer to setninger i geometrien navnet hans, selv om navnet Thales' setning først ble tatt i bruk i lærebøker på slutten av 1800-tallet, og et krater på månen er oppkalt etter ham."
  },

  demokrit: {
    philosopherId: "demokrit",
    historicalContext: "Demokrit ble født rundt 460 f.Kr. i Abdera, en gresk by på kysten av Thrakia, og var dermed litt yngre enn Sokrates. Han var elev eller medarbeider av Leukipp, som regnes som den som fant på atomlæren, men det meste av det vi vet om atomlæren knyttes til Demokrit. Ifølge Diogenes Laertios brukte han arven etter faren på lange reiser, blant annet til Egypt og Persia, men mange av historiene om livet hans er usikre. Han skrev om nesten alt, fra etikk og naturen til matematikk og musikk. Ingen av bøkene hans er bevart, så vi kjenner tankene hans bare gjennom sitater og referater hos senere forfattere, særlig Aristoteles. Allerede i antikken ble han kalt den leende filosofen, fordi han la så stor vekt på å være glad og rolig til sinns.",
    majorWorks: [
      {
        title: "Det store verdenssystemet (Megas diakosmos)",
        description: "Ifølge Diogenes Laertios det beste verket hans, som han skal ha lest høyt for folket i Abdera. Allerede i antikken mente Theofrast og skolen hans at verket var skrevet av Leukipp. Verket er tapt.",
        url: "https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.01.0258:book=9:chapter=7",
        urlLabel: "Les om Demokrit og verkene hans hos Diogenes Laertios (engelsk, Perseus)"
      },
      {
        title: "Det lille verdenssystemet (Mikros diakosmos)",
        description: "Et av naturverkene i lista over skriftene hans. Diogenes Laertios forteller at Demokrit selv skrev her at han var en ung mann da Anaxagoras var gammel. Verket er tapt."
      },
      {
        title: "Om sinnsro (Peri euthymiēs)",
        description: "Et etisk verk om hvordan vi kan få et rolig og godt sinn. Verket er tapt, men mange korte etiske utsagn er bevart i en samling fra 400-tallet e.Kr. Forskerne er uenige om hvor mange av dem som virkelig er Demokrits."
      }
    ],
    thoughtExperiments: [
      {
        title: "Hvor lenge kan du dele?",
        icon: "🍞",
        image: "/images/hooks/demokrit-hvor-lenge-kan-du-dele.webp",
        description: "Ta et brød og del det i to. Del så den ene halvdelen i to, og fortsett slik. Bitene blir mindre og mindre, og til slutt har du bare smuler og støv. Men kan du i tanken fortsette å dele for alltid? Og hva sitter du i så fall igjen med til slutt?",
        takeaway: "Atomistene mente at delingen må stoppe et sted. Sitter du igjen med støv, er du ikke ferdig med å dele. Sitter du igjen med ingenting, kan ikke brødet ha vært bygd av noe som helst. Derfor må det finnes bittesmå biter som ikke kan deles mer: atomer."
      },
      {
        title: "Honning som smaker bittert",
        icon: "🍯",
        image: "/images/hooks/demokrit-honning-som-smaker-bittert.webp",
        description: "Når du er syk, kan yndlingsmaten din plutselig smake rart. Demokrit brukte et lignende eksempel: Honning smaker søtt for de fleste, men for en som er syk, kan den samme honningen smake bittert. Er honningen da søt eller bitter?",
        takeaway: "Demokrit forklarte det med at honning består av atomer med ulike former, og at sykdom endrer hvilke atomer kroppen tar imot. Smaken finnes ikke i atomene selv, men oppstår i møtet mellom honningen og den som smaker. Søtt og bittert finnes for oss, men i virkeligheten finnes bare atomer og tomrom."
      }
    ],
    receptionAndCritique: "Epikur bygde videre på atomlæren og gjorde den til grunnlaget for en filosofi om et rolig og enkelt liv, og romeren Lukrets skrev et langt dikt om den. Aristoteles tok Demokrit på alvor, men kritiserte ham for ikke å forklare hvorfor atomene beveger seg i det hele tatt, og for å se bort fra at ting i naturen ser ut til å ha et formål. Platon nevner ham aldri, og det materialistiske synet hans sto i skarp kontrast til tradisjonen etter Platon og Aristoteles, som ble den rådende i antikken og middelalderen. Først på 1500- og 1600-tallet fikk han en renessanse i den nye naturvitenskapen, men dagens atomer ligner bare delvis på hans: de kan deles, og ideen hans bygde på tenkning, ikke på eksperimenter."
  },

  plotin: {
    philosopherId: "plotin",
    historicalContext: "Plotin levde i Romerriket på 200-tallet, en urolig tid som ofte kalles det tredje århundres krise. Han ble trolig født i Egypt, men han fortalte aldri om foreldrene sine eller hvor han kom fra, så vi vet lite om oppveksten. Som 28-åring begynte han å studere filosofi i Alexandria, og etter å ha blitt skuffet av flere lærere fant han Ammonios Sakkas, som han ble hos i elleve år. Han fulgte keiser Gordian 3. på et felttog mot Persia for å lære om persisk og indisk filosofi, men keiseren ble drept, og Plotin slo seg ned i Roma som 40-åring. Der samlet han en krets av elever og venner, og flere adelsfolk som lå for døden, gjorde ham til verge for barna sine. Det meste vi vet om ham, kommer fra eleven Porfyrios, som skrev om livet hans og ordnet tekstene hans i Enneadene.",
    majorWorks: [
      {
        title: "Enneadene",
        year: 270,
        description: "Alle de 54 avhandlingene Plotin skrev fra omkring 253 og fram til han døde. Porfyrios ordnet dem i seks grupper med ni i hver (ennea betyr ni på gresk), fra etikk, via naturen og sjelen, til fornuften og det Ene.",
        url: "https://www.nb.no/items/URN:NBN:no-nb_digibok_2012031908073",
        urlLabel: "Les et utvalg på norsk hos Nasjonalbiblioteket (nb.no)"
      },
      {
        title: "Om det skjønne (Enneade I.6)",
        year: 253,
        description: "Den første avhandlingen Plotin skrev. Han argumenterer for at skjønnhet er mer enn symmetri, og at sjelen selv kan bli vakker ved å rense seg, slik en billedhugger hogger fram et ansikt i steinen.",
        url: "https://www.nb.no/items/URN:NBN:no-nb_digibok_2021030248726",
        urlLabel: "Les på norsk i Aasmund Brynildsens utvalg hos Nasjonalbiblioteket (nb.no)"
      },
      {
        title: "Mot gnostikerne (Enneade II.9)",
        year: 265,
        description: "Et oppgjør med gnostikerne, en religiøs retning som mente at verden var laget av en dum eller ond skaper. Plotin forsvarte verden som vakker og så god som en kopi av det fullkomne kan bli.",
        url: "https://en.wikisource.org/wiki/Plotinus_(MacKenna)/Volume_2/Ennead_2.9",
        urlLabel: "Les på engelsk i Stephen MacKennas oversettelse (Wikisource)"
      }
    ],
    thoughtExperiments: [
      {
        title: "Hogg ut din egen statue",
        icon: "🗿",
        image: "/images/hooks/plotin-hogg-ut-din-egen-statue.webp",
        description: "Du står foran speilet og er misfornøyd med deg selv. Kanskje tenker du at du må legge til noe: nye klær, flere ferdigheter, mer av alt. Plotin foreslo det motsatte. En billedhugger lager ikke en vakker statue ved å klistre på mer stein, men ved å hogge bort det som ikke hører til, helt til ansiktet trer fram. Hva ville du hogget bort hos deg selv?",
        takeaway: "For Plotin var den viktigste skjønnheten indre: et godt og klart sinn. Den får du ved å fjerne det som skjuler den, som misunnelse, frykt og jag etter ting, ikke ved å legge til mer. Han mente at en sjel som blir vakker på denne måten, også kommer nærmere det Ene."
      },
      {
        title: "Sola som ikke blir mindre",
        icon: "☀️",
        image: "/images/hooks/plotin-sola-som-ikke-blir-mindre.webp",
        description: "Tenk deg at du står på en høyde en tidlig morgen og ser sola stå opp. Lyset når alt, åkrene, husene og menneskene, men sola selv ser ikke ut til å forandre seg av det. Nærmest sola er lyset sterkt, og nede i dalene, der skyggene fortsatt ligger, er det svakt. Plotin brukte nettopp lyset rundt sola, og varmen fra ilden, for å forklare hvordan alt kommer fra det Ene.",
        takeaway: "Det Ene skaper ikke ved å bestemme seg eller ved å arbeide, men ved å være så fullkomment at noe strømmer ut fra det, uten at det selv forandres. Først kommer fornuften, så sjelen, og ytterst materien, der lyset er svakest. Dette kalles utstrømning eller emanasjon."
      }
    ],
    receptionAndCritique: "Plotin regnes som grunnleggeren av nyplatonismen, et navn historikere ga retningen først på 1800-tallet. Hypatia i Alexandria tenkte videre i den samme tradisjonen, og Augustin leste trolig noen av avhandlingene hans, blant dem Om det skjønne, i 386, samme år som han ble kristen. Gjennom slike lesere preget nyplatonismen kristen, islamsk og jødisk tenkning i middelalderen, og den fikk ny kraft i renessansen. Kritikere har ment at Plotin ga lite rom for etikk i livet sammen med andre, fordi han la mest vekt på at den enkelte sjelen skal vende seg innover og oppover mot det Ene, og at det er vanskelig å forklare hvordan noe helt enkelt, som ikke trenger noe, kan være kilden til alt."
  },

  'al-kindi': {
    philosopherId: "al-kindi",
    historicalContext: "Al-Kindi (ca. 801–873) kom fra en fornem slekt i den arabiske stammen Kinda, og senere forfattere kalte ham derfor «arabernes filosof». Han ble trolig født i Kufa i dagens Irak og vokste opp i Basra, der faren var guvernør, men noen kilder sier at han ble født i Basra. Han studerte i Bagdad, hovedstaden til de abbasidiske kalifene, som betalte lærde for å oversette gresk filosofi og vitenskap til arabisk. Kalif al-Ma'mun knyttet ham til Visdomshuset, et bibliotek og oversettelsessenter, og al-Kindi ledet en av de to store kretsene av oversettere, mange av dem syriske kristne. Under kalif al-Mu'tasim var han lærer for kalifens sønn, men under senere kalifer mistet han stillingen ved hoffet, og etter en fortelling ble han slått og fikk biblioteket sitt beslaglagt en tid. Han døde i Bagdad tidlig på 870-tallet.",
    majorWorks: [
      {
        title: "Om den første filosofi (Fī al-falsafa al-ūlā)",
        description: "Hovedverket, tilegnet kalif al-Mu'tasim. Det begynner med et forsvar for å lære av grekerne, argumenterer for at verden har en begynnelse i tid, og viser at Gud er den sanne Ene som gir alle ting deres enhet. Bare den første delen av verket er bevart.",
        url: "https://ar.wikisource.org/wiki/%D8%A7%D9%84%D9%83%D9%86%D8%AF%D9%8A_-_%D8%A7%D9%84%D9%81%D9%84%D8%B3%D9%81%D8%A9_%D8%A7%D9%84%D8%A3%D9%88%D9%84%D9%89",
        urlLabel: "Les originalteksten på arabisk (Wikisource)"
      },
      {
        title: "Om å fordrive sorger",
        description: "Et trøsteskrift med råd og fortellinger om hvordan vi kan bli kvitt sorg, blant annet bildet av skipet som legger til ved en øy. Det er det eneste større verket hans om etikk som er bevart, og det ble mye brukt av senere tenkere som Miskawayh."
      },
      {
        title: "Om intellektet",
        description: "Kort avhandling som deler intellektet inn i typer, fra evnen til å tenke til tenkning i full virksomhet. Det første arabiske verket av dette slaget, og det ble også oversatt til latin."
      },
      {
        title: "Om å dechiffrere krypterte brev (Risāla fī istikhrāj al-kutub al-muʿammāh)",
        description: "Den eldste kjente beskrivelsen av frekvensanalyse: Tell hvor ofte hvert tegn står i den hemmelige meldingen, og sammenlign med hvor ofte bokstavene brukes i vanlig tekst på samme språk. Viser hvordan al-Kindi brukte matematikk på nye felt."
      }
    ],
    thoughtExperiments: [
      {
        title: "Skipet som la til ved øya",
        icon: "⛵",
        image: "/images/hooks/al-kindi-skipet-ved-oya.webp",
        description: "Du er på en lang sjøreise hjem. Skipet legger til ved en vakker øy, og kapteinen sier at alle kan gå i land en stund, men må komme tilbake når han roper. Noen tar en kort tur og er raskt tilbake i båten. Andre fyller armene med fine steiner, skjell og blomster, og må passe på tingene sine i trengselen resten av reisen. Noen går så langt inn på øya at de ikke hører ropet, og skipet seiler uten dem. Hvilken passasjer ville du vært?",
        takeaway: "Al-Kindi brukte bildet om livet: Øya er verden med alle tingene vi kan samle på, og reisen hjem er sjelens vei videre. Ting kan bli stjålet, gå i stykker eller visne, så den som binder seg til dem, blir lett et bytte for sorgen. Det vi forstår med fornuften, kan ingen ta fra oss. Bildet hadde han trolig fra den greske stoikeren Epiktet."
      },
      {
        title: "Kan fortiden være uendelig?",
        icon: "♾️",
        image: "/images/hooks/al-kindi-uendelig-fortid.webp",
        description: "Mange greske filosofer mente at verden alltid har eksistert, uten noen begynnelse. Men da må det ha gått uendelig mange dager før i dag. Hvordan kunne vi i så fall noen gang ha kommet fram til akkurat denne dagen? Det ligner på å gå ned en trapp med uendelig mange trinn og likevel stå på det nederste trinnet nå.",
        takeaway: "Al-Kindi mente at noe uendelig ikke kan gås gjennom trinn for trinn, og at tiden derfor må ha hatt en begynnelse. Han lånte argumentet fra den kristne filosofen Johannes Filoponos og brukte Aristoteles' egen regel om at noe virkelig uendelig ikke kan finnes, mot Aristoteles' lære om at verden er evig. Kritikere har svart at hvert punkt i fortiden bare ligger et endelig antall år unna oss."
      }
    ],
    receptionAndCritique: "Al-Kindi regnes som grunnleggeren av filosofien på arabisk: Kretsen hans skapte mye av det filosofiske ordforrådet, og oversettelsene derfra ble standardtekster i flere hundre år. Senere filosofer som al-Farabi og Ibn Rushd nevner ham nesten aldri, men de førte videre prosjektet hans med å bygge på greske tekster, og i Europa ble verkene hans om astrologi, optikk og intellektet oversatt til latin, der optikken påvirket blant andre Roger Bacon. Kritikere har pekt på at argumentet hans mot en evig verden ikke skiller godt nok mellom noe som er uendelig her og nå og noe som bare kan fortsette uten ende, og at han tonet ned uenigheten mellom de greske filosofene han bygde på. Mange av de flere hundre skriftene hans gikk dessuten tapt etter hans død."
  },

  'ibn-khaldun': {
    philosopherId: "ibn-khaldun",
    historicalContext: "Ibn Khaldun ble født i Tunis i 1332, i en lærd og mektig familie som på 1200-tallet hadde flyttet fra Sevilla i Spania til Nord-Afrika. I 1349 døde både faren og moren hans i svartedauden. I over tjue år tjente han skiftende herskere i Nord-Afrika og Granada som sekretær, diplomat og minister, og i Fez satt han nesten to år i fengsel fordi han ble mistenkt for å være med på et opprør. I 1375 søkte han tilflukt i borgen Qalʿat ibn Salama i dagens Algerie, og der skrev han Muqaddimah. I 1382 reiste han til Egypt, og i Kairo underviste han og ble flere ganger utnevnt til overdommer. Under beleiringen av Damaskus i 1400–1401 forhandlet han med erobreren Timur Lenk, og han døde i Kairo i 1406.",
    majorWorks: [
      {
        title: "Muqaddimah (Innledningen)",
        year: 1377,
        description: "Innledningen til verdenshistorien hans: om feilene historikere gjør, om samhold, om nomader og byfolk, om arbeid, skatter og vitenskaper, og om hvorfor riker vokser og faller. Kom på norsk i to bind i 2012, oversatt fra arabisk av Magid Al-Araki.",
        url: "https://www.nb.no/items/URN:NBN:no-nb_digibok_2013082008145",
        urlLabel: "Se boka hos Nasjonalbiblioteket (leses bare på biblioteket)"
      },
      {
        title: "Kitab al-ʿIbar (Boken om lærdommene)",
        description: "Det store historieverket som Muqaddimah er første bok i. Det begynte som en historie om berberne og vokste til en verdenshistorie i sju bøker. Det er fortsatt en viktig kilde til Nord-Afrikas historie."
      },
      {
        title: "al-Taʿrif (selvbiografien)",
        description: "Ibn Khalduns egen fortelling om livet sitt, med bøkene han leste, lærerne han hadde, oppdragene han fikk og møtet med Timur Lenk utenfor Damaskus. Den regnes som en av de mest detaljerte selvbiografiene fra middelalderens islamske verden."
      }
    ],
    thoughtExperiments: [
      {
        title: "De 600 000 soldatene",
        icon: "🔍",
        image: "/images/hooks/ibn-khaldun-de-600000-soldatene.webp",
        description: "Den kjente historikeren al-Masudi og flere andre skrev at Moses talte en hær på over 600 000 soldater blant israelittene. Mange skrev bare tallet av. Ibn Khaldun spurte: Hvor skulle så mange få plass og mat? Og hvordan kan en hær som strekker seg langt forbi det øyet kan se, kjempe sammen, når den ene fløyen ikke vet hva den andre gjør? Har du hørt at alle på skolen var på en fest, og lurt på om det kunne stemme?",
        takeaway: "Ibn Khaldun mente at en historiker ikke bare skal spørre hvem som forteller noe, men om det i det hele tatt kan ha skjedd. Han sammenlignet med det man visste om andre hærer: Perserriket var mye større enn israelittenes land, men hæren det stilte i et kjent slag, talte rundt 120 000 mann. Tall blir ofte overdrevet, mente han, fordi det er lett å si et stort tall og få gidder å sjekke det."
      },
      {
        title: "Tre generasjoner",
        icon: "🏰",
        image: "/images/hooks/ibn-khaldun-tre-generasjoner.webp",
        description: "Tenk deg en familie som bygger opp noe stort fra ingenting. Besteforeldrene jobber hardt, står sammen og tåler mye. Barna har sett slitet og husker hvorfor de må holde sammen. Barnebarna vokser opp med alt de trenger og har aldri sett det harde livet. Hva skjer når barnebarna tar over?",
        takeaway: "Ibn Khaldun mente at herskerfamilier går gjennom de samme trinnene. Den første generasjonen kommer fra et hardt liv i ørkenen og har sterkt samhold. Den andre er vant til makt, men husker hvordan det var. Den tredje har glemt det, lever i luksus og må leie andre til å forsvare seg. Derfor varer et rike sjelden mer enn tre generasjoner, omtrent 120 år, mente han."
      }
    ],
    receptionAndCritique: "Ibn Khaldun fikk få etterfølgere i sin egen tid, men osmanske historikere brukte tankene hans på 1600-tallet, og i Europa ble han kjent på 1800-tallet. I dag regnes han som en forløper for sosiologi, historiefilosofi og økonomi, og historikeren Arnold J. Toynbee kalte Muqaddimah det største verket i sitt slag. Allerede i Kairo mente den lærde Ibn Hajar al-Asqalani at verket var uryddig og at forfatteren kunne for lite historie, og senere forskere har vist at han selv gjentok feil fra kildene sine. Han er også kritisert for å beskrive folk sør for Sahara nedsettende, ut fra en teori om at klimaet former både kropp og levemåte."
  },

  machiavelli: {
    philosopherId: "machiavelli",
    historicalContext: "Niccolò Machiavelli ble født i Firenze i 1469, i en gammel florentinsk familie som ikke hørte til de mektigste, og fikk en god utdannelse i latin og antikkens forfattere. Firenze ble republikk i 1494, da den mektige Medici-familien ble drevet ut, og i 1498 ble Machiavelli sekretær i bystatens regjering. I fjorten år reiste han som diplomat til blant andre kongen av Frankrike, keiseren, paven og krigsherren Cesare Borgia, og han bygde opp en hær av Firenzes egne borgere. Italia var på denne tiden splittet i småstater som kjempet mot hverandre, og utenlandske hærer rykket inn i landet. I 1512 kom Medici-familien tilbake med hjelp fra spanske og pavelige soldater, og Machiavelli mistet stillingen, ble feilaktig mistenkt for en sammensvergelse og ble fengslet og torturert. Etterpå trakk han seg tilbake til gården sin utenfor Firenze, der han skrev de bøkene han er kjent for, før han døde i 1527.",
    majorWorks: [
      {
        title: "Fyrsten (Il Principe)",
        year: 1532,
        description: "En kort håndbok for en hersker om hvordan man vinner og beholder makt. Machiavelli skrev den i 1513, like etter fengslingen, og tilegnet den Medici-familien, men den ble trykt først i 1532, fem år etter at han døde. Boka sjokkerte fordi den sier at en fyrste noen ganger må bryte løfter og bruke vold for å holde staten sammen.",
        url: "https://www.nb.no/items/URN:NBN:no-nb_digibok_2015030606080",
        urlLabel: "Les på norsk hos Nasjonalbiblioteket (nb.no)"
      },
      {
        title: "Discorsi (Drøftelser om de ti første bøkene til Titus Livius)",
        year: 1531,
        description: "En lang drøfting av den romerske historikeren Livius, der Machiavelli skriver om republikker, frihet og borgernes deltakelse. Mange forskere mener at denne boka viser hans egne politiske meninger bedre enn Fyrsten. Den ble skrevet over flere år etter 1513 og trykt i 1531.",
        url: "https://www.nb.no/items/URN:NBN:no-nb_digibok_2011030308026",
        urlLabel: "Les bok 1 på norsk hos Nasjonalbiblioteket (nb.no)"
      },
      {
        title: "Krigskunst (Dell'arte della guerra)",
        year: 1521,
        description: "En samtale om hvordan en stat bør forsvare seg. Machiavelli mente at en stat bør ha en hær av egne borgere i stedet for leiesoldater. Det var det eneste av de politiske verkene hans som ble trykt mens han levde."
      },
      {
        title: "Mandragola",
        year: 1524,
        description: "En satirisk komedie om list og bedrag i Firenze. Den viser at Machiavelli også var en dyktig forfatter av skuespill, og noen forskere leser den som et speil av de politiske bøkene hans."
      }
    ],
    thoughtExperiments: [
      {
        title: "Elsket eller fryktet?",
        icon: "👑",
        image: "/images/hooks/machiavelli-elsket-eller-fryktet.webp",
        description: "Du blir valgt til kaptein på et lag. Du kan prøve å bli likt av alle ved å si ja til alt, eller du kan sette klare regler og si at den som ikke møter på trening, ikke får spille. Machiavelli stilte det samme spørsmålet om fyrster: er det bedre å være elsket eller fryktet?",
        takeaway: "Machiavelli svarte at det beste er å være begge deler. Men må man velge, er frykt tryggere, mente han, fordi folk lett svikter en de liker når det lønner seg for dem, mens frykten for straff holder. Samtidig advarte han: en fyrste må aldri bli hatet, og det unngår han ved å la folks eiendom og familier være i fred."
      },
      {
        title: "Striden som skapte frihet",
        icon: "🏛️",
        image: "/images/hooks/machiavelli-striden-som-skapte-frihet.webp",
        description: "Tenk deg to klasser. I den ene bestemmer læreren alt, og det er alltid stille. I den andre krangler elevene ofte med ledelsen om reglene, men ender med nye ordninger som alle kan leve med. Hvilken klasse er friest? Machiavelli stilte et lignende spørsmål om det gamle Roma, der vanlige folk og adelen stadig kom i konflikt.",
        takeaway: "I Discorsi skrev Machiavelli at de som klandret striden mellom folket og adelen i Roma, tok feil. Det var nettopp denne striden som ga Roma lovene som vernet friheten. Han mente også at folket ofte dømmer klokere og er mer stabilt enn en enkelt fyrste. Derfor regnes han i dag også som en viktig tenker for republikker."
      }
    ],
    receptionAndCritique: "Fyrsten gjorde navnet hans til et skjellsord: i 1559 kom bøkene hans på den katolske kirkens liste over forbudte bøker, og ordet machiavellisk brukes i dag om skruppelløs maktbruk. Men det er en forenkling, for ordtaket om at målet helliggjør midlet står ikke i bøkene hans, og Discorsi viser en tenker som foretrakk republikker og stolte på folket. Han påvirket blant andre Bacon, Spinoza, Rousseau og Hume, og Rousseau leste Fyrsten som en avsløring av hvordan eneherskere egentlig oppfører seg, mens idéhistorikeren Quentin Skinner mener han var en av de første som beskrev den moderne staten. Kritikere som Leo Strauss har likevel kalt ham en lærer i ondskap, fordi han gir råd om løgn og vold uten å ta avstand fra dem."
  },

  heidegger: {
    philosopherId: "heidegger",
    historicalContext: "Født i 1889 i den lille byen Meßkirch i Sør-Tyskland, der faren var tønnemaker og kirketjener i den katolske kirken. Han begynte å studere teologi i Freiburg, men gikk over til filosofi og ble assistent for Edmund Husserl, som hadde grunnlagt fenomenologien. Væren og tid kom ut i 1927 mens han var professor i Marburg, og året etter overtok han Husserls professorat i Freiburg. Kort tid etter at Hitler kom til makten, ble Heidegger i april 1933 valgt til rektor ved universitetet i Freiburg, og i mai samme år meldte han seg inn i nazistpartiet NSDAP. Han gikk av som rektor etter et år, men var medlem av partiet til krigens slutt i 1945. Etter krigen fikk han undervisningsforbud fram til 1949, og han døde i Freiburg i 1976.",
    majorWorks: [
      {
        title: "Væren og tid",
        year: 1927,
        description: "Hovedverket, som spør hva det betyr at noe er. Heidegger begynner med mennesket i hverdagen: hvordan vi bruker ting, lever sammen med andre og vet at vi skal dø. Boka ble aldri fullført slik han hadde planlagt. Den kom på norsk i 2007, oversatt av Lars Holm-Hansen.",
        url: "https://www.nb.no/items/URN:NBN:no-nb_digibok_2013101606027",
        urlLabel: "Se boka hos Nasjonalbiblioteket (leses bare på biblioteket)"
      },
      {
        title: "Brev om humanismen",
        year: 1947,
        description: "Et langt brev skrevet i 1946 som svar på spørsmål fra den franske filosofen Jean Beaufret om eksistensialismen, og utgitt året etter. Her tar Heidegger avstand fra måten Jean-Paul Sartre brukte filosofien hans på.",
        url: "https://www.nb.no/items/URN:NBN:no-nb_digibok_2011030908058",
        urlLabel: "Les på norsk hos Nasjonalbiblioteket (nb.no)"
      },
      {
        title: "Kunstverkets opprinnelse",
        year: 1950,
        description: "Skrevet på 1930-tallet og utgitt i 1950. Heidegger mener at et kunstverk ikke bare er pent å se på: det kan åpne en hel verden for oss, og i kunsten kan sannhet skje.",
        url: "https://www.nb.no/items/URN:NBN:no-nb_digibok_2009031604057",
        urlLabel: "Les på norsk hos Nasjonalbiblioteket (nb.no)"
      },
      {
        title: "Spørsmålet om teknikken",
        year: 1954,
        description: "Holdt som foredrag i München i 1953 og utgitt året etter. Heidegger mente at moderne teknikk endrer måten vi ser verden på: alt, også naturen og menneskene, blir sett på som et lager av ressurser som skal være klare til bruk.",
        url: "https://www.nb.no/items/URN:NBN:no-nb_digibok_2017052207379",
        urlLabel: "Les på norsk hos Nasjonalbiblioteket (nb.no)"
      }
    ],
    thoughtExperiments: [
      {
        title: "Hammeren som går i stykker",
        icon: "🔨",
        image: "/images/hooks/heidegger-hammeren-som-gar-i-stykker.webp",
        description: "Du sykler til skolen og tenker på alt annet enn sykkelen. Pedalene, styret og bremsene merker du nesten ikke, de er bare en del av turen. Så hopper kjedet av, og plutselig står du og ser på sykkelen som en rar ting av metall. Heidegger brukte selv en hammer som eksempel: så lenge den virker, tenker snekkeren på spikeren og huset, ikke på hammeren.",
        takeaway: "Heidegger mente at vi først og fremst møter ting ved å bruke dem, som en del av noe vi holder på med. Å se på noe som et objekt med egenskaper kommer etterpå, ofte når noe svikter. Derfor mente han at filosofene tok feil når de begynte med en tilskuer som studerer ting utenfra."
      },
      {
        title: "Rhinen og kraftverket",
        icon: "🌊",
        image: "/images/hooks/heidegger-rhinen-og-kraftverket.webp",
        description: "Heidegger skrev om elva Rhinen. En gammel trebro har i hundrevis av år gått over elva og bundet de to breddene sammen. Et vannkraftverk er noe annet: der blir elva bygd inn i kraftverket og blir en leverandør av vanntrykk og strøm. Kjenner du igjen tanken når en skog bare blir sett på som tømmer, eller en fin utsikt bare som noe å ta bilde av?",
        takeaway: "Heidegger mente at moderne teknikk ikke bare er verktøy, men en måte å se verden på: alt, også naturen og vi selv, blir et lager av ressurser som skal stå klare til bruk. Faren er at vi glemmer andre måter å møte verden på, slik en dikter eller en bonde kunne gjøre det."
      }
    ],
    receptionAndCritique: "Regnes som en av de mest betydningsfulle filosofene på 1900-tallet, med stor innflytelse på fenomenologi, hermeneutikk, eksistensialisme, teologi, psykologi og kunstfilosofi; blant elevene hans var Hannah Arendt og Hans-Georg Gadamer. Mange kritiserer språket hans for å være svært tungt og uklart, og noen mener den sene filosofien om væren nærmer seg mystikk. Han var medlem av nazistpartiet fra 1933 til 1945, støttet Hitler offentlig mens han var rektor, og tok aldri offentlig avstand fra dette etter krigen. Da notatbøkene hans, de såkalte «svarte heftene», ble utgitt fra 2014, viste de antisemittiske uttalelser, og forskere er fortsatt uenige om hvor mye dette preger selve filosofien hans."
  },

  camus: {
    philosopherId: "camus",
    historicalContext: "Albert Camus ble født i 1913 i Mondovi i det franske Algerie. Faren falt i første verdenskrig året etter, og Camus vokste opp i stor fattigdom hos moren i arbeiderbydelen Belcourt i Alger. Som 17-åring fikk han tuberkulose, og senere studerte han filosofi ved universitetet i Alger, der han skrev avhandling om Plotin og Augustin. Under andre verdenskrig var han med i den franske motstandsbevegelsen og ble redaktør for den illegale avisen Combat. Under Algeriekrigen på 1950-tallet tok han til orde for en våpenhvile som skulle skåne sivile, men ingen av sidene ville lytte. Han fikk Nobelprisen i litteratur i 1957, bare 44 år gammel, og omkom i en bilulykke i 1960.",
    majorWorks: [
      {
        title: "Den fremmede (L'Étranger)",
        year: 1942,
        description: "Debutromanen om Meursault, en ung mann i Alger som lever fra øyeblikk til øyeblikk uten å tenke mye over livet sitt. Etter et meningsløst drap på en strand blir han dømt, og først i fengselet blir han fullt bevisst sitt eget liv. Boka gjorde Camus kjent med en gang.",
        url: "https://www.nb.no/items/URN:NBN:no-nb_digibok_2010062406153",
        urlLabel: "Les på norsk hos Nasjonalbiblioteket (nb.no)"
      },
      {
        title: "Myten om Sisyfos (Le Mythe de Sisyphe)",
        year: 1942,
        description: "Essayet om det absurde. Det åpner med det Camus kalte filosofiens grunnleggende spørsmål: om livet er verdt å leve. Camus avviser både å gi opp og å flykte inn i håp om et annet liv, og ender med den greske myten om Sisyfos.",
        url: "https://www.nb.no/items/URN:NBN:no-nb_digibok_2011112508083",
        urlLabel: "Se boka hos Nasjonalbiblioteket (leses bare på biblioteket)"
      },
      {
        title: "Pesten (La Peste)",
        year: 1947,
        description: "Roman om en pestepidemi i den algeriske byen Oran. Byen stenges, og en gruppe frivillige rundt legen Rieux kjemper sammen mot sykdommen. Camus sa selv at boka handler om motstandskampen mot nazismen, men den kan også leses om enhver katastrofe som setter mennesker på prøve.",
        url: "https://www.nb.no/items/URN:NBN:no-nb_digibok_2008112500117",
        urlLabel: "Les på norsk hos Nasjonalbiblioteket (nb.no)"
      },
      {
        title: "Opprøreren (L'Homme révolté)",
        year: 1951,
        description: "Det filosofiske hovedverket om opprør og politisk vold. Camus skiller mellom opprøret, som sier nei til urett, og revolusjonen, som er villig til å drepe for en tenkt perfekt framtid. Kritikken av kommunismen i boka førte til bruddet med Sartre.",
        url: "https://www.nb.no/items/URN:NBN:no-nb_digibok_2010030903038",
        urlLabel: "Les på norsk hos Nasjonalbiblioteket (nb.no)"
      }
    ],
    thoughtExperiments: [
      {
        title: "Sisyfos og steinen",
        icon: "🪨",
        image: "/images/hooks/camus-sisyfos-og-steinen.webp",
        description: "I gresk mytologi ble Sisyfos straffet av gudene. Han måtte rulle en tung stein opp en bakke, men like før han nådde toppen, rullet steinen ned igjen. Slik skulle det fortsette i all evighet. Camus ber oss se på Sisyfos i det øyeblikket han går ned bakken for å begynne på nytt. Hva tenker han da?",
        takeaway: "Camus mente at Sisyfos er sterkere enn steinen sin i det øyeblikket han ser situasjonen klart og likevel går videre. Oppgaven blir hans egen. Selve kampen opp mot toppen er nok til å fylle et menneskehjerte, og derfor mente Camus at vi må tenke oss Sisyfos som lykkelig."
      },
      {
        title: "Journalisten som ville rømme",
        icon: "🚪",
        image: "/images/hooks/camus-journalisten-som-ville-romme.webp",
        description: "I romanen Pesten blir byen Oran stengt på grunn av en epidemi. Journalisten Rambert er bare på besøk og vil hjem til kjæresten sin i Paris, så han legger planer om å smugle seg ut. Samtidig jobber legen Rieux og en gruppe frivillige dag og natt med de syke. Til slutt får Rambert sjansen til å rømme. Hva ville du gjort?",
        takeaway: "Rambert velger å bli og hjelpe til, fordi han ville skamme seg hvis han dro. Camus viste opprøret mot det meningsløse som noe vi gjør sammen: ingen store heltedåder, bare å gjøre jobben side om side med andre og vite at det ikke finnes noen garanti for å vinne."
      }
    ],
    receptionAndCritique: "Camus er en av Frankrikes mest leste forfattere, og han regnes ofte med blant eksistensialistene, selv om han avviste den merkelappen og heller kalte seg forfatter enn filosof. Etter en skarp kritikk av Opprøreren i Sartres tidsskrift Les Temps modernes brøt de to vennene i 1952, og kritikere har ment at Camus i boka bare så volden hos kommunistene og overså kolonialismen. Filosofer har også innvendt at han ofte påstår mer enn han argumenterer for. Postkoloniale kritikere som Edward Said har pekt på at de arabiske personene i romanene hans nesten aldri får navn eller stemme, og den algeriske forfatteren Kamel Daoud har skrevet historien i Den fremmede på nytt fra offerets side."
  },

  'du-bois': {
    philosopherId: "du-bois",
    historicalContext: "William Edward Burghardt Du Bois ble født i 1868 i Great Barrington i Massachusetts, en liten by i nord der de fleste innbyggerne var hvite. Da han studerte ved Fisk University i Tennessee, møtte han for første gang raseskillelovene i sørstatene, Jim Crow-lovene, og en tid da svarte ble nektet å stemme og lynsjingene ble stadig flere. Han studerte filosofi med William James ved Harvard og samfunnsfag i Berlin, og i 1895 ble han den første svarte som tok doktorgrad ved Harvard. Som professor i Atlanta undersøkte han hvordan svarte amerikanere levde, og i 1909 var han med på å grunnlegge borgerrettsorganisasjonen NAACP, der han redigerte tidsskriftet The Crisis i over 20 år. Han var en av lederne for den panafrikanske bevegelsen, som ville styrke båndene mellom mennesker med afrikansk bakgrunn og krevde slutt på kolonistyret i Afrika, og ble etter hvert marxist og sympatiserte med Sovjetunionen. I 1961 flyttet han til Ghana etter invitasjon fra president Kwame Nkrumah, og han døde i hovedstaden Accra i 1963, 95 år gammel.",
    majorWorks: [
      {
        title: "The Philadelphia Negro (Svarte i Philadelphia)",
        year: 1899,
        description: "Den første sosiologiske undersøkelsen av et svart lokalsamfunn i USA. Du Bois kartla alle hjemmene, kirkene og bedriftene til de svarte i en bydel i Philadelphia, og brukte statistikk til å vise at problemene der hadde sosiale og historiske årsaker, ikke biologiske."
      },
      {
        title: "The Souls of Black Folk (Svarte menneskers sjeler)",
        year: 1903,
        description: "Fjorten essays om hva det betydde å være svart i USA rundt år 1900. Her beskriver Du Bois sløret og den doble bevisstheten, kritiserer Booker T. Washington for å godta raseskillet, og skriver om de gamle slavesangene. Hvert kapittel begynner med et dikt og noen takter fra en slavesang."
      },
      {
        title: "Black Reconstruction in America (Svart gjenoppbygging i Amerika)",
        year: 1935,
        description: "Om årene etter borgerkrigen, da slaveriet var avskaffet. Hvite historikere hadde gitt de frigitte slavene skylden for at perioden gikk galt. Du Bois viste at svarte amerikanere spilte en hovedrolle, blant annet i å bygge opp offentlige skoler i sørstatene. Boka ble lenge oversett, men ble fra 1960-tallet et grunnleggende verk."
      },
      {
        title: "Dusk of Dawn (Daggryets skumring)",
        year: 1940,
        description: "Den andre av tre selvbiografier, med undertittelen Et essay mot en selvbiografi om et rasebegrep. Boka er dels livshistorie, dels historie og dels sosiologi. Tittelen uttrykker håpet om at svarte amerikanere var på vei ut av rasismens mørke."
      }
    ],
    thoughtExperiments: [
      {
        title: "Visittkortet",
        icon: "🃏",
        image: "/images/hooks/du-bois-visittkortet.webp",
        description: "Du Bois forteller i The Souls of Black Folk om da han var en liten gutt på en skole av tre i åsene i New England. Barna fant på å kjøpe fine visittkort og bytte med hverandre, og alle hadde det gøy. Så nektet en høy jente som var ny i klassen, å ta imot kortet hans, bare med et blikk. Plutselig forsto han at han var annerledes i de andres øyne, og at han var stengt ute fra verdenen deres, som bak et stort slør. Har du opplevd at et blikk eller en liten handling fikk deg til å føle deg utenfor?",
        takeaway: "Du Bois brukte minnet til å forklare det han kalte dobbel bevissthet: å se seg selv gjennom andres forakt. Som gutt svarte han med å slå de andre på prøver og i løp. Men han så at mange andre svarte gutter ble bitre eller underdanige. Rasisme handler ikke bare om lover og vold, mente han, men også om hva den gjør med selvbildet til dem som rammes."
      },
      {
        title: "Fra dør til dør",
        icon: "🚪",
        image: "/images/hooks/du-bois-fra-dor-til-dor.webp",
        description: "Tenk deg at alle i byen sier at nabolaget ditt er fattig og farlig, og at det er folkene der sin egen skyld. Hvordan kan du finne ut om det stemmer? I 1896 flyttet Du Bois og kona inn i Sjuende bydel i Philadelphia, der mange svarte bodde. Han gikk fra dør til dør og spurte om arbeid, helse, skolegang og familie, og han tegnet kart over alle hjemmene, kirkene og bedriftene til de svarte i bydelen.",
        takeaway: "Undersøkelsen viste en bydel med både fattige og velstående, med egne kirker og bedrifter. Der det var fattigdom og kriminalitet, fant Du Bois forklaringer: Svarte ble holdt utenfor de gode jobbene, betalte for mye for dårlige boliger og bar med seg ettervirkningene av slaveriet. Senere mente han at fakta ikke var nok alene, for folk måtte også få lyst til å handle etter sannheten."
      }
    ],
    receptionAndCritique: "Du Bois regnes som en pioner i amerikansk sosiologi, og ifølge Stanford Encyclopedia of Philosophy var det i stor grad gjennom ham at filosofer begynte å se rase som et viktig filosofisk tema. Begrepet dobbel bevissthet er fortsatt det mest diskuterte i forskningen om ham, og Black Reconstruction ble fra 1960-tallet grunnlaget for en ny måte å skrive svart amerikansk historie på. Flere forskere har kritisert ham for å mene at en liten, utdannet elite skulle lede de svarte, og feministiske forskere har påpekt at han sjelden så svarte kvinner som tenkere og ledere, selv om han også kjempet for kvinners likestilling. Han er også kritisert for at han senere i livet roste Sovjetunionen og skrev et hyllende minneord om Stalin, selv om han tidligere hadde kalt Stalin en tyrann."
  },

  nkrumah: {
    philosopherId: "nkrumah",
    historicalContext: "Kwame Nkrumah ble født i 1909 i landsbyen Nkroful i den britiske kolonien Gullkysten, dagens Ghana, og utdannet seg først til lærer. I 1935 reiste han til USA, der han i ti år studerte økonomi, teologi og filosofi ved Lincoln University og University of Pennsylvania. I 1945 var han med på å organisere den femte panafrikanske kongressen i Manchester, der også W.E.B. Du Bois deltok. Hjemme i Gullkysten grunnla han partiet Convention People's Party i 1949. Etter en generalstreik i 1950 ble han fengslet av britene, men partiet vant valget i 1951 mens han satt inne, og han ble løslatt for å lede regjeringen. I 1957 ble Ghana den første britiske kolonien i Afrika sør for Sahara som ble selvstendig, med Nkrumah som statsminister og fra 1960 som president.",
    majorWorks: [
      {
        title: "Ghanas første statsminister (Ghana: The Autobiography of Kwame Nkrumah)",
        year: 1957,
        description: "Selvbiografien om oppveksten i Gullkysten, studieårene i USA og England og kampen for selvstendighet. Den kom ut samme år som Ghana ble selvstendig, og ble oversatt til norsk året etter. Det kom senere fram at sekretæren hans, Erica Powell, skrev store deler av den.",
        url: "https://www.nb.no/items/URN:NBN:no-nb_digibok_2007042001061",
        urlLabel: "Les på norsk hos Nasjonalbiblioteket (nb.no)"
      },
      {
        title: "Africa Must Unite",
        year: 1963,
        description: "Argumentet for et forent Afrika: De nye statene måtte samle seg under en felles afrikansk regjering for ikke å bli svake og avhengige av de gamle kolonimaktene. Boka kom ut samme år som Organisasjonen for afrikansk enhet (OAU) ble grunnlagt."
      },
      {
        title: "Consciencism",
        year: 1964,
        description: "Det filosofiske hovedverket, med undertittelen Philosophy and Ideology for De-Colonisation. Nkrumah ville forene afrikanske tradisjoner med sosialismen og vise at et fritt Afrika verken trengte å kopiere Europa eller vende tilbake til fortiden. Boka kom i en endret utgave i 1970, og noen forskere mener at filosofen William Abraham skrev mye av den."
      },
      {
        title: "Neo-Colonialism: The Last Stage of Imperialism",
        year: 1965,
        description: "Boka om hvordan land som er selvstendige på papiret, kan styres utenfra gjennom lån, banker, handel og utenlandske selskaper som eier gruvene. Den gjorde ordet nykolonialisme kjent."
      }
    ],
    thoughtExperiments: [
      {
        title: "Fri på papiret",
        icon: "🏳️",
        image: "/images/hooks/nkrumah-fri-pa-papiret.webp",
        description: "Et nytt land feirer selvstendigheten med eget flagg, egen nasjonalsang og egen president. Men gruvene eies fortsatt av utenlandske selskaper, prisen på kakaoen landet selger, bestemmes langt unna, og lånene fra utlandet kommer med krav om hvordan landet skal styres. Er landet fritt?",
        takeaway: "Nkrumah kalte dette nykolonialisme: Et land kan være selvstendig i teorien, men styrt utenfra gjennom økonomien. For ham var politisk selvstendighet bare første skritt. Uten økonomisk selvstendighet var friheten ikke ekte."
      },
      {
        title: "Alene eller sammen",
        icon: "🤝",
        image: "/images/hooks/nkrumah-alene-eller-sammen.webp",
        description: "Elevene i en klasse er misfornøyde fordi skolen har tatt bort friminuttet etter lunsj. Én etter én går de til rektor og klager, og én etter én får de nei. Uka etter møter hele klassen opp sammen med et felles forslag. Hvem tror du rektor lytter mest til?",
        takeaway: "Nkrumah mente at de nye afrikanske statene var som elevene som gikk alene: Hver for seg var de små og lette å presse for stormaktene. Derfor ville han ha et forent Afrika med felles regjering. De fleste andre afrikanske lederne ville heller samarbeide løsere og beholde sine egne stater, og Organisasjonen for afrikansk enhet ble mindre samlet enn han hadde håpet."
      }
    ],
    receptionAndCritique: "Nkrumah regnes som en av de fremste lederne i Afrikas kamp mot kolonistyret, og både begrepet nykolonialisme og tanken om et forent Afrika lever videre i politikk og filosofi; i Ghana er fødselsdagen hans i dag en minnedag. Som leder ble han samtidig stadig mer autoritær: Fra 1958 kunne regjeringen holde motstandere fengslet i opptil fem år uten rettssak, og hans gamle rival J.B. Danquah døde i slik forvaring i 1965. I 1964 ble Ghana en ettpartistat med Nkrumah som president på livstid, etter en folkeavstemning som observatører mente var forfalsket, og i 1966 ble han styrtet ved et militærkupp mens han var i Kina; påstander om at CIA hjalp kuppmakerne, er aldri blitt bekreftet. Kritikere som Henry Bretton har dessuten ment at nkrumaismen var et løst sammensurium av lånte idéer som mest tjente personkulten rundt ham."
  },

  murdoch: {
    philosopherId: "murdoch",
    historicalContext: "Iris Murdoch ble født i Dublin i 1919, men familien flyttet til London da hun var helt liten. Fra 1938 studerte hun klassiske fag og filosofi ved Oxford, samtidig med Elizabeth Anscombe, Philippa Foot og Mary Midgley, i en tid da mange mannlige studenter var borte i krigen. Etter krigen arbeidet hun for FNs hjelpeorganisasjon UNRRA blant flyktninger i Belgia og Østerrike, og i Brussel hørte hun Jean-Paul Sartre forelese og møtte ham. Fra 1948 til 1963 underviste hun i filosofi ved St Anne's College i Oxford, og fra 1954 ga hun ut 26 romaner ved siden av filosofien. I 1978 fikk hun Bookerprisen for romanen The Sea, the Sea. De siste årene av livet hadde hun Alzheimers sykdom, og hun døde i Oxford i 1999.",
    majorWorks: [
      {
        title: "Sartre: Romantic Rationalist",
        year: 1953,
        description: "Murdochs første bok, og den første boka om Sartre som kom ut på engelsk. Hun var fascinert av eksistensialismen, men kom senere til å avvise tanken om at moralen bygger på den frie viljens valg."
      },
      {
        title: "The Sovereignty of Good (Det godes suverenitet)",
        year: 1970,
        description: "Tre essays som først var holdt som forelesninger, og Murdochs mest kjente filosofiske bok. Her finner vi eksempelet med svigermoren M og svigerdatteren D, tanken om oppmerksomhet og Platons bilde av det Gode som en sol. Boka kom på norsk i 2021, oversatt av Kjetil Røed.",
        url: "https://www.nb.no/items/URN:NBN:no-nb_pliktmonografi_000001106",
        urlLabel: "Se boka hos Nasjonalbiblioteket (leses bare på biblioteket)"
      },
      {
        title: "The Sea, the Sea",
        year: 1978,
        description: "Romanen som fikk Bookerprisen. En pensjonert teaterregissør blir overveldet av sjalusi når han etter mange år møter igjen en kvinne han en gang elsket. Som i flere av Murdochs romaner handler den om hvordan egoet og fantasien hindrer oss i å se andre slik de er."
      },
      {
        title: "Metaphysics as a Guide to Morals",
        year: 1992,
        description: "Den eneste boka der Murdoch arbeider ut sitt eget filosofiske syn i sammenheng. Inspirert av Platon argumenterer hun for at moralen formes når vi vender oss mot det Gode og tjener det uten å vente noen belønning."
      }
    ],
    thoughtExperiments: [
      {
        title: "Svigermoren og svigerdatteren",
        icon: "👁️",
        image: "/images/hooks/murdoch-svigermoren-og-svigerdatteren.webp",
        description: "En mor, M, synes at svigerdatteren D er frekk, uhøflig og barnslig, og hun mener at sønnen har giftet seg under sin stand. Men M lar seg aldri merke med noe og er alltid høflig mot D. Murdoch tenker seg at D flytter langt bort, så de aldri møtes igjen. Likevel begynner M å lure: Er hun kanskje sjalu og snobbete? Hun prøver å se D på nytt, og etter hvert ser hun en ung kvinne som er frisk, spontan og full av liv. Har M gjort noe moralsk, selv om ingen kunne se det?",
        takeaway: "Murdoch mente ja. M har gjort et indre arbeid: hun har prøvd å se D slik D virkelig er, og ikke gjennom sin egen sjalusi. Moralen skjer altså ikke bare i det vi gjør og velger, men hele tiden, i hvordan vi ser andre. Dette rettferdige og kjærlige blikket kalte Murdoch oppmerksomhet."
      },
      {
        title: "Tårnfalken i vinduet",
        icon: "🦅",
        image: "/images/hooks/murdoch-tarnfalken-i-vinduet.webp",
        description: "Du sitter ved vinduet, urolig og bitter fordi noe har gått ut over stoltheten din. Du kverner på det om og om igjen og legger ikke merke til noe rundt deg. Plutselig får du øye på en tårnfalk som står stille i lufta og speider. Murdoch beskrev selv et slikt øyeblikk i The Sovereignty of Good. Hva skjer med de sure tankene dine?",
        takeaway: "Murdoch skrev at det grublende jeget forsvinner, og at det bare er fuglen igjen. Når hun tenker på problemet igjen, virker det mindre viktig. Hun brukte det engelske ordet unselfing om dette: å bli løst fra seg selv. Skjønnhet i naturen og kunsten, og det å lære noe vanskelig, som et fremmed språk, kan trekke oss ut av selvopptattheten og lære oss å se det som er utenfor oss."
      }
    ],
    receptionAndCritique: "The Sovereignty of Good regnes som Murdochs viktigste filosofiske bok, og filosofen Mary Midgley mente den var en av de få moderne filosofibøkene som folk utenfor faget har virkelig nytte av. Fra slutten av 1970-tallet bygde filosofer som John McDowell, Charles Taylor, Cora Diamond og Martha Nussbaum videre på tankene hennes, og ideen om oppmerksomhet ble viktig for omsorgsetikken. Kritikere har ment at hun skriver mer i bilder enn i klare argumenter, og at tolkningen hennes av Platon kan diskuteres. Nussbaum og andre har også påpekt at hun nesten ikke var opptatt av hvordan samfunn og politikk former måten vi ser andre mennesker på."
  },

  rawls: {
    philosopherId: "rawls",
    historicalContext: "Rawls ble født i Baltimore i USA i 1921. Som barn mistet han to yngre brødre, som ble smittet av sykdommer han selv hadde, først difteri og så lungebetennelse. Under andre verdenskrig var han infanterisoldat i Stillehavet, og det var under krigen at han mistet sin kristne tro; etter krigen så han ødeleggelsene etter atombomben i Hiroshima. Han tok doktorgraden ved Princeton i 1950, studerte et år i Oxford og var professor ved Harvard fra 1962 i mer enn 30 år. På 1960-tallet protesterte han mot måten unge menn ble innkalt til Vietnamkrigen på, fordi den rammet svarte og fattige amerikanere hardest. Han stammet, ga nesten aldri intervjuer og holdt seg unna offentligheten, men regnes likevel som en av de viktigste filosofene i nyere tid.",
    majorWorks: [
      {
        title: "A Theory of Justice",
        year: 1971,
        description: "Hovedverket, på rundt 600 sider. Rawls bruker tankeeksperimentet om den opprinnelige posisjonen og uvitenhetens slør til å begrunne to prinsipper for et rettferdig samfunn, som et alternativ til utilitarismen. Boka er oversatt til 27 språk."
      },
      {
        title: "Political Liberalism",
        year: 1993,
        description: "Om hvordan borgere som er dypt uenige om religion og livssyn, likevel kan slutte opp om de samme politiske grunnreglene. Her utvikler Rawls idéene om overlappende konsensus og offentlig fornuft."
      },
      {
        title: "The Law of Peoples",
        year: 1999,
        description: "Rawls bruker tankene sine om rettferdighet på forholdet mellom folk og stater: menneskerettigheter, regler for krig, og en plikt til å hjelpe samfunn som lever under vanskelige forhold. Kom på norsk som Folkenes lov i 2006.",
        url: "https://www.nb.no/items/URN:NBN:no-nb_digibok_2011092708099",
        urlLabel: "Se boka hos Nasjonalbiblioteket (leses bare på biblioteket)"
      },
      {
        title: "Justice as Fairness: A Restatement",
        year: 2001,
        description: "En kortere og omarbeidet framstilling av hele teorien, bygd på forelesninger ved Harvard, der Rawls også svarer på kritikk. Kom på norsk som Rettferdighet som rimelighet i 2003.",
        url: "https://www.nb.no/items/URN:NBN:no-nb_digibok_2009021600043",
        urlLabel: "Les på norsk hos Nasjonalbiblioteket (nb.no)"
      }
    ],
    thoughtExperiments: [
      {
        title: "Kaka bak sløret",
        icon: "🎂",
        image: "/images/hooks/rawls-kaka-bak-sloret.webp",
        description: "Fem venner skal dele en bursdagskake. Den som skjærer, må ta det stykket som blir igjen til slutt. Hvordan vil hun skjære? Rawls brukte selv kakedeling som eksempel på en rettferdig framgangsmåte. Tenk deg nå at hele samfunnet er kaka: Du skal bestemme reglene for skole, helse og lønn, men du vet ikke om du blir født rik eller fattig, frisk eller syk.",
        takeaway: "Når du ikke vet hvilket stykke du får, lønner det seg å skjære rettferdig. Det er tanken bak uvitenhetens slør. Rawls mente at regler som velges uten at noen vet hvor de selv havner, er rettferdige, og at vi da ville sørge for at også den som får minst, får et godt liv."
      },
      {
        title: "Elevrådet og livssynene",
        icon: "🗳️",
        image: "/images/hooks/rawls-elevradet-og-livssynene.webp",
        description: "Elevrådet skal vedta regler for skolens felles arrangementer. Elevene er kristne, muslimer, ikke-troende og mye annet. En av dem sier: «Vi må gjøre det slik, fordi min religion sier det.» En annen sier: «Vi må gjøre det slik, fordi da kan alle være med.» Hvilken grunn kan de andre godta?",
        takeaway: "Rawls mente at når vi bestemmer over hverandre, som når vi stemmer eller vedtar lover, bør vi gi grunner som også de som tror noe annet, kan godta. Han kalte det offentlig fornuft. Det betyr ikke at troen må holdes utenfor all samtale, men at grunnreglene skal kunne støttes av alle rimelige borgere, hver av sine egne grunner."
      }
    ],
    receptionAndCritique: "A Theory of Justice regnes som boka som ga politisk filosofi nytt liv, og under studentprotestene på Den himmelske freds plass i 1989 holdt demonstranter den fram mot myndighetene. Robert Nozick svarte i 1974 med et libertariansk forsvar for en minimal stat og gikk særlig mot forskjellsprinsippet, fordi han mente at omfordeling krenker folks rett til det de har skaffet seg på rettferdig vis. Kommunitarister som Michael Sandel og Charles Taylor mente at mennesket bak sløret er løsrevet fra fellesskapene som faktisk former hvem vi er. Amartya Sen og Martha Nussbaum har kritisert ham for å måle rettferdighet i goder som inntekt og rettigheter i stedet for i hva folk faktisk er i stand til å gjøre og være, og Nussbaum mener teorien ikke tar godt nok hensyn til mennesker med funksjonsnedsettelser."
  },

  wiredu: {
    philosopherId: "wiredu",
    historicalContext: "Kwasi Wiredu ble født i 1931 i Kumasi, hovedstaden i Ashanti-området i den britiske kolonien Gullkysten, som i dag er Ghana. Som skolegutt fant han filosofien gjennom bøker om logikk og gjennom Platons dialoger om Sokrates, og fra 1952 studerte han filosofi ved University of Ghana. Han tok videre studier ved Oxford, der han skrev avhandlingen Knowledge, Truth and Reason med filosofen Gilbert Ryle som veileder. Etter et år som lærer i England vendte han hjem og underviste ved University of Ghana i 23 år, der han ble professor og leder for faget. Etter at afrikanske land ble selvstendige, ble avkolonisering et stort spørsmål i mange fag, også i filosofien. Fra 1987 var Wiredu professor ved University of South Florida i USA, og han døde i 2022, 90 år gammel.",
    majorWorks: [
      {
        title: "How Not to Compare African Traditional Thought with Western Thought",
        year: 1976,
        description: "Kjent essay der Wiredu sier at vestlige forskere har sammenlignet afrikansk folketro med vestlig vitenskap. Han mener folketro må sammenlignes med folketro, siden også Vesten har tro på ånder, og at afrikansk filosofi må finnes i det afrikanske filosofer skriver i dag."
      },
      {
        title: "Philosophy and an African Culture",
        year: 1980,
        description: "Den første store boka hans, med essays om sannhet, ideologi, marxisme og forholdet mellom tradisjon og modernisering. Boka vant Ghanas nasjonale bokpris i 1982."
      },
      {
        title: "Democracy and Consensus in African Traditional Politics",
        year: 1995,
        description: "Essayet om hvordan ashantiene avgjorde saker ved enighet i stedet for ved avstemning, og forslaget om et styre uten partier for moderne afrikanske stater.",
        url: "https://them.polylog.org/2/fwk-en.htm",
        urlLabel: "Les essayet på engelsk hos polylog"
      },
      {
        title: "Cultural Universals and Particulars: An African Perspective",
        year: 1996,
        description: "Essays om hva som er felles for alle kulturer, og hva som er særegent. Her beskriver han programmet sitt for konseptuell avkolonisering: å prøve lånte begreper kritisk og bruke ressursene i egne språk."
      }
    ],
    thoughtExperiments: [
      {
        title: "Flertall eller enighet",
        icon: "🗳️",
        image: "/images/hooks/wiredu-flertall-eller-enighet.webp",
        description: "Klassen skal velge mål for klasseturen. 16 elever vil til en fornøyelsespark, 14 vil på fjelltur. Dere kan stemme, og da har 14 elever tapt og må bare finne seg i det. Eller dere kan snakke sammen til dere finner en løsning alle kan godta, selv om det tar lengre tid. Hva er mest rettferdig?",
        takeaway: "Wiredu beskrev hvordan rådene hos ashantiene i Ghana tradisjonelt søkte enighet i stedet for å stemme. Han mente at flertallet bør overtale mindretallet, ikke overkjøre det, og at ingen gruppe bør bli de som alltid taper. Han innrømmet at enighet ikke alltid er mulig, og da kunne en avstemning løse saken, men bare som unntak."
      },
      {
        title: "Ordet som mangler",
        icon: "🗣️",
        image: "/images/hooks/wiredu-ordet-som-mangler.webp",
        description: "Du skal oversette en engelsk filosofitekst om the mind til norsk. Er det sinnet, forstanden, bevisstheten eller sjelen? Ordene betyr ikke det samme, og valget endrer hva teksten handler om. Kanskje er noen av de store spørsmålene i teksten bare så vanskelige fordi de er stilt på engelsk?",
        takeaway: "Wiredu prøvde slike begreper på akan, morsmålet sitt. Han skrev at akan ikke har ett ord for sannhet og ikke noe ord for fakta, og han mente at Descartes' problem om forholdet mellom sinn og kropp knapt kan oppstå i akan-tenkningen. Dette kalte han konseptuell avkolonisering: å prøve lånte begreper mot sitt eget språk før man godtar dem."
      }
    ],
    receptionAndCritique: "Wiredu blir ofte kalt den største afrikanske filosofen i sin generasjon, og mange afrikanske filosofer har brukt metoden hans på sine egne språk. Sammen med blant andre Paulin Hountondji og Henry Odera Oruka regnes han til den universalistiske retningen, som ville skille faglig filosofi fra etnofilosofi, altså beskrivelser av et folks felles tro. Kritikere har ment at han var for hard mot tradisjonen, for eksempel da han kalte tradisjonell medisin svak, og at sammenligningene mellom akan og engelsk ikke alltid viser noe som gjelder for alle språk. Noen har også ment at synet hans på personen gir fellesskapet for stor makt over den enkelte, men Wiredu åpnet selv for at enkeltmennesker kan kritisere fellesskapets verdier."
  },

  nussbaum: {
    philosopherId: "nussbaum",
    historicalContext: "Martha Nussbaum ble født i New York i 1947. Hun studerte teater og klassiske språk ved New York University og tok doktorgraden ved Harvard i 1975, med en avhandling om Aristoteles. Hun underviste ved Harvard og Brown, og siden 1995 har hun vært professor i både rettsvitenskap og filosofi ved University of Chicago. På 1980-tallet begynte hun å samarbeide med den indiske økonomen Amartya Sen om utvikling og etikk, og sammen utviklet de kapabilitetstilnærmingen. Hun har skrevet mer enn to dusin bøker, både om antikkens filosofi og om dagens politiske spørsmål. I 2016 fikk hun Kyotoprisen, og i 2021 fikk hun den norske Holbergprisen for forskningen sin innen filosofi og rettsvitenskap.",
    majorWorks: [
      {
        title: "The Fragility of Goodness",
        year: 1986,
        description: "Boka som gjorde henne kjent: om hvordan flaks og uhell kan ødelegge et godt liv. Nussbaum leser greske tragedier som Agamemnon og Antigone side om side med Platon og Aristoteles, og forsvarer tragediedikternes og Aristoteles' syn på at et godt menneskeliv alltid er sårbart."
      },
      {
        title: "Upheavals of Thought",
        year: 2001,
        description: "Et stort verk om følelser. Nussbaum bygger på stoikerne og argumenterer for at følelser som sorg, medfølelse og kjærlighet er vurderinger av hva som betyr mye for oss, og at de derfor hører hjemme i både etikk og politikk."
      },
      {
        title: "Not for Profit: Why Democracy Needs the Humanities",
        year: 2010,
        description: "Et kort forsvar for humanistiske fag og kunstfag i skolen. Nussbaum advarer mot å gjøre utdanning til et redskap bare for økonomisk vekst. Et demokrati trenger borgere som kan tenke kritisk, stille spørsmål ved autoriteter og leve seg inn i livene til folk som er annerledes enn dem selv."
      },
      {
        title: "Creating Capabilities",
        year: 2011,
        description: "En lettlest innføring i kapabilitetstilnærmingen. Nussbaum viser hvorfor tall som bruttonasjonalprodukt ikke forteller hvordan folk faktisk har det, og legger fram listen sin over ti sentrale menneskelige evner som alle stater bør sikre innbyggerne sine."
      }
    ],
    thoughtExperiments: [
      {
        title: "To jenter i samme by",
        icon: "🎒",
        image: "/images/hooks/nussbaum-to-jenter-i-samme-by.webp",
        description: "Et land har hatt sterk økonomisk vekst i mange år, og gjennomsnittsinntekten stiger. I en by i landet bor to jenter på samme alder. Den ene går på skole hver dag, har tid til å leke og blir hørt når familien tar valg. Den andre må hjelpe til hjemme fra morgen til kveld og får ikke gå på skole, fordi hun er jente. Hva forteller tallene om veksten oss om hvordan de to har det?",
        takeaway: "Nussbaum mente at gjennomsnitt og vekst kan skjule store forskjeller. Hun ville at vi skal spørre hva hver enkelt faktisk kan gjøre og være: kan hun lære, være frisk, leke, ha venner og være med og bestemme? Et samfunn er rettferdig først når alle når et minstenivå på slike evner."
      },
      {
        title: "Skolen som bare ville lønne seg",
        icon: "🎭",
        image: "/images/hooks/nussbaum-skolen-som-bare-ville-lonne-seg.webp",
        description: "En skole bestemmer at all tid skal gå til fag som gir gode jobber og økonomisk vekst. Drama, litteratur, historie og filosofi blir kuttet, og elevene skal pugge og øve til prøver i stedet for å diskutere. Det ser lønnsomt ut på papiret. Hva mister elevene, og hva mister samfunnet?",
        takeaway: "Nussbaum mente ikke at matte og teknologi er uviktig. Men et demokrati trenger mer enn dyktige arbeidstakere. Det trenger borgere som kan argumentere og stille spørsmål slik Sokrates gjorde, og som kan forestille seg hvordan livet ser ut for andre. Det mente hun at kunst, litteratur og humanistiske fag trener oss i."
      }
    ],
    receptionAndCritique: "Nussbaum regnes som en av de mest innflytelsesrike filosofene i vår tid, og hun har i flere år stått på tidsskriftet Foreign Policys liste over verdens viktigste intellektuelle. Kapabilitetstilnærmingen hennes og Sens brukes også av økonomer og samfunnsforskere, blant annet i forskning på fattigdom og utvikling. Andre forskere, blant dem Sen selv, har kritisert at hun legger fram en fast liste over evner, fordi de mener at folk selv må få diskutere og bestemme hva som er viktigst for dem. Teorier om at følelser er vurderinger, som hennes, har fått innvendinger fordi vi kan være redde for å fly selv om vi vet at det er trygt, og forskere på gresk litteratur har ment at hun leser tragediene for mye med Aristoteles sine briller."
  },

  'han-feizi': {
    philosopherId: "han-feizi",
    historicalContext: "Han Fei, eller Han Feizi, som betyr Mester Han Fei, ble født rundt 280 f.Kr. i kongefamilien i den lille staten Han, midt i De stridende staters tid, da kinesiske stater kriget mot hverandre i over to hundre år. Ifølge historikeren Sima Qian studerte han hos konfucianeren Xunzi sammen med Li Si, som senere ble en mektig minister i staten Qin. Han Fei stammet og var dårlig til å tale ved hoffet, men han skrev desto bedre, og han sendte skrift etter skrift til kongen i Han uten at kongen ville høre på ham. Kongen av Qin, som senere ble Kinas første keiser, leste tekstene hans og fikk ham til Qin. Der ble han fengslet etter beskyldninger fra blant andre Li Si, og ifølge Sima Qian ble han tvunget til å ta gift i fengselet i 233 f.Kr. Forskere er uenige om hvor mye av denne dramatiske fortellingen som stemmer, og om Han Fei skrev hele boka som bærer navnet hans.",
    majorWorks: [
      {
        title: "Han Feizi",
        description: "Samling av 55 kapitler og det eneste skriftet fra legalistene som er bevart helt. Boka handler mest om hvordan en hersker skal kontrollere ministrene sine, og den er full av korte fortellinger fra Kinas historie. Stil og argumentasjon varierer mellom kapitlene, og derfor mener noen forskere at flere forfattere har skrevet den.",
        url: "https://zh.wikisource.org/wiki/%E9%9F%93%E9%9D%9E%E5%AD%90",
        urlLabel: "Les originalteksten på kinesisk (Wikisource)"
      },
      {
        title: "De to håndtakene (Erbing)",
        description: "Kapittel 7. Herskeren skal holde fast på to håndtak, belønning og straff, og aldri la ministrene overta dem. Han Fei sammenligner herskeren med en tiger som blir underlegen hvis den lar hunden låne klørne og tennene. Her står også fortellingen om hattevokteren.",
        url: "https://zh.wikisource.org/wiki/%E9%9F%93%E9%9D%9E%E5%AD%90/%E4%BA%8C%E6%9F%84",
        urlLabel: "Les kapittelet på kinesisk (Wikisource)"
      },
      {
        title: "De fem skadedyrene (Wudu)",
        description: "Kapittel 49, om hvordan samfunnet forandrer seg. I gammel tid var det få mennesker og nok til alle, men når folketallet vokser, må folk konkurrere, og da holder ikke moral alene. Han Fei kaller fem grupper skadedyr for staten, blant dem de lærde som roser fortidens konger. Her står fortellingen om bonden ved trestubben.",
        url: "https://zh.wikisource.org/wiki/%E9%9F%93%E9%9D%9E%E5%AD%90/%E4%BA%94%E8%A0%B9",
        urlLabel: "Les kapittelet på kinesisk (Wikisource)"
      },
      {
        title: "Vanskene ved å overtale (Shuinan)",
        description: "Kapittel 12, et av essayene historikeren Sima Qian nevner. Det vanskelige med å gi råd til en hersker er ikke å ha gode argumenter, men å forstå hva herskeren egentlig vil. Sima Qian syntes det var tragisk at Han Fei, som kjente disse farene så godt, selv ikke slapp unna dem."
      }
    ],
    thoughtExperiments: [
      {
        title: "Hattevokteren",
        icon: "🎩",
        image: "/images/hooks/han-feizi-hattevokteren.webp",
        description: "Fyrst Zhao av Han hadde drukket vin og sovnet. Tjeneren som hadde ansvar for fyrstens hatter, så at han frøs, og la en kappe over ham. Da fyrsten våknet, spurte han hvem som hadde gjort det. Så straffet han både tjeneren som hadde ansvar for klærne, og hattevokteren. Tenk deg at du gjør en oppgave som egentlig var en annens ansvar, fordi du ser at den ikke blir gjort. Fortjener du ros eller kjeft?",
        takeaway: "Klærvokteren ble straffet fordi han ikke gjorde jobben sin, og hattevokteren fordi han gjorde en jobb som ikke var hans. Han Fei mente at det var farligere for staten at folk går utenfor rollen sin, enn at fyrsten fryser. Bare når alle gjør akkurat det de har ansvar for, kan herskeren holde oversikt og hindre at mektige folk samler makt. Straffen kan virke urimelig, og nettopp derfor er fortellingen god å diskutere: Hva er viktigst, faste roller eller omsorg for hverandre?"
      },
      {
        title: "Bonden ved trestubben",
        icon: "🐇",
        image: "/images/hooks/han-feizi-bonden-ved-trestubben.webp",
        description: "En bonde i staten Song pløyer åkeren sin. Plutselig løper en hare rett inn i en trestubbe midt på åkeren og dør. Bonden får middag gratis. Da legger han fra seg plogen og setter seg ved stubben for å vente på neste hare. Den kommer aldri, og hele Song ler av ham. Kanskje kjenner du igjen tanken: Noe virket én gang, så da bør det vel virke igjen?",
        takeaway: "Han Fei brukte fortellingen mot dem som ville styre landet slik de vise kongene gjorde i gammel tid. Det som virket en gang, virker ikke nødvendigvis igjen, fordi tidene forandrer seg. Han mente at samfunnet hadde endret seg, blant annet fordi det var blitt mange flere mennesker, og at politikken måtte endres med det. Å vente ved stubben er å håpe at fortiden skal gjenta seg, i stedet for å se på hvordan verden er nå."
      }
    ],
    receptionAndCritique: "Ideene til Han Fei fikk stor betydning i Qin, som samlet Kina i 221 f.Kr., og Li Si gjennomførte i 213 f.Kr. hans forslag om at private skulle fratas de gamle klassiske bøkene og at embetsmenn skulle være folkets lærere. Etter at Qin-dynastiet falt, fikk legalistene et svært dårlig rykte, og senere dynastier ville ikke innrømme at de brukte mange av ideene deres, for eksempel faste mål for å vurdere embetsmenn. Kritikere har kalt Han Fei en forsvarer av eneveldet og en tidlig totalitær tenker som bare ser mennesker som egoister, mens andre peker på at han ville binde også herskeren til upartiske regler, og at kravet om lover som er kjent for alle og gjelder likt, minner om tanken om rettsstaten. Han blir ofte sammenlignet med Machiavelli, og i en politisk kampanje i Kina på 1970-tallet ble legalistene plutselig hyllet."
  },

  'ban-zhao': {
    philosopherId: "ban-zhao",
    historicalContext: "Ban Zhao ble født rundt år 45 i Anling, nær dagens Xianyang i Kina, mens Han-dynastiet styrte landet. Hun vokste opp i en lærd familie: faren Ban Biao og den eldste broren Ban Gu var historikere, og den andre broren Ban Chao var en kjent general. Hun ble gift som fjortenåring med Cao Shishu, men han døde tidlig, og hun giftet seg aldri igjen. Da Ban Gu døde i fengsel i år 92 før han var ferdig med historieverket om Han-dynastiet, ga keiser He henne i oppdrag å fullføre det i det keiserlige biblioteket. Ved hoffet underviste hun keiserinnen og de andre kvinnene i palasset, og hun ble kjent som Cao Dagu, som betyr omtrent den ærverdige fru Cao. Da enkekeiserinne Deng styrte på vegne av en keiser som bare var et barn, var Ban Zhao en av rådgiverne hennes, og hun døde da hun var over 70 år gammel.",
    majorWorks: [
      {
        title: "Hanshu (Boken om Han)",
        description: "Den offisielle historien om Vest-Han-dynastiet. Faren Ban Biao begynte på verket, og broren Ban Gu skrev det meste. Etter at Ban Gu døde, fullførte Ban Zhao de delene som manglet, blant dem åtte tabeller. Verket var vanskelig å lese, og hun underviste andre lærde i det, blant dem Ma Rong, som senere ble en berømt lærd.",
        url: "https://zh.wikisource.org/wiki/%E6%BC%A2%E6%9B%B8",
        urlLabel: "Les originalteksten på kinesisk hos Wikisource"
      },
      {
        title: "Nüjie (Formaninger for kvinner)",
        year: 106,
        description: "Sju korte kapitler med råd til døtrene hennes før de skulle gifte seg, om ydmykhet, livet som kone og forholdet til svigerfamilien. Boka ble en av de mest leste tekstene for kvinner i Kina i mange hundre år. Den inneholder også en oppfordring om at jenter skal få lære å lese, slik gutter gjør.",
        url: "https://zh.wikisource.org/wiki/%E5%A5%B3%E8%AA%A1",
        urlLabel: "Les originalteksten på kinesisk hos Wikisource"
      },
      {
        title: "Dong zheng fu (Reisen østover)",
        year: 113,
        description: "Et dikt av typen fu om reisen hun gjorde østover sammen med sønnen Cao Cheng, da han fikk en stilling i Chenliu. Diktet er ett av få verk av henne som er bevart utenom Hanshu og Formaninger for kvinner.",
        url: "https://zh.wikisource.org/wiki/%E6%9D%B1%E5%BE%81%E8%B3%A6_(%E7%8F%AD%E6%98%AD)",
        urlLabel: "Les originalteksten på kinesisk hos Wikisource"
      }
    ],
    thoughtExperiments: [
      {
        title: "Bare guttene får lære",
        icon: "📜",
        image: "/images/hooks/ban-zhao-bare-guttene-far-laere.webp",
        description: "Tenk deg en landsby der guttene begynner hos læreren når de er åtte år, mens søstrene deres blir hjemme og lærer å veve og lage mat. Alle sier at slik har det alltid vært. Men både gutter og jenter skal få plikter i familien når de blir voksne. Hvorfor er det da bare guttene som får lære å lese?",
        takeaway: "Ban Zhao godtok mye av sin tids syn på kvinner, men på dette punktet sa hun imot. Hun viste til de gamle reglene om at barn skal begynne å lære å lese som åtteåringer, og spurte hvorfor ikke jentene skulle følge samme regel. Formaninger for kvinner regnes som en av de eldste bevarte tekstene som ber om utdanning for kvinner."
      },
      {
        title: "Brevet til døtrene",
        icon: "🖌️",
        image: "/images/hooks/ban-zhao-brevet-til-dottrene.webp",
        description: "Lillesøsteren din skal begynne på en ny skole der reglene er strenge, og der de nye ofte blir behandlet urettferdig. Du skriver et brev til henne. Skal du gi råd om hvordan hun kan klare seg best innenfor reglene, eller skal du be henne protestere, selv om det kan gjøre livet hennes vanskeligere?",
        takeaway: "Ban Zhao skrev Formaninger for kvinner til døtrene sine da hun var syk og redd for å dø. De skulle snart gifte seg og flytte inn hos en ny familie, der en ung kone hadde lite makt. Noen forskere leser rådene hennes som en måte å klare seg på i et system hun ikke kunne endre. Andre mener at rådene var med på å holde kvinner nede i mange hundre år."
      }
    ],
    receptionAndCritique: "Ban Zhao er den første kjente kvinnelige historikeren i Kina, og etter sin død ble hun sett på som en læremester for kvinner, slik Konfucius var det for menn. Allerede i hennes egen tid fikk Formaninger for kvinner både ros og motbør: lærde Ma Rong lot kona og døtrene sine lære teksten, mens svigerinnen hennes, Cao Fengsheng, skrev et motinnlegg. På slutten av Ming-tiden ble boka tatt inn i samlingen Fire bøker for kvinner og fikk stor utbredelse. I dag er forskerne uenige: noen ser henne som en tidlig forkjemper for kvinners utdanning og som en kvinnelig filosof som fortjener mer plass, mens andre mener at tekstene hennes er brukt til å rettferdiggjøre urett mot kvinner, og at det er feil å kalle henne feminist."
  },

  'mulla-sadra': {
    philosopherId: "mulla-sadra",
    historicalContext: "Mulla Sadra ble født rundt 1571 i Shiraz i det sørlige Iran, som eneste barn i en velstående familie med tilknytning til hoffet. Iran ble da styrt av safavidene, landets første sjiamuslimske dynasti, og under sjah Abbas I fikk filosofien en ny oppblomstring. Sadra studerte i Qazvin og Isfahan, som var hovedsteder etter tur, hos de fremste lærde i sin tid, Mir Damad og Shaykh Baha'i. Da han kom hjem til Shiraz, møtte han motstand i en by han mente hadde glemt verdien av filosofi, og han trakk seg tilbake til landsbyen Kahak ved Qom for å tenke og skrive. Senere ble han den viktigste læreren ved Khan-skolen i Shiraz, og der fullførte han hovedverket sitt i 1628. Han levde altså samtidig med Descartes i Europa. Han døde i Basra på vei til sin sjuende pilegrimsreise til Mekka, tradisjonelt regnet til 1640 eller 1641, men nyere forskning peker på 1635 eller 1636.",
    majorWorks: [
      {
        title: "De fire reisene (al-Asfar al-arba'a)",
        year: 1628,
        description: "Hovedverket, påbegynt i Kahak rundt 1606 og fullført i Shiraz. Det er bygd opp som sjelens reise fra verden til Gud og tilbake igjen, og tar for seg væren, Gud, naturen og sjelen. Verket er også et oppslagsverk over tidligere skoler i islamsk filosofi og teologi, og i dag trykkes det i ni bind."
      },
      {
        title: "Metafysiske gjennomtrengninger (al-Masha'ir)",
        description: "En kort og tett oppsummering av læren om væren. Her samlet Sadra argumentene for at væren er det eneste som virkelig finnes, og at den kommer i grader."
      },
      {
        title: "Tronens visdom (al-Hikma al-'arshiyya)",
        description: "Et verk om Gud, sjelen og livet etter døden. Her beskriver Sadra hvordan menneskesjelen begynner som noe kroppslig og gradvis vokser seg til noe åndelig som kan leve videre uten kroppen."
      },
      {
        title: "De tre prinsippene (Risala-yi si asl)",
        description: "Det eneste verket Sadra skrev på persisk; alt det andre skrev han på arabisk, som var de lærdes felles språk. Her bygger han på tre moralske prinsipper og gir råd om hvordan lærde og filosofer bør leve og arbeide."
      }
    ],
    thoughtExperiments: [
      {
        title: "Den unge og den gamle Zayd",
        icon: "⏳",
        image: "/images/hooks/mulla-sadra-den-unge-og-den-gamle-zayd.webp",
        description: "Du finner et bilde av deg selv fra barnehagen. Du er mye høyere nå, stemmen er en annen, og du tenker helt andre tanker. Likevel sier du at det er deg på bildet. Men hva er det som er det samme? Har du bare fått nye egenskaper, eller har selve du forandret deg?",
        takeaway: "Stanford Encyclopedia of Philosophy forklarer Sadras lære med en mann som heter Zayd og blir gammel. Aristoteles og Ibn Sina mente at Zayd bare får nye egenskaper, som grått hår, mens kjernen er den samme. Sadra mente at også kjernen er i bevegelse, og at verden blir skapt på nytt i hvert øyeblikk. Den unge og den gamle Zayd er derfor ikke helt den samme. Likevel holder sjelen sammen, mente han, fordi hvert nytt trinn legger seg oppå det forrige i stedet for å erstatte det."
      },
      {
        title: "Sollys og stearinlys",
        icon: "🕯️",
        image: "/images/hooks/mulla-sadra-sollys-og-stearinlys.webp",
        description: "Du sitter i et mørkt rom med ett stearinlys. Så trekker noen fra gardinene, og sola strømmer inn. Er lyset fra stearinlyset og sollyset to forskjellige ting? Eller er det det samme, bare lys, i to ulike styrker?",
        takeaway: "Med nettopp dette bildet forklarer Internet Encyclopedia of Philosophy Sadras lære om væren i grader. Alt som finnes, fra en stein til et menneske, er den samme væren i ulik styrke, og Gud er den reneste og sterkeste. Da kan verden både være én og bestå av mange ulike ting. Den tidligere filosofen Suhrawardi hadde beskrevet virkeligheten som lys i mange trinn. Sadra beholdt trinnene, men byttet ut lyset med væren."
      }
    ],
    receptionAndCritique: "Siden tidlig på 1800-tallet har tenkningen til Mulla Sadra vært den ledende filosofien ved de sjiamuslimske lærestedene, og i Iran dominerer skolen hans fortsatt. Han fikk også stor betydning i Sør-Asia, der en kommentar han skrev ble en hjørnestein i undervisningen ved indiske madrasaer fra 1700-tallet. Etter den iranske revolusjonen i 1979 har noen forsøkt å gjøre ham til en revolusjonens filosof, selv om han nesten ikke skrev om politikk. Allerede hans egen elev og svigersønn Lahiji forsvarte Ibn Sinas syn mot ham, senere filosofer har avvist læren om væren i grader, og en retning i Iran mener at han blandet troen med gresk vitenskap og tolket Koranen for fritt."
  },

  buber: {
    philosopherId: "buber",
    historicalContext: "Martin Buber ble født i Wien i 1878, men vokste opp hos besteforeldrene i Lemberg, som i dag heter Lviv og ligger i Ukraina. Bestefaren Salomon Buber var en kjent forsker på gamle jødiske tekster. Martin studerte filosofi, kunsthistorie og psykologi i Wien, Leipzig, Berlin og Zürich, og ble tidlig med i den sionistiske bevegelsen. Han ble først kjent for å gjenfortelle fortellinger fra hasidismen, en jødisk fromhetsbevegelse fra Øst-Europa, og i 1923 kom boka Ich und Du, som gjorde ham berømt som filosof. Han underviste ved universitetet i Frankfurt, men gikk av da nazistene tok makten i 1933, og arbeidet deretter med voksenopplæring for jøder i Tyskland mens forholdene ble stadig vanskeligere. I 1938 flyttet han til Jerusalem og ble professor ved Det hebraiske universitetet, og der bodde han til han døde i 1965.",
    majorWorks: [
      {
        title: "Ich und Du (Jeg og du)",
        year: 1923,
        description: "En kort og poetisk bok om de to grunnordene Jeg–Du og Jeg–Det. Buber viser hvordan vi kan møte mennesker, dyr, natur, kunst og Gud som et Du, og hvordan alt likevel glir tilbake til å bli et Det. Boka kom på norsk i 1967, oversatt av Hedvig Wergeland.",
        url: "https://www.nb.no/items/URN:NBN:no-nb_digibok_2007051400026",
        urlLabel: "Se boka hos Nasjonalbiblioteket (leses bare på biblioteket)"
      },
      {
        title: "Die Schrift (bibeloversettelsen)",
        year: 1925,
        description: "Sammen med filosofen Franz Rosenzweig begynte Buber å oversette den hebraiske Bibelen til tysk. Målet var en tysk tekst der leseren kunne ane det hebraiske språket bak. Rosenzweig døde i 1929, og Buber gjorde arbeidet ferdig alene i 1961."
      },
      {
        title: "Pfade in Utopia (Stier i Utopia)",
        year: 1947,
        description: "En bok om utopisk sosialisme. Buber skiller mellom makt som samles hos staten, og fellesskap som vokser nedenfra blant folk som samarbeider. Han advarte mot sosialisme som samler all makt på toppen, og trakk fram kibbutzene, de kollektive landsbyene i Palestina, som et forsøk på ekte fellesskap."
      },
      {
        title: "Die Erzählungen der Chassidim (Fortellinger fra hasidismen)",
        year: 1949,
        description: "En stor samling korte fortellinger om hasidiske rabbinere og elevene deres, som Buber hadde samlet og skrevet om i mange år. Fortellingene handler om fellesskap, om forholdet mellom mennesker og om å finne mening i vanlige hverdagsgjøremål. Et utvalg kom på norsk i 1970 med tittelen Lengselens barn, oversatt av Aasmund Brynildsen og Karin Bang.",
        url: "https://www.nb.no/items/URN:NBN:no-nb_digibok_2009070600057",
        urlLabel: "Les på norsk hos Nasjonalbiblioteket (nb.no)"
      }
    ],
    thoughtExperiments: [
      {
        title: "Treet du ser på",
        icon: "🌳",
        image: "/images/hooks/buber-treet-du-ser-pa.webp",
        description: "Du står foran et stort, gammelt tre. Du kan se det som et bilde av lys og grønt. Du kan tenke på saften som stiger og bladene som puster. Du kan slå opp hvilken art det er, eller regne ut hvor høyt det er. Men noen ganger skjer det noe annet: Du blir bare stående, og treet er ikke lenger noe du undersøker. Det er der, foran deg, og du er der sammen med det.",
        takeaway: "Dette eksemplet bruker Buber selv i Jeg og du. Så lenge vi måler og sorterer treet, er det et Det for oss. Men vi kan også bli trukket inn i et forhold til det, og da blir det et Du. Buber sier at vi ikke trenger å glemme noe av det vi vet om treet. Han påstår heller ikke at treet har en sjel. Det er treet selv vi møter."
      },
      {
        title: "Personen bak disken",
        icon: "🥖",
        image: "/images/hooks/buber-personen-bak-disken.webp",
        description: "Hver lørdag kjøper du brød i det samme bakeriet. Hun som står bak disken, er for deg bare den som gir deg brødet og tar imot pengene. Det er ikke noe galt i det, for begge har dårlig tid. Men en dag ser du at hun har grått. Du blir stående, ser henne i øynene og spør hvordan det går. Et øyeblikk er hun ikke lenger bare ekspeditøren.",
        takeaway: "Buber mente at vi ikke kan leve uten Jeg–Det. Det er slik vi får kunnskap, ordner hverdagen og får ting gjort. Men den som bare lever i Det-verdenen, går glipp av det som gjør oss til mennesker. Samtidig kan ingen holde fast et Jeg–Du-møte for alltid. Hvert Du blir et Det igjen, men vi kan leve slik at nye møter blir mulige."
      }
    ],
    receptionAndCritique: "Jeg og du ble en klassiker som har påvirket teologi, pedagogikk og psykologi, og Martin Luther King viste til boka i et kjent brev fra fengselet i Birmingham i 1963. Psykologen Carl Rogers møtte Buber til en offentlig samtale i 1957, og Emmanuel Levinas regnet ham blant sine viktigste påvirkere, selv om de to var uenige. Kritikere har ment at språket hans er så poetisk og svevende at det er vanskelig å vite hva han egentlig påstår, og vennen Franz Rosenzweig klaget over at Jeg–Det-forholdet blir gjort for fattig. Gershom Scholem, som forsket på jødisk mystikk, mente at Buber ga et skjevt bilde av hasidismen, og i politikken ble han kalt urealistisk av sionistiske ledere, mens nyere kritikere har sagt at han ikke møtte palestinerne som likeverdige slik hans egen filosofi krevde."
  },

  hiratsuka: {
    philosopherId: "hiratsuka",
    historicalContext: "Hiratsuka Raichō ble født i Tokyo i 1886 som Hiratsuka Haru, datter av en høy embetsmann i Meiji-tidens Japan, der skolene lærte jenter at målet deres var å bli gode hustruer og kloke mødre. Hun studerte husholdningsfag ved en høyskole for kvinner i Tokyo, men leste helst filosofi og religion, og fra 1905 drev hun zenmeditasjon i en zenhall i Tokyo. I 1911 startet hun Seitō, det første litterære tidsskriftet i Japan laget av kvinner for kvinner, med penger fra moren sin, og hun tok pennenavnet Raichō, som betyr fjellrype, en fugl som lever høyt til fjells. Myndighetene forbød flere nummer av tidsskriftet, og i 1920 grunnla hun Foreningen for nye kvinner sammen med Ichikawa Fusae, som fikk endret en lov slik at kvinner fra 1922 fikk holde og gå på politiske møter. Japanske kvinner fikk likevel ikke stemmerett før etter andre verdenskrig. Etter krigen ble Hiratsuka en ledende stemme i fredsbevegelsen, og hun døde i Tokyo i 1971.",
    majorWorks: [
      {
        title: "Genshi, josei wa taiyō de atta (I begynnelsen var kvinnen solen)",
        year: 1911,
        description: "Manifestet i første nummer av Seitō. Hun skriver at kvinner en gang lyste som solen, men nå skinner som månen i andres lys, og at hver kvinne bærer et skjult geni som må få komme fram. Åpningen er blitt et av de mest kjente slagordene i japansk kvinnekamp."
      },
      {
        title: "Marumado yori (Fra det runde vinduet)",
        year: 1913,
        description: "Hennes første essaysamling, med blant annet teksten Den nye kvinnen, der hun selv tok i bruk skjellsordet avisene brukte om kvinnene i Seitō. Myndighetene forbød boka rett etter at den kom ut, fordi den angivelig truet familieordningen og god moral."
      },
      {
        title: "Bosei hogo no shuchō wa irai-shugi ka (Er kravet om morsvern bare avhengighet?)",
        year: 1918,
        description: "Svaret til poeten Yosano Akiko i tidsskriftet Fujin Kōron. Hiratsuka argumenterer for at staten bør støtte kvinner som føder og oppdrar barn, fordi morsarbeidet er et arbeid for hele samfunnet. Striden som fulgte, er kjent som morsvern-debatten."
      },
      {
        title: "Genshi, josei wa taiyō de atta (selvbiografi)",
        year: 1971,
        description: "Selvbiografien, som hun dikterte til det siste på sykehuset og som kom ut i fire bind fra 1971 til 1973. Den handler om oppveksten, zenmeditasjonen, årene med Seitō og kampen for kvinners rettigheter. En engelsk oversettelse kom ut i 2006.",
        url: "https://cup.columbia.edu/book/in-the-beginning-woman-was-the-sun/9780231138123",
        urlLabel: "Se den engelske utgaven hos Columbia University Press"
      }
    ],
    thoughtExperiments: [
      {
        title: "Sol eller måne?",
        icon: "☀️",
        image: "/images/hooks/hiratsuka-sol-eller-mane.webp",
        description: "Tenk på en gang du gjorde noe mest for å få ros: en tegning du visste at læreren ville like, eller et bilde som skulle få mange likerklikk. Da skinner du litt som månen, i lys du har lånt fra andre. Kjenner du også det motsatte, at du gjør noe fordi det kommer fra deg selv, uansett hva andre synes?",
        takeaway: "I 1911 skrev Hiratsuka at kvinnen en gang hadde vært som solen, som lyser av seg selv, men at hun nå var som månen, som bare skinner i lys fra andre. Hun mente at alle kvinner bærer et skjult geni i seg. Utdanning, arbeid og stemmerett var viktige redskaper, skrev hun, men selve målet var at hver enkelt skulle finne sin egen kraft innenfra."
      },
      {
        title: "Er det å være mor en jobb?",
        icon: "👶",
        image: "/images/hooks/hiratsuka-mor-som-jobb.webp",
        description: "I Norge får foreldre penger fra staten i mange måneder når de får barn. Men tenk deg at en politiker sier at den som vil ha barn, får klare seg selv, og at ingen skal leve av staten. Er foreldrepenger en gave, eller betaling for et arbeid som hele samfunnet trenger?",
        takeaway: "I 1918 havnet Hiratsuka i en berømt strid med poeten Yosano Akiko. Yosano mente at kvinner måtte klare seg selv økonomisk, og at støtte fra staten gjorde dem avhengige. Hiratsuka svarte at det å føde og oppdra barn er et arbeid for samfunnet, og at mødre ikke tar imot nåde når de får støtte, like lite som embetsmenn og offiserer gjør det når de får lønn. Sosialisten Yamakawa Kikue mente at begge overså det egentlige problemet: selve det kapitalistiske systemet, som presset mange kvinner ut i et hardt liv."
      }
    ],
    receptionAndCritique: "Hiratsuka regnes som en pionér i den japanske kvinnebevegelsen, og hun inspirerte blant andre den koreanske forfatteren Na Hye-sok; nyere forskning regner henne også som filosof, ikke bare som aktivist. Allerede i samtiden fikk hun kritikk: Yosano Akiko mente at kravet om statsstøtte til mødre gjorde kvinner avhengige, og sosialisten Yamakawa Kikue og anarkisten Itō Noe mente at Foreningen for nye kvinner mest tok seg av kvinner fra middelklassen. Mest omstridt i dag er at hun støttet ideer fra rasehygienen (eugenikk), som var utbredt i mange land på den tiden: foreningen ville forby menn med kjønnssykdommer å gifte seg, og hun begrunnet det blant annet med at sykdommene skadet det japanske folket. Etter andre verdenskrig ble hun en samlende skikkelse i fredsbevegelsen, og en protest hun sendte til en internasjonal kvinneorganisasjon etter en amerikansk hydrogenbombeprøve i 1954, førte til den første verdenskongressen for mødre året etter."
  },

  watsuji: {
    philosopherId: "watsuji",
    historicalContext: "Watsuji Tetsurō ble født 1. mars 1889 i Himeji i Hyōgo-prefekturen, som sønn av en lege, i Meiji-tiden da landet raskt tok inn vestlig kunnskap. Som ung drømte han om å bli dikter som engelskmannen Byron, men han valgte filosofi ved universitetet i Tokyo; der ble oppgaven hans om Nietzsche avvist, og han måtte skrive en ny om Schopenhauer på kort tid. Fra 1913 var han med i en samtalegruppe hjemme hos forfatteren Natsume Sōseki, og rundt 1918 vendte han seg bort fra vestlig individualisme og begynte å studere japanske templer, kunst og gamle tekster. I 1925 ble han tilbudt jobb ved universitetet i Kyoto av blant andre Nishida Kitarō, og i 1927 reiste han til Tyskland, der han leste Heideggers helt nye bok Væren og tid. Fra 1934 til 1949 var han professor i etikk i Tokyo, gjennom årene med militarisme og krig, og han døde 26. desember 1960.",
    majorWorks: [
      {
        title: "Koji junrei (Pilegrimsreise til de gamle templene)",
        year: 1919,
        description: "En bok om templene, statuene og kunstskattene i den gamle keiserbyen Nara, skrevet etter en reise dit. Boka viste fram skjønnheten i de gamle tempelbygningene og buddhastatuene og ble svært populær."
      },
      {
        title: "Fūdo (Klima og kultur)",
        year: 1935,
        description: "Boka som kom ut av reisen til Europa. Watsuji viser hvordan vind, vær og landskap former hvordan folk bygger, kler seg og tenker, og han deler verden inn i tre typer klima: monsun, ørken og eng. Den regnes som en forløper for de mange bøkene om japansk særpreg som kom etter krigen."
      },
      {
        title: "Rinrigaku (Etikk)",
        year: 1937,
        description: "Hovedverket, som kom i tre bind i 1937, 1942 og 1949. Her forklarer han mennesket som både enkeltperson og del av fellesskap, og etikk som læren om forholdene mellom oss. Verket handler også om familie, lokalsamfunn og stat, og i siste bind om forholdet mellom nasjoner.",
        url: "https://sunypress.edu/Books/W/Watsuji-Tetsuro-s-Rinrigaku",
        urlLabel: "Se den engelske oversettelsen hos forlaget (SUNY Press)"
      },
      {
        title: "Sakoku: Nihon no higeki (Stengt land: Japans tragedie)",
        year: 1950,
        description: "En bok om tiden da Japan i over to hundre år nesten stengte seg for omverdenen. Watsuji mente at isolasjonen gjorde at landet visste for lite om resten av verden, og at det var en av grunnene til krigen. Boka ble en bestselger og fikk en litteraturpris."
      }
    ],
    thoughtExperiments: [
      {
        title: "Robinson er aldri helt alene",
        icon: "🏝️",
        image: "/images/hooks/watsuji-robinson-er-aldri-helt-alene.webp",
        description: "I romanen om Robinson Crusoe fra 1719 strander en sjømann alene på en øde øy, der han blir i 28 år. Han bygger seg et hjem, holder geiter, skjærer merker i en stolpe for å holde styr på dagene og får en papegøye. Han leser i Bibelen. Og hele tiden speider han etter et skip som kan hente ham. Er han egentlig alene?",
        takeaway: "Watsuji brukte selv Robinson som eksempel. Selv på øya snakker Robinson et språk han har lært av andre, og han bygger, lager mat og syr klær slik han har lært hjemme. Han håper at andre skal komme og redde ham. Derfor mente Watsuji at et menneske uten forhold til andre bare finnes i tanken, slik som Hobbes sin naturtilstand. I virkeligheten står vi alltid allerede i et mellom."
      },
      {
        title: "Kulda vi kjenner sammen",
        icon: "❄️",
        image: "/images/hooks/watsuji-kulda-vi-kjenner-sammen.webp",
        description: "En morgen i januar går du ut døra, og kulda biter i kinnene. Du kjenner den før du har sett på termometeret. Du trekker jakka tettere, og det første du sier til naboen, er at det er kaldt i dag. Huset ditt har tykke vegger, og klærne dine er laget for vinter, fordi folk der du bor har levd med slike vintre i hundrevis av år.",
        takeaway: "Watsuji brukte kulde som eksempel i boka Fūdo. Kulda er ikke bare en ting der ute som vi måler. Vi er allerede ute i kulda, og vi kjenner den sammen med andre. Klimaet viser seg i hus, klær, mat og måten vi er sammen på, og gjennom det blir vi kjent med oss selv. Derfor mente han at mennesket må forstås i rom og landskap, ikke bare i tid, slik Heidegger gjorde."
      }
    ],
    receptionAndCritique: "Watsuji regnes som en av de viktigste japanske filosofene i det 20. århundre, og Rinrigaku er blitt kalt det fremste verket i moderne japansk etikk. Han gjorde zenmunken Dōgen kjent igjen etter lang tids glemsel, og tanken om fūdo er tatt opp av blant andre den franske geografen Augustin Berque og brukes i dag i diskusjoner om miljø. Kritikere mener at Fūdo forklarer for mye ut fra klimaet, og etter krigen ble han sterkt kritisert fordi han hadde gitt staten og keiseren en høy plass og skrevet at japansk kultur var overlegen fordi den la vekt på å ofre seg for helheten. Andre peker på at han i siste bind av Rinrigaku skrev at ingen nasjon har rett til å tvinge sin kultur på andre, og at han i Sakoku forklarte krigen med at Japan hadde stengt seg inne og visste for lite om verden."
  },

  ambedkar: {
    philosopherId: "ambedkar",
    historicalContext: "Bhimrao Ramji Ambedkar ble født 14. april 1891 i garnisonsbyen Mhow i det britiskstyrte India, i mahar-kasten, som ble behandlet som urørlige. På skolen måtte han sitte på en sekk han tok med hjemmefra, og han fikk bare drikke når en skoleansatt helte vannet for ham fra høyt oppe, fordi han ikke fikk røre verken vannet eller karet det sto i. Med stipend fra fyrstestaten Baroda studerte han ved Columbia University i New York fra 1913, der han ble påvirket av filosofen John Dewey, og senere ved London School of Economics; han tok doktorgrader i økonomi begge steder og utdannet seg også til advokat i London. På 1920- og 1930-tallet ledet han kampen for de urørliges rettigheter, og han havnet i skarp strid med Gandhi om hvordan de skulle være representert i de folkevalgte forsamlingene. Etter at India ble selvstendig i 1947, ble han landets første justisminister og leder for komiteen som skrev utkastet til grunnloven, som forbød urørlighet og ble vedtatt 26. november 1949. Han gikk av som minister i 1951 da lovforslaget om ny familie- og arverett for hinduer ble stanset, gikk over til buddhismen i Nagpur i oktober 1956 og døde i Delhi 6. desember samme år.",
    majorWorks: [
      {
        title: "Castes in India: Their Mechanism, Genesis and Development (Kaster i India)",
        year: 1917,
        description: "Et foredrag Ambedkar holdt som 25-åring på et seminar i antropologi ved Columbia University i 1916, trykt i tidsskriftet Indian Antiquary året etter. Han forklarer kastene med ekteskapsregler: En kaste oppstår når en gruppe bare lar medlemmene gifte seg innenfor gruppen. Han mente at brahminene, prestekasten, begynte med dette, og at andre grupper etterlignet dem."
      },
      {
        title: "Annihilation of Caste (Utslettelsen av kastene)",
        year: 1936,
        description: "En tale Ambedkar skrev til et møte i Lahore arrangert av hinduiske reformvenner som var mot kastesystemet. Arrangørene syntes teksten var for krass mot hinduismen og avlyste hele møtet, og Ambedkar ga den ut selv. Her kritiserer han forsvaret av kastene og skriver at det ideelle samfunnet bygger på frihet, likhet og brorskap. Gandhi svarte på teksten, og Ambedkar svarte Gandhi i neste utgave i 1937."
      },
      {
        title: "Waiting for a Visa (Venter på visum)",
        description: "Korte selvbiografiske fortellinger, skrevet rundt 1935–1936 og utgitt først i 1990. Ambedkar forteller om hvordan han ble behandlet som urørlig, fra en reise som niåring til at han ble jaget fra et vertshus i Baroda etter studiene i utlandet, selv om han da var høyt utdannet. Han ville vise lesere utenfor India hva urørlighet var i praksis."
      },
      {
        title: "The Buddha and His Dhamma (Buddha og hans lære)",
        year: 1957,
        description: "Ambedkars siste bok, fullført like før han døde og utgitt året etter. Han forteller om Buddhas liv og lære og leser den som en lære om moral og likeverd i denne verden. Boka regnes som den viktigste teksten for navayana-buddhistene, men den bryter med tradisjonelle buddhistiske skoler på flere punkter."
      }
    ],
    thoughtExperiments: [
      {
        title: "Vannet i Mahad",
        icon: "💧",
        image: "/images/hooks/ambedkar-vannet-i-mahad.webp",
        description: "Tenk deg at du er tørst på skolen. Det står vann der, men du har ikke lov å røre verken vannet eller koppen. Bare når en voksen har tid, heller han vann ned i hendene dine fra høyt oppe, så han ikke kommer borti deg. Har han ikke tid, får du ikke drikke. Slik var skoledagene for Ambedkar rundt år 1900. Tenk deg så at du er voksen og fortsatt ikke får hente vann fra brønnen alle andre i byen bruker. Hva ville du gjort?",
        takeaway: "I 1927 ledet Ambedkar en ikkevoldelig aksjon i byen Mahad. Han gikk til det offentlige vannbassenget og drakk av vannet, og tusenvis av urørlige fulgte etter. Etterpå holdt noen fra de høyere kastene et renselsesritual for bassenget. For Ambedkar handlet vannet om menneskeverd: Retten til å bruke det som er felles, er en rett alle har. Ti år senere slo domstolen i Bombay fast at de urørlige hadde rett til vannet."
      },
      {
        title: "Muren ingen kan se",
        icon: "🧱",
        image: "/images/hooks/ambedkar-muren-ingen-kan-se.webp",
        description: "Se for deg en skolegård uten et eneste gjerde. Likevel vet alle hvem som sitter med hvem, og ingen fra den ene gjengen setter seg noen gang ved bordet til den andre. Rektor kan rive et gjerde på en dag. Men hvordan river man en grense som bare finnes i hodene til dem som holder seg til den?",
        takeaway: "I Annihilation of Caste skrev Ambedkar at kaste ikke er en fysisk ting, som en mur av murstein eller et piggtrådgjerde, men en forestilling i folks hoder. Han mente at giftermål på tvers av kastene ville løse dem opp, men at folk ikke gjør det så lenge de tror at de hellige skriftene som lærer bort kastene, har autoritet. Det hjelper derfor lite å skjelle ut dem som holder på kastene. Det er troen på skriftene som må utfordres, mente han."
      }
    ],
    receptionAndCritique: "Ambedkar er i dag en av de mest hedrede personene i India: I 1990, lenge etter at han døde, fikk han landets høyeste sivile utmerkelse, Bharat Ratna, og bursdagen hans er offentlig fridag i mange delstater. Arbeidet hans har formet Indias kvoteordninger, der plasser i skole og offentlige stillinger settes av til grupper fra de laveste kastene, og ved folketellingen i 2011 var rundt sju millioner indere navayana-buddhister, altså tilhengere av buddhismen han grunnla. Gandhi svarte på Annihilation of Caste at skriftene Ambedkar hadde valgt ut, ikke kunne godtas som ekte, og at en religion må bedømmes etter sine beste tilhengere, ikke de verste, og andre kritikere har ment at han satte kastespørsmålet foran samarbeidet med frigjøringsbevegelsen. Buddhologer som Richard Gombrich har påpekt at Buddha ikke var en samfunnsreformator, slik at Ambedkars buddhisme er en ny tolkning, mens Ambedkar selv mente at han bare vekket til live den opprinnelige læren."
  },

  mernissi: {
    philosopherId: "mernissi",
    historicalContext: "Fatima Mernissi ble født i 1940 i Fès i Marokko, som da var et fransk protektorat. Hun vokste opp i et stort hus der kvinnene i slekta bodde sammen bak murer, og selv om mora og bestemora ikke kunne lese, fikk hun gå på koranskole og på en skole drevet av den nasjonale frigjøringsbevegelsen. Hun studerte i Rabat og ved Sorbonne i Paris, og tok doktorgraden i sosiologi ved Brandeis University i USA. Deretter underviste hun ved Mohammed V-universitetet i Rabat og gjorde undersøkelser om kvinners liv og arbeid for blant andre UNESCO og Den internasjonale arbeidsorganisasjonen (ILO). På slutten av 1980-tallet ble det i Marokko diskutert å endre familieloven, og Mernissi gikk inn i et fagfelt som nesten bare menn hadde arbeidet i: tolkningen av islams religiøse tekster. Hun var også aktiv i det sivile samfunnet, blant annet med skriveverksteder og nettverket Caravane Civique, og døde i Rabat i 2015.",
    majorWorks: [
      {
        title: "Beyond the Veil",
        year: 1975,
        description: "Doktoravhandlingen hennes om forholdet mellom kvinner og menn i et muslimsk samfunn i endring, med Marokko som eksempel. Her sammenlignet hun synet på kvinner hos psykoanalytikeren Sigmund Freud og den middelalderske lærde al-Ghazali. Boka regnes som en klassiker innen sosiologi og antropologi om kvinner i muslimske samfunn."
      },
      {
        title: "Le harem politique (The Veil and the Male Elite)",
        year: 1987,
        description: "Den mest kjente boka hennes, om profeten Muhammeds hustruer og kvinnene i den første muslimske menigheten. Mernissi gransker hadith-fortellinger som har vært brukt til å holde kvinner utenfor politikk og offentlighet, og spør hvem som fortalte dem videre, og hvorfor. Boka ble utgitt i Frankrike og var lenge forbudt i Marokko."
      },
      {
        title: "Sultanes oubliées (The Forgotten Queens of Islam)",
        year: 1990,
        description: "En bok om kvinner som styrte stater og hadde politisk makt i den muslimske verdens historie. Mernissi ville hente fram en historie som var glemt, og vise at kvinner har hatt ledende roller, selv om mange har ment at religionen utelukker det."
      },
      {
        title: "Drømmer om frihet: fra min oppvekst i harem (Dreams of Trespass)",
        year: 1994,
        description: "En delvis oppdiktet fortelling om barndommen i Fès på 1940-tallet, fortalt av jenta Fatima. Kvinnene i huset drømmer om å krysse grensene som holder dem inne, og flere av dem mener at reglene ikke kommer fra islam, men fra mennesker. Boka er oversatt til mer enn 20 språk, og kom på norsk samme år, oversatt av Kari Kemény.",
        url: "https://www.nb.no/items/URN:NBN:no-nb_digibok_2013052706016",
        urlLabel: "Les på norsk hos Nasjonalbiblioteket (nb.no)"
      }
    ],
    thoughtExperiments: [
      {
        title: "Grensen ved porten",
        icon: "🚪",
        image: "/images/hooks/mernissi-grensen-ved-porten.webp",
        description: "Du er ni år og bor i et stort hus sammen med mange slektninger. Ved porten sitter en vakt som passer på at kvinnene i huset ikke går ut uten lov. Fetteren din på samme alder får løpe ut på gata. Når du spør hvorfor, får du høre at grensen er hellig og at det alltid har vært slik. Hvordan kan du finne ut om grensen kommer fra Gud, fra naturen eller fra noen mennesker som en gang bestemte den?",
        takeaway: "Situasjonen ligner Mernissis fortelling om barndommen i Fès på 1940-tallet. Der forklarer faren at Gud har satt grenser, hudud på arabisk, mellom kvinner og menn. Men kvinnene i huset drømmer om å krysse dem, og mora og bestemora mener at reglene ikke kommer fra islam. For Mernissi ble slike grenser et bilde på skiller som mennesker har laget, og som derfor kan endres. Spørsmålet om hvem som har trukket en grense, går igjen i hele forfatterskapet hennes."
      },
      {
        title: "Haremet i prøverommet",
        icon: "👗",
        image: "/images/hooks/mernissi-haremet-i-proverommet.webp",
        description: "Du finner en jakke du liker, men butikken har den bare i de minste størrelsene. På vei hjem ser du reklamebilder der alle modellene er unge, slanke og ser nesten like ut. Ingen har forbudt deg noe, og ingen holder deg inne. Men er du helt fri når du hele tiden måles mot et bilde du ikke har valgt selv?",
        takeaway: "Mange i Vesten har sett på haremet som et bilde på muslimske kvinner som er stengt inne. I boka Scheherazade Goes West (2001) snudde Mernissi spørsmålet. Hun mente at vestlige kvinner også lever i et harem, men at murene er krav om ungdom, skjønnhet og en liten klesstørrelse. Allerede i sin første bok skrev hun at vestlige kvinner er tildekket av ungdom og skjønnhet, og at de blir nesten usynlige når de mister dem. Poenget hennes var at begrensninger kan være både synlige og usynlige, og at ingen kultur bør tro at bare de andre er ufrie."
      }
    ],
    receptionAndCritique: "Mernissi regnes som en av grunnleggerne av islamsk feminisme, en retning som argumenterer for likestilling ut fra islams egne kilder, og hun har inspirert senere muslimske feminister og organisasjoner som Musawah. For forfatterskapet fikk hun Prinsen av Asturias' pris for litteratur sammen med Susan Sontag i 2003 og Erasmusprisen i 2004. Le harem politique utfordret konservative religiøse lærde og var lenge forbudt i Marokko, Iran og flere av golfstatene. Forskeren Ibtissam Bouachrine har kritisert henne for å granske hadith, som er overlevert av mennesker, men ikke vanskelige vers i Koranen, og for å gi et for lyst bilde av islams første tid, mens andre har påpekt at erindringsboka Dreams of Trespass er delvis oppdiktet og har ord og detaljer som ikke passer helt med Marokko på 1940-tallet."
  },

  konfucius: {
    philosopherId: 'konfucius',
    historicalContext:
      "Levde i Kina under Vår- og høstannalenes tid (ca. 551–479 f.Kr.) i staten Lu. Dette var en oppløsningstid preget av borgerkrig, korrupsjon og lovløshet mellom rivaliserende lensherrer. Han reiste fra stat til stat for å overbevise herskerne om at fred ikke skapes med makt eller strenge straffer, men ved at lederne selv opptrer med personlig verdighet og moral. Selv om han døde med følelsen av å ha mislykkes politisk, formet hans elever Øst-Asias sivilisasjon i over 2000 år.",
    majorWorks: [
      {
        title: "Samtaler (Lunyu)",
        year: -475,
        description: "Samling av Konfucius’ fyndord, dialoger med disiplene og leveregler om medmenneskelighet (ren), rituell verdighet (li) og sønlig respekt (xiao).",
        url: "https://ctext.org/analects",
        urlLabel: "Les på Chinese Text Project (ctext.org)",
      },
    ],
    thoughtExperiments: [
      {
        title: "Lederskap som Nordstjernen",
        image: '/images/hooks/konfucius-nordstjernen.webp',
        description: "«Den som styrer ved hjelp av sin egen moralske styrke, er som Nordstjernen: Den forblir på sin faste plass, mens alle de andre stjernene bøyer seg og kretser omkring den.»",
        takeaway: "Ekte autoritet krever moralsk forbilde; hvis lederen er rettferdig, vil folket følge etter av fri vilje.",
      },
      {
        title: "Den gylne regel i revers (Shu)",
        image: '/images/hooks/konfucius-gjensidighet.webp',
        description: "Disippelen Zigong spurte: «Finnes det ett ord som kan tjene som rettesnor for hele livet?» Mesteren svarte: «Gjensidighet (shu): Det du ikke ønsker at andre skal gjøre mot deg, skal du heller ikke gjøre mot dem.»",
        takeaway: "Empati og selvkritisk måtehold er etikkens fundamentale kjerne.",
      },
    ],
    receptionAndCritique:
      "Konfucianismen ble Han-dynastiets offisielle statsbærende ideologi og dannet grunnlaget for det keiserlige embetseksamen-systemet fram til 1905. Kritisert av daoisme for å være for stivbeint og regelryttersk, og av 1900-tallets modernister og Maos kulturrevolusjon for å opprettholde patriarkalsk underdanighet overfor autoriteter.",
  },

  laozi: {
    philosopherId: 'laozi',
    historicalContext:
      "Tradisjonelt regnet som arkivaren ved Zhou-dynastiets keiserlige hoff i det 6. århundre f.Kr. Skuffet over samfunnets forfall og maktbegjær bestemte han seg for å forlate sivilisasjonen og ri vestover på en vannbøffel. Ved rikets grensepass ba grensevakten Yinxi ham om å skrive ned sin visdom før han forsvant ut i villmarken, hvorpå Laozi etterlot seg den korte boken Daodejing.",
    majorWorks: [
      {
        title: "Daodejing (Boken om Veien og dens Kraft)",
        year: -500,
        description: "81 korte, poetiske og paradoksale kapitler om Dao (den uutsigelige kilden til alt), wu wei (ikke-anstrengelse) og naturlig enkelhet.",
        url: "https://ctext.org/dao-de-jing",
        urlLabel: "Les på Chinese Text Project (ctext.org)",
      },
    ],
    thoughtExperiments: [
      {
        title: "Vannets kraft (Det myke overvinner det harde)",
        image: '/images/hooks/laozi-vannet.webp',
        description: "Ingenting i verden er mykere og mer ettergivende enn vann. Likevel er det ingenting som kan overgå vann når det gjelder å slipe ned hard granitt og forme dype kløfter over tid.",
        takeaway: "Sann styrke ligger i tilpasningsevne, mykhet og ydmykhet, ikke i stivbeint aggresjon.",
      },
      {
        title: "Hjulets nav og leirkrukkens tomrom",
        image: '/images/hooks/laozi-hjulet-og-krukka.webp',
        description: "Tretti eiker samles i hjulets nav, men det er det tomme hullet i midten som gjør at vognen ruller. Vi former leire til en krukke, men det er det tomme rommet inni som gjør den brukbar.",
        takeaway: "Det ikke-værende og usynlige er ofte mer verdifullt og virksomt enn det fysiske og påtrengende.",
      },
    ],
    receptionAndCritique:
      "Grunnla daoismen, som sammen med konfucianismen og buddhismen utgjør de «tre lærene» som har formet kinesisk kunst, medisin og tenkning. Kritisert av konfucianere og legalister for å være politisk passiviserende og for å oppmuntre til samfunnsflukt i stedet for samfunnsansvar.",
  },

  zhuangzi: {
    philosopherId: 'zhuangzi',
    historicalContext:
      "Levde i de stridende staters tid (ca. 369–286 f.Kr.) i staten Song. Han avslo lukrative tilbud om høye ministerposter og foretrakk friheten som en enkel håndverker og skribent. Hans tekster er spekket med humor, fabler, samtaler med trær og hodeskaller, og satiriske spark mot selvhøytidelige lærde.",
    majorWorks: [
      {
        title: "Zhuangzi (De indre kapitlene)",
        year: -300,
        description: "Et litterært og filosofisk mesterverk som utforsker relativisme, spontanitet, frihet og livets overganger.",
        url: "https://ctext.org/zhuangzi",
        urlLabel: "Les på Chinese Text Project (ctext.org)",
      },
    ],
    thoughtExperiments: [
      {
        title: "Sommerfugldrømmen",
        storyKey: 'zhuangzi:sommerfugldrømmen',
        icon: "🦋",
        image: "/images/hooks/zhuangzi-sommerfuglen.webp",
        description: "Zhuangzi drømte en gang at han var en sommerfugl som flagret sorgløst omkring uten å vite at han var Zhuangzi. Da han våknet, var han igjen Zhuangzi. Men drømte han at han var en sommerfugl, eller drømmer en sommerfugl nå at den er Zhuangzi?",
        takeaway: "Våre faste forestillinger om identitet og virkelighet er relative; grensene mellom bevissthetstilstander er flytende.",
      },
      {
        title: "Kokken Ding som parterer oksen",
        storyKey: 'zhuangzi:kokken ding som parterer oksen',
        icon: "🔪",
        image: "/images/hooks/zhuangzi-kokken-ding.webp",
        description: "Kokken Ding skar opp en okse med slike elegante, dansende bevegelser at kniven aldri traff et bein eller en sene. Etter 19 år var knivbladet like skarpt som da det kom fra slipesteinen, fordi han lot bladet gli gjennom de naturlige tomrommene.",
        takeaway: "Når du handler i perfekt samklang med naturens flyt (wu wei), krever mesterskap ingen voldelig anstrengelse.",
      },
    ],
    receptionAndCritique:
      "En av verdenshistoriens mest elskede og humoristiske forfatterfilosofer; la grunnlaget for Chan-buddhismen (Zen). Kritisert av strenge moralister for moralsk likegyldighet og for å opphøye likegyldighet overfor liv og død til en dyd.",
  },

  mengzi: {
    philosopherId: 'mengzi',
    historicalContext:
      "Også kjent som Mencius (ca. 372–289 f.Kr.). Oppdratt av sin mor, som i kinesisk tradisjon er selve forbildet for hengiven oppdragelse. Han levde under De stridende staters tid preget av blodige massakrer, og kjempet som omreisende rådgiver for å overbevise konger om at folket er viktigere enn staten og herskeren.",
    majorWorks: [
      {
        title: "Mengzi (Mencius)",
        year: -300,
        description: "Klassiker i konfucianismen som beviser menneskets iboende godhet og forsvarer folkets rett til å avsette en tyrannisk hersker.",
        url: "https://ctext.org/mengzi",
        urlLabel: "Les på Chinese Text Project (ctext.org)",
      },
    ],
    thoughtExperiments: [
      {
        title: "Barnet ved brønnen",
        icon: '🧒',
        image: '/images/hooks/mengzi-bronnen.webp',
        description: "Tenk deg at du plutselig ser et lite barn som krabber mot kanten av en dyp brønn og er i ferd med å falle nedi. Enhver som ser dette vil kjenne et umiddelbart støkk av medfølelse og alarm, uten å tenke på belønning eller ros fra foreldrene.",
        takeaway: "Medfølelse er en medfødt impuls hos alle mennesker; menneskenaturen er opprinnelig god, akkurat som vann naturlig søker nedover.",
      },
    ],
    receptionAndCritique:
      "Kåret til konfucianismens «andre vismann» (etter Konfucius selv). Hans tese om at en hersker som mister folkets støtte har mistet «Himmelens mandat» (og derfor rettmessig kan avsettes), ble et mektig vern mot tyranni. Kritisert av den senere filosofen Xunzi, som tvert imot hevdet at menneskenaturen opprinnelig er rå og ond, og krever streng disiplin.",
  },

  mozi: {
    philosopherId: 'mozi',
    historicalContext:
      "Virket på 400-tallet f.Kr. etter Konfucius’ død. Han var sannsynligvis en håndverker eller tømrer, og grunnla en strengt disiplinert bevegelse (moistene) bestående av ingeniører og soldater. De reiste til truede småbyer og hjalp dem med å bygge avanserte forsvarsverker for å stanse imperialistiske angrepskriger.",
    majorWorks: [
      {
        title: "Mozi",
        year: -400,
        description: "Filosofisk traktat om allmenn kjærlighet (jian'ai), pragmatisk nytteetikk og pasifistisk forsvarsteori.",
        url: "https://ctext.org/mozi",
        urlLabel: "Les på Chinese Text Project (ctext.org)",
      },
    ],
    thoughtExperiments: [
      {
        title: "Allmenn kjærlighet (Jian'ai)",
        image: '/images/hooks/mozi-allmenn-kjaerlighet.webp',
        description: "Hvis en hersker må velge en guvernør til å ta vare på sin familie mens han reiser bort: Ville han valgt den som bare bryr seg om sin egen familie, eller den som elsker alle familier like høyt som sin egen?",
        takeaway: "Partiskhet og klanlojalitet er årsaken til krig og urett; bare universell omsorg for alle skaper trygghet.",
      },
    ],
    receptionAndCritique:
      "Verdens første eksplisitte utilitarist og konsekvensetiker. Hans bevegelse var konfucianismens farligste rival i to århundrer, men ble nesten utslettet under Qin-dynastiets bokbrenning. Gjenoppdaget på 1900-tallet som en banebrytende logiker, vitenskapsmann og sosialreformator.",
  },

  buddha: {
    philosopherId: 'buddha',
    historicalContext:
      "Født som prins Siddhartha Gautama i Shakya-republikken ved foten av Himalaya (i dagens Nepal) ca. 500-tallet f.Kr. Oppvokst i skjermet luksus, men ble rystet da han forlot palasset og for første gang så en olding, en syk, et lik og en asket. Han forlot tronen, praktiserte ekstrem askese som nesten tok livet av ham, og fant til slutt «Den gylne middelvei» under Bodhi-treet i Bodh Gaya, hvor han nådde oppvåkning (Nirvana).",
    majorWorks: [
      {
        title: "Dhammacakkappavattana Sutta (Lærens hjul settes i bevegelse)",
        year: -520,
        description: "Buddhas første preken i Dyreparken i Varanasi: De fire edle sannheter og Den åttedelte vei.",
      },
      {
        title: "Dhammapada (Sannhetens ord)",
        year: -450,
        description: "Klassisk samling av Buddhas visdomsord om sinnets trening, medfølelse og frigjøring fra begjær.",
      },
    ],
    thoughtExperiments: [
      {
        title: "Lignelsen om den forgiftede pilen",
        icon: '🏹',
        image: '/images/hooks/buddha-pilen.webp',
        description: "En mann blir skutt av en forgiftet pil. Før han lar legen trekke den ut, krever han å få vite: Hvem skjøt den? Hvilken kaste tilhørte han? Hva var buen laget av? Mannen vil dø før han får svar på sine teoretiske spørsmål.",
        takeaway: "Filosofiens oppgave er ikke abstrakt metafysisk spekulasjon, men å fjerne menneskets akutte lidelse her og nå.",
      },
      {
        title: "Flåteanalogien",
        image: '/images/hooks/buddha-flaten.webp',
        description: "Du bygger en flåte for å krysse en farlig elv. Når du har nådd den trygge bredden på den andre siden, bærer du vel ikke flåten videre på ryggen din?",
        takeaway: "Selv religiøse doktriner og filosofiske teorier er bare verktøy for frigjøring; når målet er nådd, må man gi slipp på dem.",
      },
    ],
    receptionAndCritique:
      "Grunnla en av verdens store visdomstradisjoner med enorm innflytelse over hele Asia og i moderne vestlig psykologi. Kritisert av tradisjonell hinduistisk ortodoksi for å avvise Vedaenes hellige autoritet og kastesystemet, og for å fornekte en evig, uforanderlig sjel (anatta).",
  },

  nagarjuna: {
    philosopherId: 'nagarjuna',
    historicalContext:
      "Sør-indisk buddhistisk filosof fra det 2. århundre e.Kr. Grunnleggeren av Madhyamaka-skolen («Middelveien») innen Mahayana-buddhismen. Han virket ved det berømte buddhistiske klosteruniversitetet Nalanda og regnes i Tibet og Øst-Asia som «den andre Buddha».",
    majorWorks: [
      {
        title: "Mūlamadhyamakakārikā (Middelveiens grunnvers)",
        year: 180,
        description: "Filosofihistoriens skarpeste dialektiske analyse: Tomhet (śūnyatā), gjensidig avhengig opprinnelse (pratītyasamutpāda) og de to sannheter.",
      },
    ],
    thoughtExperiments: [
      {
        title: "Vognen og dens deler (Tomhetslæren)",
        image: '/images/hooks/nagarjuna-vognen.webp',
        description: "Hva er en vogn? Er det hjulene? Akselen? Setet? Hesten? Hvis du plukker delene fra hverandre, finner du ingen uavhengig «vogn-essens». Vognen eksisterer bare i kraft av delenes samspill og navnet vi gir den.",
        takeaway: "Ingenting i universet har en iboende, isolert egeneksistens (svabhava); alt er «tomt» (śūnya) og eksisterer bare i gjensidig avhengighet.",
      },
    ],
    receptionAndCritique:
      "Beundret for sin ubøyelige logiske stringens; inspirerte Zen-buddhismens paradokser og moderne kvantefysiske tolkninger av relasjonell virkelighet. Samtidig ble han anklaget av rivaliserende skoler for å være en nihilist som opphever enhver virkelighet – en anklage han avviste ved å påpeke at tomhet ikke betyr intethet, men frihet fra fastlåste illusjoner.",
  },

  mahavira: {
    philosopherId: 'mahavira',
    historicalContext:
      "Den 24. tirthankara (åndelige veiviser) i jainismen, født ca. 599 f.Kr. i det nåværende Bihar i India. Som samtidig med Buddha forlot han sin kongelige status som 30-åring og praktiserte ekstrem askese og meditasjon i 12 år før han nådde allvitenhet (kevala jnana). Han viet resten av sitt liv til å forkynne en radikal filosofi om ikke-vold (ahimsa) og sannhetens mangefasetterte natur.",
    majorWorks: [
      {
        title: "Acaranga Sutra (overlevert muntlig lære)",
        year: -500,
        description: "Jainismens eldste hellige tekst om klosterregler, askese og det absolutte forbudet mot å skade noen levende skapning.",
      },
    ],
    thoughtExperiments: [
      {
        title: "De blinde mennene og elefanten (Anekantavada)",
        icon: '🐘',
        image: '/images/hooks/mahavira-elefanten.webp',
        description: "Seks blinde menn undersøker en elefant: En kjenner på støttannen og sier elefanten er som et spyd; en annen kjenner på benet og sier den er som et tre; en tredje på halen og kaller den et rep. Alle har rett fra sitt perspektiv, men alle tar feil hvis de tror de sitter på hele sannheten.",
        takeaway: "Virkeligheten er uendelig kompleks (anekantavada); menneskelige sannheter er alltid partielle og betingede (syadvada).",
      },
    ],
    receptionAndCritique:
      "Formet en av Indias mest respekterte etiske tradisjoner og inspirerte Mahatma Gandhis filosofi om ikke-vold (satyagraha) som beveget en hel verden. Kritisert av buddhistiske og hinduistiske motstandere for at jainismens ekstreme askese (som å feie bakken for ikke å tråkke på insekter) er praktisk uutholdelig for vanlige samfunnsborgere.",
  },

  shankara: {
    philosopherId: 'shankara',
    historicalContext:
      "Levde i Sør-India ca. 788–820 e.Kr. Til tross for sitt korte liv (han døde 32 år gammel) vandret han over hele det indiske subkontinentet, beseiret rivaliserende lærde i filosofiske debatter og etablerte fire store klostre (mathas) som revitaliserte hinduismen. Han forente sprikende tradisjoner under banneret Advaita Vedanta («ikke-dualisme»).",
    majorWorks: [
      {
        title: "Brahmasutrabhashya (Kommentar til Brahma Sutra)",
        year: 810,
        description: "Mesterverket som beviser at den individuelle sjelen (Atman) og det universelle absolutte (Brahman) i dypeste forstand er ett og det samme.",
      },
      {
        title: "Upadeshasahasri (De tusen lærdommer)",
        year: 815,
        description: "Pedagogisk innføring i erkjennelsesteori og metoder for å gjennomskue sinnets illusjoner.",
      },
    ],
    thoughtExperiments: [
      {
        title: "Tauet og slangen (Maya-læren)",
        icon: '🐍',
        image: '/images/hooks/shankara-slangen.webp',
        description: "Du går langs en sti i skumringen og ser plutselig en giftslange som ligger kveilet opp. Hjertet hamrer av redsel. Når du lyser med en lykt, ser du at det bare var et gammelt stykke tau.",
        takeaway: "Frykten og slangen var en illusjon (maya) skapt av uvitenhet; på samme måte forsvinner verdens mangfold og frykt når fornuften ser enheten i Brahman.",
      },
    ],
    receptionAndCritique:
      "Regnes som en av Indias aller største intellektuelle giganter. Kritisert av teistiske filosofer (som Ramanuja) for «kryptobuddhisme» og for at hans upersonlige Brahman gjør ekte personlig kjærlighet til Gud (bhakti) umulig.",
  },

  ramanuja: {
    philosopherId: 'ramanuja',
    historicalContext:
      "Levde i Tamil Nadu i Sør-India (ca. 1017–1137). Han var prest og filosof ved det store tempelet i Srirangam. Han brøt med den eksklusive kasteortodoksien ved å forkynne frelse og åndelig likeverd for alle mennesker, uavhengig av fødsel, gjennom personlig hengivenhet (bhakti) til guden Vishnu.",
    majorWorks: [
      {
        title: "Shri Bhashya",
        year: 1090,
        description: "En monumental kommentar til Brahma Sutra som etablerer Vishishtadvaita (kvalifisert ikke-dualisme).",
      },
      {
        title: "Vedarthasangraha",
        year: 1080,
        description: "Filosofisk syntese av Upanishadene som forener verdens virkelighet med Guds overhøyhet.",
      },
    ],
    thoughtExperiments: [
      {
        title: "Universet som Guds kropp (Sharira-Shariri Bhava)",
        image: '/images/hooks/ramanuja-guds-kropp.webp',
        description: "På samme måte som din sjel gir liv til, styrer og er uløselig knyttet til kroppen din, er Gud (Brahman) den indre sjelen som gjennomstrømmer og oppholder hele det fysiske universet og alle individuelle sjeler.",
        takeaway: "Verden og menneskene er ikke tomme illusjoner (slik Shankara hevdet), men virkelige, vakre deler av Guds levende organisme.",
      },
    ],
    receptionAndCritique:
      "La det teologiske fundamentet for den populære Bhakti-bevegelsen som demokratiserte indisk åndsliv gjennom sang, poesi og nestekjærlighet. Kritisert av strengt rasjonalistiske ikke-dualister for å kompromittere absolutte enhetskrav med emosjonell gudstro.",
  },

  gargi: {
    philosopherId: 'gargi',
    historicalContext:
      "Levde i det gamle India i den vediske perioden (ca. 700-tallet f.Kr.), datter av vismannen Vachaknu. Under kong Janakas store offerfest i Mithila samlet datidens fremste tenkere seg for å debattere virkelighetens ytterste natur. Gargi var den eneste kvinnen som trådte frem og utfordret den mektigste filosofen, Yajnavalkya, i en legendarisk intellektuell duell nedtegnet i Brihadaranyaka Upanishad.",
    majorWorks: [
      {
        title: "Dialogene i Brihadaranyaka Upanishad",
        year: -700,
        description: "En av de eldste og mest dypsindige filosofiske tekstene i verdenslitteraturen, der Gargi presser spørsmålet om universets ontologiske fundament.",
      },
    ],
    thoughtExperiments: [
      {
        title: "Kosmos som en vev av tråder",
        image: '/images/hooks/gargi-kosmos-vev.webp',
        description: "Gargi spurte hva vannet er vevd på, og Yajnavalkya svarte: på luften. Hun fortsatte nådeløst og spurte hva luften er vevd på, og videre gjennom himmelens verdener, solen, månen, stjernene og gudene. Til slutt måtte vismannen advare: «Spør ikke for langt, Gargi, ellers vil hodet ditt falle av!»",
        takeaway: "Menneskelig nysgjerrighet krever et ubetinget, ytterste fundament for alt som eksisterer (Brahman) – hinsides tid og rom.",
      },
    ],
    receptionAndCritique:
      "Står som et lysende forbilde i indisk kvinnehistorie for fryktløst intellektuelt mot og metafysisk dybde. Kritisert av senere patriarkalske skrivere som forsøkte å tone ned hennes rolle, men bevart i Upanishadene som en uovervinnelig sannhetssøker.",
  },

  'ibn-sina': {
    philosopherId: 'ibn-sina',
    historicalContext:
      "Kjent i vesten som Avicenna (ca. 980–1037). Født i Bukhara (i dagens Usbekistan) under Den islamske gullalderen. Han var et universalgeni som leste Aristoteles’ Metafysikk 40 ganger til han kunne den utenat, og ble kongelig livlege og vesir som 18-åring. Han skrev sine banebrytende verker under reiser til hest, i fengsel og mellom kriger i det persiske riket.",
    majorWorks: [
      {
        title: "Medisinens kanon (Al-Qanun fi al-Tibb)",
        year: 1025,
        description: "Medisinhistoriens mest berømte lærebok i over 500 år i både den islamske og europeiske verden.",
      },
      {
        title: "Helbredelsens bok (Kitab al-Shifa)",
        year: 1027,
        description: "Et gigantisk filosofisk encyklopedi over logikk, fysikk, matematikk og metafysikk som helbreder sinnet for uvitenhet.",
      },
    ],
    thoughtExperiments: [
      {
        title: "Den flytende mannen (Bevissthetens uavhengighet)",
        storyKey: 'ibn-sina:den flyvende mannen',
        icon: "🌌",
        image: "/images/hooks/ibn-sina-mannen.webp",
        description: "Tenk deg at du blir skapt fullt bevisst i dette øyeblikk, men svevende i et totalt mørkt tomrom. Armene og bena er spredt så de ikke rører hverandre; øynene er blinde, ørene døve, og luften har samme temperatur som huden så du kjenner ingenting fysisk.",
        takeaway: "Ville du likevel vite at du eksisterer? Ja! Dette beviser at sjelen er en immateriell substans, helt uavhengig av kroppen – 600 år før Descartes.",
      },
    ],
    receptionAndCritique:
      "Formet all islamsk, jødisk og kristen skolastisk filosofi (Thomas Aquinas bygde videre på hans skille mellom essens og eksistens). Kritisert av Al-Ghazali for å forfekte verdens evighet og fornekte at Gud kjenner enkelthendelser direkte.",
  },

  'ibn-rushd': {
    philosopherId: 'ibn-rushd',
    historicalContext:
      "Kjent som Averroës (1126–1198), født i Córdoba i det mauriske Andalucía (Spania). Han var øverste dommer (qadi) og hofflege for almohad-kalifen i Marrakech. Da religiøs fanatisme tiltok, ble skriftene hans brent på torget i Córdoba og han ble forvist i eksil før kalifen rehabiliterte ham like før hans død.",
    majorWorks: [
      {
        title: "De store kommentarene til Aristoteles",
        year: 1180,
        description: "De definitive kommentarene som gjenoppdaget og forklarte Aristoteles for middelalderens Europa og ga ham tilnavnet «Kommentatoren».",
      },
      {
        title: "Sammenbruddets sammenbrudd (Tahafut al-Tahafut)",
        year: 1180,
        description: "Et glitrende filosofisk motangrep mot Al-Ghazalis kritikk av rasjonell vitenskap og årsakssammenheng.",
      },
      {
        title: "Den avgjørende avhandlingen (Fasl al-Maqal)",
        year: 1179,
        description: "Harmoniseringen av religion og filosofi: Fornuft og åpenbaring er to veier til én og samme sannhet.",
      },
    ],
    thoughtExperiments: [
      {
        title: "Sannhetens to språk",
        image: '/images/hooks/ibn-rushd-to-sprak.webp',
        description: "Koranens metaforer og billedspråk er gitt for at vanlige folk skal forstå etiske sannheter, mens filosofiens strenge demonstrasjoner er for lærde fornuftsvesener.",
        takeaway: "«Sannhet kan aldri motsi sannhet»: Filosofisk vitenskap og religiøs tro står i harmoni, ikke konflikt.",
      },
    ],
    receptionAndCritique:
      "Hans tolkninger utløste «averroismen» ved universitetene i Paris og Padova, som la kimen til den europeiske renessansen og sekulariseringen. Kritisert i den kristne kirke for «monopsykismen» (idéen om at alle mennesker deler én felles universell forstand), og i den islamske verden for overdreven tiltro til gresk logikk.",
  },

  'al-farabi': {
    philosopherId: 'al-farabi',
    historicalContext:
      "Kjent i den islamske verden som «Den andre læreren» (med Aristoteles som den første). Født i Sentral-Asia ca. 872, levde et asketisk og tilbaketrukket liv i Bagdad og Damaskus kledd i sufi-kappe. Han var en virtuos musiker som fant opp forgjengeren til fiolinen (rebab) og systematiserte arabisk musikkteori og politisk filosofi.",
    majorWorks: [
      {
        title: "Den mønstergyldige statens meninger (Al-Madina al-Fadila)",
        year: 940,
        description: "Politisk filosofi inspirert av Platons Staten, der den ideelle byen styres av en opplyst filosof-profet.",
      },
      {
        title: "Den store boken om musikk (Kitab al-Musiqa al-Kabir)",
        year: 930,
        description: "Verdenshistoriens mest grundige verk om musikkens matematiske proporsjoner og terapeutiske virkning på sjelen.",
      },
    ],
    thoughtExperiments: [
      {
        title: "Den syke byen (Korrupte samfunn)",
        image: '/images/hooks/al-farabi-den-syke-byen.webp',
        description: "Al-Farabi klassifiserte samfunn som enten «dydige» (søker sann lykke) eller «uvitende» (søker bare makt, rikdom eller sanselig nytelse). Et samfunn som bare jakter på penger kaller han en «by av usselhet».",
        takeaway: "Politikkens egentlige oppgave er ikke bare økonomisk vekst, men å muliggjøre borgernes moralske og intellektuelle fullendelse.",
      },
    ],
    receptionAndCritique:
      "La grunnlaget for hele den islamske rasjonalistiske filosofien (Falsafa) og påvirket Ibn Sina og Maimonides dypt. Kritisert av tradisjonalister for å sette filosofisk fornuft over religiøs åpenbaring.",
  },

  'al-ghazali': {
    philosopherId: 'al-ghazali',
    historicalContext:
      "Professor og rektor ved det prestisjetunge Nizamiyya-universitetet i Bagdad på slutten av 1000-tallet. Midt i suksessen ble han rammet av en dyp åndelig og skeptisk krise: Han mistet evnen til å snakke og undervise, forlot alt sitt gods og sine embeter, og levde i ti år som en fattig, vandrende sufi-mystiker i Damaskus og Jerusalem.",
    majorWorks: [
      {
        title: "Filosofenes sammenbrudd (Tahafut al-Falasifa)",
        year: 1095,
        description: "Ett av historiens skarpeste filosofiske angrep på rasjonalistiske filosofer (som Aristoteles og Ibn Sina) for uholdbare metafysiske påstander.",
      },
      {
        title: "Gjenopplivingen av de religiøse vitenskaper (Ihya Ulum al-Din)",
        year: 1100,
        description: "Monumentalt mesterverk som forente islamsk lov med inderlig sufi-kjærlighet og moralsk selvransakelse.",
      },
      {
        title: "Befrieren fra villfarelsen (Al-Munqidh min al-Dalal)",
        year: 1106,
        description: "En gripende åndelig selvbiografi om tvil, skepsis og erkjennelsens lys i hjertet.",
      },
    ],
    thoughtExperiments: [
      {
        title: "Bomullen og ilden (Kausalitetsskepsis)",
        image: '/images/hooks/al-ghazali-bomullen-og-ilden.webp',
        description: "Når du setter en flamme bort til et stykke bomull, ser du bomullen bli svart og brenne. Men beviser det at ilden i seg selv har en iboende kraft til å brenne? Nei, det er Gud som i hvert eneste øyeblikk gjenskaper hendelsen.",
        takeaway: "Naturlover er ikke logisk nødvendige årsakskjeder, men observerte vaner – 700 år før David Hume formulerte samme kritikk.",
      },
    ],
    receptionAndCritique:
      "Kåret til «islams fornyer» (Hujjat al-Islam); reddet sufismen inn i den islamske hovedstrømmen. Kritisert av Ibn Rushd og moderne historikere for å ha svekket den naturvitenskapelige og filosofiske nysgjerrigheten i den arabiske verden.",
  },

  maimonides: {
    philosopherId: 'maimonides',
    historicalContext:
      "Kjent som Rambam (1138–1204), født i Córdoba i Spania. Måtte flykte fra fanatiske almohader gjennom Nord-Afrika til Kairo i Egypt, hvor han ble leder for det jødiske samfunnet og personlig livlege for sultan Saladin. Han behandlet pasienter hele dagen og skrev epokegjørende teologiske og medisinske verker om natten.",
    majorWorks: [
      {
        title: "Veileder for de rådville (Moreh Nevukhim)",
        year: 1190,
        description: "Filosofisk mesterverk som veileder den troende som er forvirret over motsetningen mellom vitenskapelig fornuft og Bibelens ord.",
      },
      {
        title: "Mishneh Torah",
        year: 1180,
        description: "Den første systematiske kodingen av hele jødisk lovverk og etikk i 14 bind.",
      },
    ],
    thoughtExperiments: [
      {
        title: "Negativ teologi (Hva Gud ikke er)",
        image: '/images/hooks/maimonides-negativ-teologi.webp',
        description: "Hvis du sier at «Gud er vis» eller «Gud er mektig», bruker du menneskelige ord som krymper Gud til et forstørret menneske. Du kan bare si hva Gud *ikke* er: Gud er ikke materiell, ikke begrenset, ikke dødelig.",
        takeaway: "Den sanne erkjennelse av det guddommelige nås gjennom ydmyk stillhet og opphevelse av menneskelige projeksjoner.",
      },
    ],
    receptionAndCritique:
      "Den største jødiske filosofen i middelalderen (hedret med det tradisjonelle ordtaket om at fra Moses til Moses fantes ingen som Moses). Dypt beundret av Thomas Aquinas og Spinoza. Kritisert av ortodokse jødiske lærde i samtiden som mente han opphøyde Aristoteles over Toraen og brente bøkene hans.",
  },

  rabia: {
    philosopherId: 'rabia',
    historicalContext:
      "Født som den fjerde datteren (derav navnet Rabia) i en loddrett fattig familie i Basra (i dagens Irak) ca. 714 e.Kr. Ble foreldreløs under hungersnød, kidnappet og solgt som slave. Hennes herre skal ha sett et overnaturlig lys over hodet hennes mens hun ba om natten og ga henne friheten. Hun avslo alle ekteskapstilbud fra mektige menn og levde som en uavhengig asket og læremester.",
    majorWorks: [
      {
        title: "Dikt og bønner om guddommelig kjærlighet",
        year: 780,
        description: "Overleverte poetiske bønner og samtaler som innførte uegennyttig, ren kjærlighet (hubb) i sufismen.",
      },
    ],
    thoughtExperiments: [
      {
        title: "Vannbøtten og fakkelen",
        icon: '🔥',
        image: '/images/hooks/rabia-fakkelen.webp',
        description: "Ifølge en senere legende ble Rabia sett løpende gjennom Basras gater med en bøtte vann i den ene hånden og en brennende fakkel i den andre. Da folk spurte hva hun skulle, svarte hun at hun ville sette fyr på paradis og slukke helvetes flammer, slik at menneskene skulle elske Gud for Guds egen skyld, og ikke av frykt for straff eller håp om belønning.",
        takeaway: "Sann kjærlighet og moralsk godhet må være fullstendig fri for egoistiske baktanker og frykt.",
      },
    ],
    receptionAndCritique:
      "Står som en av historiens mest elskede kvinnelige mystikere; transformerte tidlig asketisk frykt-fromhet til en religion av ren, lidenskapelig kjærlighet. Kritisert av samtidens patriarkalske teologer for å avvise tradisjonelle ekteskapsnormer.",
  },

  rumi: {
    philosopherId: 'rumi',
    historicalContext:
      "Jalal al-Din Rumi (1207–1273), født i Balkh (i dagens Afghanistan). Hans familie flyktet vestover unna Djengis Khans mongolske horder og slo seg ned i Konya (Tyrkia). Rumi var en tradisjonell islamsk teolog inntil han i 1244 møtte den omflakkende dervisjen Shams fra Tabriz. Møtet utløste en enorm åndelig oppvåkning som forvandlet Rumi til en ekstastisk dikterfilosof.",
    majorWorks: [
      {
        title: "Masnavi-ye Manavi (Åndelige vers)",
        year: 1260,
        description: "Et 26 000 vers langt poetisk epos over sufismens mystikk, fabler, kjærlighet og menneskesjelens lengsel.",
      },
      {
        title: "Divan-e Shams-e Tabrizi",
        year: 1250,
        description: "Lidenskapelige kjærlighetsdikt dedikert til vennen Shams og det guddommelige nærvær.",
      },
    ],
    thoughtExperiments: [
      {
        title: "Sivfløytens klage (Ney)",
        image: '/images/hooks/rumi-sivfloyten.webp',
        description: "Hør på sivfløytens såre melodi: Hvorfor gråter den? Fordi den ble skåret løs fra sivbedet sitt ved elven. Hver tone den synger er en klagesang og en lengsel etter å vende tilbake til kilden den ble revet bort fra.",
        takeaway: "Menneskets eksistensielle uro og lengsel er sjelens rop etter å bli gjenforent med den kosmiske kjærligheten.",
      },
    ],
    receptionAndCritique:
      "Grunnlegger av Mevlevi-ordenen («de dansende dervisjene»). Rumi er i dag en av verdens mest leste poeter på tvers av kulturer og religioner. Kritisert av puritanske bokstavtro teologer for å bruke musikk, dans og vinallegorier i teologi og for å viske ut dogmatiske grenser mellom religioner.",
  },

  leibniz: {
    philosopherId: 'leibniz',
    historicalContext:
      "Gottfried Wilhelm Leibniz (1646–1716), oppvokst i Leipzig. Kanskje verdenshistoriens siste ekte universalgeni: matematiker (oppfant differensial- og integralregningen uavhengig av Newton), diplomat, jurist, historiker og oppfinner av den mekaniske regnemaskinen og det binære tallsystemet (0 og 1) som all moderne datateknologi hviler på.",
    majorWorks: [
      {
        title: "Monadologien",
        year: 1714,
        description: "Klassisk metafysisk verk: Universet består av uendelig mange uutstrakte, åndelige kraftsenter (monader) som samvirker i preetablert harmoni.",
        url: "https://www.earlymoderntexts.com/assets/pdfs/leibniz1714b.pdf",
        urlLabel: "Les på Early Modern Texts",
      },
      {
        title: "Teodisé (Essais de Théodicée)",
        year: 1710,
        description: "Det filosofiske forsvaret for Guds godhet i møte med det onde: Vår verden er «den beste av alle mulige verdener».",
      },
    ],
    thoughtExperiments: [
      {
        title: "Leibniz’ mølle (Materialismens grense)",
        icon: '⚙️',
        image: '/images/hooks/leibniz-mollen.webp',
        description: "Se for deg at du forstørrer hjernen til størrelsen av en vindmølle, slik at du kan gå inn og se alt mekanisk arbeid: tannhjul, støtere og aksler. Ville du noensinne få øye på en *tanke*, en *følelse* eller fargen rød?",
        takeaway: "Subjektiv bevissthet (qualia) kan aldri reduseres til rent mekaniske partikkelbevegelser.",
      },
      {
        title: "Den beste av alle mulige verdener",
        image: '/images/hooks/leibniz-beste-verden.webp',
        description: "Før skapelsen vurderte Gud uendelig mange mulige verdener. En verden med fri vilje må nødvendigvis innebære muligheten for at mennesker velger feil; en verden uten ondskap ville vært en verden av forhåndsprogrammerte roboter.",
        takeaway: "Vår verden maksimerer det største mulige mangfold og gode under de mest elegante lover.",
      },
    ],
    receptionAndCritique:
      "En gigant innen matematikk, logikk og metafysikk. Hans optimisme ble berømt og nådeløst latterliggjort av Voltaire i satiren Candide (gjennom figuren Dr. Pangloss). Kritisert for at idéen om «preetablert harmoni» (at monader ikke har «vinduer») gjør fysisk kausalitet overflødig.",
  },

  montaigne: {
    philosopherId: 'montaigne',
    historicalContext:
      "Michel de Montaigne (1533–1592), fransk adelsmann og jurist som levde midt under de blodige franske religionskrigene (hugenottkrigene og Bartolomeusnatten). Rystet av religiøs fanatisme og tortur trakk han seg tilbake i sitt tårnværelse på godset i Bordeaux som 38-åring for å undersøke sitt eget sinn og finne ut hva et menneske egentlig kan vite.",
    majorWorks: [
      {
        title: "Essayer (Les Essais)",
        year: 1580,
        description: "Oppfant selve essaysjangeren: En personlig, ærlig og skeptisk utforskning av vennskap, frykt, kannibalisme, seksualitet og døden.",
        url: "https://www.gutenberg.org/ebooks/3600",
        urlLabel: "Les på Project Gutenberg",
      },
      {
        title: "Forsvarstale for Raymond Sebond",
        year: 1576,
        description: "Skeptisismens renessanseklassiker: Menneskets fornuft er skrøpelig; «Hva vet jeg?» (Que sais-je?).",
      },
    ],
    thoughtExperiments: [
      {
        title: "Katten og Montaigne (Perspektivets relativitet)",
        icon: '🐱',
        image: '/images/hooks/montaigne-katten.webp',
        description: "«Når jeg leker med katten min, hvem vet da om ikke hun morer seg mer over meg enn jeg gjør over henne?»",
        takeaway: "Menneskets tro på at vi er universets ubestridte herrer skyldes bare at vi mangler evnen til å se oss selv utenfra.",
      },
      {
        title: "Om kannibaler (Kulturrelativisme)",
        image: '/images/hooks/montaigne-kannibaler.webp',
        description: "Europeere kaller urbefolkningen i Amerika for «barbarer» fordi de spiser sine fiender etter døden. Men er det ikke langt mer barbarisk å torturere levende naboer på bålet for bagatellmessige dogmeuenigheter?",
        takeaway: "Vi kaller alt for barbari som vi ikke er vant til i vårt eget land.",
      },
    ],
    receptionAndCritique:
      "Formet Shakespeares skuespill, Descartes’ metodiske tvil og hele den moderne humanismen. Kritisert av strenge katolske moralister (som Blaise Pascal) for selvopptatthet og for å spre en farlig skepsis som undergraver kirkens autoritet.",
  },

  russell: {
    philosopherId: 'russell',
    historicalContext:
      "Bertrand Russell (1872–1970), britisk aristokrat, matematiker, logiker og nobelprisvinner i litteratur. Han var en brennende pasifist som ble fengslet under første verdenskrig for sine antikrigsskrifter, og deltok i en alder av 89 år i sitt-ned-demonstrasjoner mot atomvåpen. Grunnla den moderne analytiske filosofien sammen med G.E. Moore og Ludwig Wittgenstein.",
    majorWorks: [
      {
        title: "Principia Mathematica (med A.N. Whitehead)",
        year: 1910,
        description: "Monumentalt trebindsverk som forsøkte å bevise at hele matematikken kan utledes fra ren logikk (logisisme).",
      },
      {
        title: "Hvorfor jeg ikke er kristen",
        year: 1927,
        description: "Berømt foredrag og kampskrift for rasjonalisme, vitenskapelig skepsis og sekulær etikk.",
      },
      {
        title: "Vestens filosofi",
        year: 1945,
        description: "Verdens mest leste og underholdende filosofihistoriske verk, skrevet under andre verdenskrig.",
      },
    ],
    thoughtExperiments: [
      {
        title: "Russells tekanne",
        storyKey: 'russell:russells tekanne',
        icon: "🫖",
        image: "/images/hooks/russell-tekanne.webp",
        description: "Hvis jeg påstår at det kretser en bitte liten porselenstekanne i bane rundt solen mellom jorden og Mars, kan ingen motbevise meg, for den er for liten til å sees i teleskoper. Betyr det at det er rimelig å tro på den?",
        takeaway: "Bevisbyrden hviler alltid på den som fremsetter en ekstraordinær påstand, ikke på skeptikeren som nekter å tro uten bevis.",
      },
      {
        title: "Barbererparadokset (Russells paradoks)",
        icon: '✂️',
        image: '/images/hooks/russell-barbereren.webp',
        description: "I en landsby finnes det en barberer som barberer alle menn som ikke barberer seg selv, og bare dem. Barberer han seg selv? Hvis ja, skal han ikke; hvis nei, må han.",
        takeaway: "Naiv mengdelære inneholder fundamentale selvmotsigelser og krever streng typeteori.",
      },
    ],
    receptionAndCritique:
      "En av modernitetens største logikere og intellektuelle samvittigheter. Kritisert for at hans logisisme (prosjektet i Principia) ble rystet av Gödels ufullstendighetsteorem i 1931, og av eksistensialister for et overdrevent teknisk syn på språk og virkelighet.",
  },

  hildegard: {
    philosopherId: 'hildegard',
    historicalContext:
      "Hildegard von Bingen (1098–1179), tysk abbedisse, mystiker, lege, komponist og naturforsker i Rhinland under høymiddelalderen. Hun opplevde mektige lysvisjoner fra hun var barn. Hun korresponderte frimodig med paver, keiser Fredrik Barbarossa og Bernhard av Clairvaux, og krevde kirkelige reformer og kvinners åndelige verdighet.",
    majorWorks: [
      {
        title: "Kjenn Herrens veier (Scivias)",
        year: 1151,
        description: "Illustrert mesterverk med 26 visjoner om kosmos, sjelens frelse og skaperverkets orden.",
      },
      {
        title: "Physica (Naturhistorie og urtemedisin)",
        year: 1158,
        description: "Den første vitenskapelige beskrivelsen av planter, urter og helbredende naturkrefter i tysk tradisjon.",
      },
    ],
    thoughtExperiments: [
      {
        title: "Viriditas (Den grønne livskraften)",
        image: '/images/hooks/hildegard-viriditas.webp',
        description: "Se for deg den usynlige, saftige kraften som får en tørr kvist til å skyte friske, grønne knopper om våren. Hildegard kalte denne kraften *viriditas* (grønnhet).",
        takeaway: "Guddommelig skaperkraft er ikke fjern og abstrakt, men den pulserende biologiske og moralske vitaliteten i alt levende.",
      },
      {
        title: "Kosmos som et egg",
        image: '/images/hooks/hildegard-kosmos-egget.webp',
        description: "Universet er formet som et stort egg: Skallet er stjernehimmelen, hviten er luft og vind, og plommen er den faste jorden i midten omgitt av ild.",
        takeaway: "Mennesket og kosmos er innbyrdes speilbilder (mikrokosmos og makrokosmos) i fullkommen økologisk balanse.",
      },
    ],
    receptionAndCritique:
      "Utnevnt til kirkelærer i 2012; feiret i moderne tid som en pioner for økologisk teologi, kvinnehistorie og tidligmusikk. Kritisert av samtidige konservative munker for å tale offentlig og preke, noe som brøt med Paulus’ forbud mot kvinners røst i forsamlingen.",
  },

  'edith-stein': {
    philosopherId: 'edith-stein',
    historicalContext:
      "Edith Stein (1891–1942), født inn i en jødisk familie i Breslau (nå Wrocław). Hun ble Edmund Husserls stjerneassistent i Göttingen og en ledende stemme i den tidlige fenomenologiske bevegelsen. Etter å ha lest Teresa av Ávilas selvbiografi konverterte hun til katolisismen, ble karmelittnonne (Søster Teresa Benedicta a Cruce), og kjempet for kvinners rett til utdanning og likestilling. I 1942 ble hun arrestert av Gestapo i Nederland og myrdet i Auschwitz.",
    majorWorks: [
      {
        title: "Om innlevelsens problem (Zum Problem der Einfühlung)",
        year: 1917,
        description: "Fenomenologiens klassiker om empati: Hvordan vi oppfatter andres indre opplevelsesverden uten å forveksle den med vår egen.",
      },
      {
        title: "Endelig og evig væren (Endliches und ewiges Sein)",
        year: 1937,
        description: "En genial syntese mellom Husserls moderne fenomenologi og Thomas Aquinas’ middelalderfilosofi.",
      },
    ],
    thoughtExperiments: [
      {
        title: "Sorgens tårer hos en venn (Empatiens vesen)",
        image: '/images/hooks/edith-stein-sorgens-taarer.webp',
        description: "Når du ser en venn gråte av sorg, opplever du sorgen direkte i hennes ansikt, men du forveksler ikke hennes sorg med din egen. Du føler *med* henne, ikke *i* henne.",
        takeaway: "Empati (innlevelse) er en unik erkjennelsesakt som beviser at den andre er et selvstendig, ukrenkelig subjekt, og redder oss fra solipsisme.",
      },
    ],
    receptionAndCritique:
      "Kanonisert som helgen og skytshelgen for Europa; en ledende feministisk intellektuell i mellomkrigstiden. Kritisert i samtiden av mannlige akademiske komiteer som to ganger nektet henne habilitasjon og professorat utelukkende fordi hun var kvinne.",
  },

  'camilla-collett': {
    philosopherId: 'camilla-collett',
    historicalContext:
      "Jacobine Camilla Collett (1813–1895), Henrik Wergelands søster, oppvokst på Eidsvoll prestegård. Opplevde det bitre tapet av sin ungdomskjærlighet Johan Sebastian Welhaven og ble gift med juristen Peter Jonas Collett. Etter ektemannens tidlige død sto hun igjen som eneforsørger for fire sønner, og viet resten av sitt liv til å kjempe for kvinners moralske, emosjonelle og juridiske frigjøring i det pietistiske og embetsmannsstyrte Norge.",
    majorWorks: [
      {
        title: "Amtmandens Døtre",
        year: 1854,
        description: "Norgeshistoriens første realistiske og samfunnskritiske tendensroman: Et knusende oppgjør med fornuftsekteskap som ødelegger kvinnens følelsesliv.",
      },
      {
        title: "Fra de Stummes Leir",
        year: 1877,
        description: "Essaysamling som hudfletter verdenslitteraturen og samfunnet for å ha dømt kvinner til taushet og underdanighet.",
      },
    ],
    thoughtExperiments: [
      {
        title: "Kjærlighetens tvangstrøye",
        image: '/images/hooks/camilla-collett-tvangstroya.webp',
        description: "En kvinne oppdras til at hennes eneste livskall er å bli gift. Hvis hun følger sitt sanne hjerte, kalles hun uansvarlig; hvis hun selger seg inn i et trygt, kjærlighetsløst ekteskap for å overleve økonomisk, kalles det ærverdig.",
        takeaway: "Et samfunn som fratar kvinner økonomisk uavhengighet, tvinger dem inn i en form for legitimert prostitusjon som forkrøpler moralen.",
      },
    ],
    receptionAndCritique:
      "Norges første store feministiske tenker; inspirerte Henrik Ibsen til å skrive Et dukkehjem og banet vei for Kvinnesaksforeningen. Kritisert i samtiden av konservative menn og kirkelige ledere for å så splid i familiens hellige orden og undergrave kvinners gudgitte beskjedenhet.",
  },

  hammarskjold: {
    philosopherId: 'hammarskjold',
    historicalContext:
      "Dag Hammarskjöld (1905–1961), svensk nasjonaløkonom, jurist og FNs andre generalsekretær (1953–1961). Han omdefinerte generalsekretærens rolle fra passiv administrator til uavhengig moralsk mekler i Suezkrisen og under den kalde krigen. Han døde i en mystisk flystyrt i Ndola (Zambia) under et fredsoppdrag under Kongokrisen. Fikk Nobels fredspris posthumt.",
    majorWorks: [
      {
        title: "Veimerker (Vägmärken)",
        year: 1963,
        description: "Utgitt etter hans død; en åndelig og etisk dagbok som avslørte hans dype mystiske livsforankring, inspirert av Mester Eckhart og Johannes av Korset.",
      },
    ],
    thoughtExperiments: [
      {
        title: "FNs meditasjonsrom (Det tomme alteret)",
        image: '/images/hooks/hammarskjold-meditasjonsrommet.webp',
        description: "Hammarskjöld tegnet FNs meditasjonsrom i New York med et eneste massivt stykke svensk jernmalm i midten, belyst av en enkelt lysstråle ovenfra, helt uten religiøse symboler.",
        takeaway: "I stillheten bak alle ord og nasjonale slagord finnes et felles rom av sannhet, verdighet og tjeneste for menneskeheten.",
      },
    ],
    receptionAndCritique:
      "Står som det internasjonale diplomatiets fremste etiske fyrtårn; USAs president John F. Kennedy hedret ham etter flyulykken i 1961 som en stor statsmann for hele verden. Kritisert under den kalde krigen av Sovjetunionens leder Nikita Khrusjtsjov, som forlangte hans avgang fordi han mente en person aldri kan være genuint nøytral.",
  },

  dogen: {
    philosopherId: 'dogen',
    historicalContext:
      "Dōgen Zenji (1200–1253), født inn i en aristokratisk familie i Kyoto under Kamakura-shogunatets fremvekst i Japan. Etter å ha mistet begge foreldrene som barn ble han munk. Frustrert over korrupsjon i klostrene reiste han til Kina i 1223 for å finne ekte buddhisme. Ifølge senere biografier oppnådde han opplysning under mester Rujing da han hørte ham tale om å kaste av seg kropp og sinn (shinjin datsuraku). Han vendte tilbake til Japan og grunnla Sōtō Zen-skolen og det avsidesliggende Eihei-ji-tempelet i fjellene.",
    majorWorks: [
      {
        title: "Shōbōgenzō (Den sanne dharmaens øye-skatt)",
        year: 1253,
        description: "Et 95 kapitler langt filosofisk mesterverk om tid, væren, meditasjon og opplysning i hverdagens handlinger.",
      },
      {
        title: "Fukanzazengi (Universelle retningslinjer for zazen)",
        year: 1227,
        description: "Den grunnleggende håndboken i shikantaza («bare sitte» i årvåken tilstedeværelse).",
      },
    ],
    thoughtExperiments: [
      {
        title: "Tid-Væren (Uji)",
        image: '/images/hooks/dogen-tid-vaeren.webp',
        description: "Tid er ikke en abstrakt elv som flyter forbi deg mens du står stille på bredden. Fjellet *er* tid; solen *er* tid; din pust i dette sekundet *er* selve tiden som utfolder seg.",
        takeaway: "Væren og tid er uatskillelige; hvert øyeblikk er hele universets fulle realisering.",
      },
      {
        title: "Å ro en båt",
        image: '/images/hooks/dogen-baaten.webp',
        description: "Når du ror en båt over vannet, ser du kysten flytte seg bort. Men hvis du fester blikket på båten din, oppdager du at det er båten som beveger seg, ikke kysten.",
        takeaway: "Illusjoner oppstår når vi projiserer vår egen urolige bevegelse over på den uforanderlige naturen.",
      },
    ],
    receptionAndCritique:
      "Regnes som en av Japans dypeste og mest originale tenkere gjennom tidene, og i nyere tid er tankene hans om tid og væren blitt sammenlignet med Martin Heideggers. Kritisert i samtiden av eldre maktklostre i Kyoto som forsøkte å brenne ned hans tempel.",
  },

  kukai: {
    philosopherId: 'kukai',
    historicalContext:
      "Også kjent som Kōbō-Daishi (774–835), født på øya Shikoku. Han studerte ved det keiserlige universitetet i Nara, men forlot studiene for å praktisere askese i fjellene. I 804 reiste han til Kina på et farefullt oppdrag med en keiserlig flåte, lærte sanskrit og esoterisk buddhisme på rekordtid, og returnerte for å grunnlegge Shingon-skolen («Det sanne ord») på det hellige Kōya-fjellet. Han var også en genial kalligraf, dikter og ingeniør som bygget irrigasjonsdammer for bøndene.",
    majorWorks: [
      {
        title: "Å oppnå opplysning i denne kroppen (Sokushin Jōbutsu Gi)",
        year: 817,
        description: "Filosofisk bevis for at mennesket kan realisere buddhanaturen her og nå i sin fysiske kropp, uten utallige gjenfødelser.",
      },
      {
        title: "De ti sinnstilstandene (Jūjūshinron)",
        year: 830,
        description: "Monumentalt verk som systematiserer all menneskelig filosofi og religion fra dyrisk egoisme til kosmisk opplysning.",
      },
    ],
    thoughtExperiments: [
      {
        title: "Kroppen som levende mandala",
        image: '/images/hooks/kukai-mandala.webp',
        description: "Hele universet er kroppen, talen og sinnet til ur-buddhaen Dainichi Nyorai. De seks elementene (jord, vann, ild, luft, rom og bevissthet) finnes like fullt i en stein og i din egen fingertupp.",
        takeaway: "Den materielle verden er ikke en syndig felle som sjelen skal flykte fra, men selve det hellige nærværet.",
      },
    ],
    receptionAndCritique:
      "Kanskje Japans mest elskede åndelige kulturhelt; den 1200 km lange Shikoku-pilegrimsruten hedrer hans fotspor. Kritisert av reformatorer i Kamakura-perioden for overdrevent fokus på magiske ritualer, hemmelige mantraer og kostbare tempelkunster.",
  },

  zeami: {
    philosopherId: 'zeami',
    historicalContext:
      "Zeami Motokiyo (ca. 1363–1443), japansk dramatiker, skuespiller og estetisk filosof. Han vokste opp som skuespillergutt og vant den unge shogun Ashikaga Yoshimitsus gunst i Kyoto. Sammen med sin far Kan'ami forvandlet han folkelig teater (sarugaku) til den raffinerte Noh-teaterkunsten. Senere i livet mistet han shogunatets gunst og ble forvist til den avsidesliggende øya Sado som 71-åring, hvor han fortsatte å skrive i eksil.",
    majorWorks: [
      {
        title: "Fūshikaden (Læren om blomstens stil)",
        year: 1402,
        description: "Verdenshistoriens eldste og dypeste avhandling om skuespillerkunst, estetikk og sjelens modning gjennom kunst.",
      },
      {
        title: "Kakyo (Speilet for blomsten)",
        year: 1424,
        description: "Videreutvikling av begrepet *yūgen* (dyp, gåtefull skjønnhet) og skuespillerens indre tilstedeværelse.",
      },
    ],
    thoughtExperiments: [
      {
        title: "Den sanne blomsten (Hana)",
        image: '/images/hooks/zeami-den-sanne-blomsten.webp',
        description: "En ung skuespiller har en naturlig sjarm som alle beundrer – men dette er bare en «forbigående blomst» som visner med alderen. Den «sanne blomsten» oppnås først etter tiår med disiplin, når skuespilleren kan bevege et publikum bare ved å sitte helt ubevegelig på scenen.",
        takeaway: "Ekte skjønnhet og mesterskap krever at man overvinner forfengelighet og finner sjelens usynlige kjerne.",
      },
      {
        title: "Yūgen (Skyggenes subtile skjønnhet)",
        image: '/images/hooks/zeami-yugen.webp',
        description: "Som en hvit svane med en sivbit i nebbet, eller solen som synker bak en tåkete åskam: Skjønnheten ligger i det antydede og tilbakeholdte, ikke i det brautende åpenbare.",
        takeaway: "Den dypeste kunsten avslører ikke alt, men vekker tilskuerens egen kontemplasjon.",
      },
    ],
    receptionAndCritique:
      "Grunnleggeren av klassisk japansk dramaturgi og estetikk; hans hemmelige avhandlinger ble først offentliggjort på 1900-tallet og har fascinert teaterregissører og filosofer verden over. Kritisert i samtiden av makteliter som anså skuespillere som en lav sosial kaste.",
  },

  wonhyo: {
    philosopherId: 'wonhyo',
    historicalContext:
      "Wonhyo (617–686), en av Koreas mest innflytelsesrike buddhistiske tenkere fra Silla-riket. Han forlot klosterets isolasjon, kledde seg som en vanlig legmann, spilte musikk og sang i landsbyene for fattige bønder for å bringe opplysning til folket. Han arbeidet utrettelig for å forene de splittede sektene i koreansk buddhisme.",
    majorWorks: [
      {
        title: "Avhandling om harmoniseringen av de ti doktriner (Simmun Hwajaeng-non)",
        year: 680,
        description: "Hovedverket som etablerer *Hwajeong* (ikke-konflikt og forsoning av motstridende filosofiske skoler).",
      },
      {
        title: "Kommentar til Oppvekkelsen av troen på Mahayana",
        year: 675,
        description: "Klassisk kommentar som forklarer sinnets opprinnelige renhet og hvordan det forurenses av uvitenhet.",
      },
    ],
    thoughtExperiments: [
      {
        title: "Vannet fra hodeskallen i mørket",
        icon: '💀',
        image: '/images/hooks/wonhyo-hodeskallen.webp',
        description: "På vei til Kina for å studere søkte Wonhyo ly i en mørk hule i et voldsomt regnvær. Tørst i mørket drakk han av en skål med vann og syntes det smakte vidunderlig friskt og søtt. Da han våknet om morgenen, oppdaget han at hulen var en gammel grav, og «skålen» var en råtnende menneskeskalle full av mark.",
        takeaway: "Vannet hadde ikke endret seg; det var sinnets forestilling som gjorde det friskt i mørket og motbydelig i lyset. Ifølge legenden innså han at alt springer ut av sinnet: Når sinnet oppstår, oppstår tingenes mangfold, og når sinnet stilner, er det ingen forskjell lenger.",
      },
    ],
    receptionAndCritique:
      "Hyllet som Koreas største religiøse geni som forente nasjonen under Silla-dynastiet. Kritisert av konservative klostermunker for sin uortodokse livsstil, inkludert at han brøt sølibatet med en prinsesse og fikk sønnen Seol Chong (en berømt lærd).",
  },

  'john-dewey': {
    philosopherId: 'john-dewey',
    historicalContext:
      "John Dewey (1859–1952), amerikansk filosof, psykolog og pedagog. Han virket ved University of Chicago (hvor han etablerte den berømte Laboratory School) og Columbia University i New York. Han var en ledende offentlig intellektuell som kjempet for kvinners stemmerett, fagforeninger, borgerrettigheter (medgrunnlegger av NAACP) og forsvarte Leo Trotskij mot Stalins skueprosesser i Moskva.",
    majorWorks: [
      {
        title: "Demokrati og utdanning (Democracy and Education)",
        year: 1916,
        description: "Pedagogikkens moderne manifest: Skolen må ikke være pugging av døde fakta, men et levende demokratisk minisamfunn.",
      },
      {
        title: "Erfaring og natur (Experience and Nature)",
        year: 1925,
        description: "Pragmatismens naturfilosofi: Mennesket er en biologisk organisme som kontinuerlig samhandler med sine omgivelser.",
      },
      {
        title: "Kunst som erfaring (Art as Experience)",
        year: 1934,
        description: "Estetisk verk som river kunsten ned fra elitens museumsvegger og forankrer den i hverdagens sansemessige opplevelser.",
      },
    ],
    thoughtExperiments: [
      {
        title: "Learning by doing (Skolen som verksted)",
        image: '/images/hooks/john-dewey-verkstedet.webp',
        description: "Barn lærer ikke om geometri og fysikk ved å sitte passive på rad og rekke og lytte til en lærer; de lærer når de skal bygge en trehytte, lage mat eller løse et praktisk problem sammen.",
        takeaway: "Tenkning er et verktøy for handling og problemløsning (instrumentalisme), ikke passiv tilskuerkontemplasjon.",
      },
    ],
    receptionAndCritique:
      "Revolusjonerte moderne progressiv pedagogikk over hele den vestlige verden. Kritisert av tradisjonalister for å svekke klassisk dannelse og disiplin, og av marxister for overdreven tiltro til at gradvise reformer kan løse kapitalismens strukturelle kriser.",
  },

  'william-james': {
    philosopherId: 'william-james',
    historicalContext:
      "William James (1842–1910), bror til forfatteren Henry James. Oppvokst i en velstående og intellektuelt stimulerende familie i New England. Utdannet lege ved Harvard, men ble rammet av en dyp depresjon og eksistensiell panikk over determinismen: Hadde han overhodet en fri vilje? Han besluttet at hans første frie handling skulle være å *tro* på den frie vilje. Han grunnla den amerikanske psykologien og pragmatismen.",
    majorWorks: [
      {
        title: "Psykologiens prinsipper (The Principles of Psychology)",
        year: 1890,
        description: "Monumentalt banebrytende verk som innførte begrepet «bevissthetsstrøm» (stream of consciousness).",
      },
      {
        title: "Pragmatisme: Et nytt navn for noen gamle tenkemåter",
        year: 1907,
        description: "Definisjonen av pragmatisk sannhet: Idéers sannhet måles i deres «kontantverdi» (cash value) i praktisk livserfaring.",
      },
      {
        title: "Religiøse erfaringer (The Varieties of Religious Experience)",
        year: 1902,
        description: "En empirisk psykologisk undersøkelse av omvendelser, mystikk og troens vitaliserende kraft.",
      },
    ],
    thoughtExperiments: [
      {
        title: "Ekornets tre (Pragmatisk metode)",
        image: '/images/hooks/william-james-ekornet.webp',
        description: "En mann løper rundt en trestamme for å få øye på et ekorn som sitter på baksiden. Ekornet beveger seg like raskt rundt treet slik at det alltid har stammen mellom seg og mannen. Går mannen «rundt» ekornet eller ikke?",
        takeaway: "Uten en praktisk forskjell i erfaringen er filosofiske ordkrangler fullstendig meningsløse.",
      },
      {
        title: "Fjellklatreren over bresprekken (Viljen til å tro)",
        image: '/images/hooks/william-james-bresprekken.webp',
        description: "En klatrer må hoppe over en livsfarlig bresprekk for å overleve. Hvis han tviler og krever 100 % bevis for at han vil klare det før han hopper, vil bena nøle og han styrter i avgrunnen. Hvis han velger å tro fullt og fast på sine krefter, gir selve troen ham spensten som redder livet.",
        takeaway: "I moralske og eksistensielle spørsmål er troen en aktiv faktor som er med på å skape det faktumet den håper på.",
      },
    ],
    receptionAndCritique:
      "En av Amerikas mest elskede og leste filosofer. Kritisert av Bertrand Russell og rasjonalister for å forveksle «hva som er nyttig å tro» med «hva som er objektivt sant».",
  },

  peirce: {
    philosopherId: 'peirce',
    historicalContext:
      "Charles Sanders Peirce (1839–1914), sønn av Harvards fremste matematiker. Han var et uregjerlig geni: fysiker, astronom ved US Coast Survey, matematiker og oppfinneren av pragmatismen og den moderne semiotikken (tegnlæren). På grunn av sin vanskelige personlighet og en skilsmisseskandale ble han utstøtt fra akademia og levde sine siste 25 år i lammende fattigdom i en isolert hytte i Milford, Pennsylvania, hvor han skrev tusenvis av upubliserte manuskriptsider holdt i live av pengegaver fra vennen William James.",
    majorWorks: [
      {
        title: "Hvordan gjøre våre idéer klare (How to Make Our Ideas Clear)",
        year: 1878,
        description: "Pragmatismens grunnleggende essay: En idé sin mening er summen av dens tenkelige praktiske virkninger.",
      },
      {
        title: "Tvilens og troens fiksering (The Fixation of Belief)",
        year: 1877,
        description: "Vitenskapsteoretisk analyse av hvordan mennesker kvitter seg med tvilens ubehag og etablerer tro.",
      },
    ],
    thoughtExperiments: [
      {
        title: "Tegnets triade (Ikon, indeks, symbol)",
        image: '/images/hooks/peirce-tegnets-triade.webp',
        description: "Et tegn er ikke bare et ord som peker på en ting; det er en treleddet relasjon: Tegnet (representamen), Tingen (objektet), og Tolkningen i sinnet (interpretanten).",
        takeaway: "Menneskelig tenkning er en uavbrutt kjede av tegnfortolkning (semiose); vi kan aldri hoppe ut av tegnene for å nå en naken virkelighet.",
      },
      {
        title: "Diamantens hardhet",
        image: '/images/hooks/peirce-diamanten.webp',
        description: "Hva mener vi når vi sier at en diamant er «hard»? Vi mener at den vil ripe opp nesten alle andre stoffer og ikke bli ripet opp selv.",
        takeaway: "Virkelighetens egenskaper eksisterer som vaner og lovmessige disposisjoner, ikke som skjulte mystiske substanser.",
      },
    ],
    receptionAndCritique:
      "Anerkjennes i dag som en av de største og mest allsidige tenkerne USA har fostret; forutså moderne datavitenskap, vitenskapsfilosofi og språkvitenskap. Kritisert i samtiden for å være uferdig, fragmentarisk og krevende å lese.",
  },

  emerson: {
    philosopherId: 'emerson',
    historicalContext:
      "Ralph Waldo Emerson (1803–1882), født i Boston inn i en lang rekke unitariske prester. Han sa opp sitt eget prestekall etter sin unge kones tragiske død fordi han ikke lenger kunne forsvare nattverdsritualet. Han ble lederen for transcendentalistene i Concord, Massachusetts, og USAs mest etterspurte offentlige foredragsholder, som kjempet mot slaveriet og inspirerte en ung nasjon til å finne sin egen kulturelle stemme uavhengig av Europa.",
    majorWorks: [
      {
        title: "Naturen (Nature)",
        year: 1836,
        description: "Transcendentalismens manifest: Naturen er ikke en mekanisk ressurs som skal plyndres, men en levende åndelig åpenbaring.",
      },
      {
        title: "Selvtillit (Self-Reliance)",
        year: 1841,
        description: "Verdenslitteraturens skarpeste hyllest til individuell uavhengighet, der det å stole på seg selv blir det samme som å stole på det guddommelige.",
      },
      {
        title: "Den amerikanske lærde (The American Scholar)",
        year: 1837,
        description: "Kalt USAs «intellektuelle uavhengighetserklæring»: Lærdom må springe ut av handling og levende erfaring, ikke døde bøker.",
      },
    ],
    thoughtExperiments: [
      {
        title: "Det gjennomsiktige øyeeplet (Transparent Eyeball)",
        image: '/images/hooks/emerson-oyeeplet.webp',
        description: "«Når jeg står på den bare marken med hodet løftet mot den uendelige himmelen, forsvinner all egoisme. Jeg blir et gjennomsiktig øyeeple: Jeg er ingenting; jeg ser alt; den universelle Væren strømmer gjennom meg.»",
        takeaway: "Når vi opphever det snevre egoet, oppdager vi vår dype, mystiske enhet med hele kosmos og naturen.",
      },
    ],
    receptionAndCritique:
      "Formet amerikansk litteratur (Walt Whitman, Herman Melville, Emily Dickinson) og påvirket Friedrich Nietzsche dypt. Kritisert av enkelte samtidige (som Edgar Allan Poe og Nathaniel Hawthorne) for å være for naivt optimistisk og for å overse menneskesinnets mørke og ondskap.",
  },

  thoreau: {
    philosopherId: 'thoreau',
    historicalContext:
      "Henry David Thoreau (1817–1862), Emersons protesjé og venn i Concord, Massachusetts. Han var utdannet ved Harvard, men nektet å gjøre konvensjonell karriere. Den 4. juli 1845 flyttet han ut i skogen ved Walden Pond, hvor han bygget en enkel tømmerhytte for egne hender og bodde i to år og to måneder for å bevise at et menneske kan leve et fritt, meningsfullt liv med et minimum av materielt forbruk.",
    majorWorks: [
      {
        title: "Walden – livet i skogene",
        year: 1854,
        description: "En klassiker innen økologisk filosofi og livskunst: «Jeg gikk ut i skogen fordi jeg ønsket å leve bevisst, bare møte livets essensielle fakta.»",
      },
      {
        title: "Sivil ulydighet (Civil Disobedience)",
        year: 1849,
        description: "Politisk kampskrift forankret i hans natt i fengsel fordi han nektet å betale skatt til en stat som førte angrepskrig mot Mexico og opprettholdt slaveri.",
      },
    ],
    thoughtExperiments: [
      {
        title: "Prisen på en togbillett",
        image: '/images/hooks/thoreau-togbilletten.webp',
        description: "Thoreau sammenlignet to menn som vil reise 50 kilometer inn til byen: Den ene jobber en hel dag i fabrikken for å tjene penger til togbilletten og tar toget om kvelden. Den andre begynner å gå til fots om morgenen. Hvem har da egentlig reist friest?",
        takeaway: "«Kostnaden for en ting er mengden liv du må bytte bort for å skaffe den.» Vi blir slaver av våre egne eiendeler.",
      },
    ],
    receptionAndCritique:
      "Hans essay om sivil ulydighet ble den direkte inspirasjonen for Mahatma Gandhis kamp for Indias frigjøring og Martin Luther Kings borgerrettighetsbevegelse i USA. Kritisert av kritikere som påpekte at han ofte spiste middag hos moren i helgene, men beundret for sitt kompromissløse moralske mot.",
  },

  'judith-butler': {
    philosopherId: 'judith-butler',
    historicalContext:
      "Judith Butler (født 1956), professor ved University of California, Berkeley. Vokste opp i en jødisk familie i Ohio og var aktiv i LHBT+-bevegelsen og AIDS-aktivismen (ACT UP) på 1980-tallet. De så hvordan aids-epidemien ble møtt med moralsk fordømmelse og hvordan samfunnets rigide kjønnsnormer gjorde visse liv «mindre verdt å sørge over».",
    majorWorks: [
      {
        title: "Kjønnstrøbbel (Gender Trouble)",
        year: 1990,
        description: "Queerteoriens og den tredje feministiske bølgens grunntekst: Kjønn er ikke en biologisk essens, men en handling som kontinuerlig gjentas (performativitet).",
      },
      {
        title: "Sårbare liv (Precarious Life)",
        year: 2004,
        description: "Etisk og politisk analyse etter 11. september: Felles sårbarhet, sorg og voldsmotstand.",
      },
    ],
    thoughtExperiments: [
      {
        title: "«Det er en jente!» (Kjønnets performativitet)",
        image: '/images/hooks/judith-butler-det-er-en-jente.webp',
        description: "Når legen roper «Det er en jente!» i fødestuen, er det ikke bare en medisinsk beskrivelse; det er en performativ talehandling som starter en livslang tildeling av klær, leker, forventninger og kroppsbevegelser som må repeteres hver eneste dag for å fremstå som «naturlig».",
        takeaway: "Kjønnsidentitet er ikke noe du *er* på forhånd; det er noe du *gjør* og gjentar innenfor kulturens tvangstrøye.",
      },
    ],
    receptionAndCritique:
      "En av verdens mest siterte og innflytelsesrike nålevende teoretikere; transformerte sosiologi, litteraturteori og politisk aktivisme. Kritisert av biologiske essensialister og eldre feminister som frykter at oppløsning av kategorien «kvinne» svekker den politiske kvinnekampen, samt for et notorisk vanskelig og ugjennomtrengelig akademisk språk.",
  },

  'angela-davis': {
    philosopherId: 'angela-davis',
    historicalContext:
      "Angela Davis (født 1944), oppvokst i Birmingham, Alabama under de verste raseskillelovene (Jim Crow) i et nabolag kalt «Dynamite Hill» på grunn av Ku Klux Klans bombeangrep. Hun studerte filosofi i Frankrike og Tyskland under Theodor Adorno og Herbert Marcuse. Ble aktiv i Black Panther Party og kommunistpartiet. I 1970 ble hun satt på FBIs liste over «Ten Most Wanted», fengslet i over et år under en global «Free Angela»-kampanje, og frifunnet av en jury i 1972.",
    majorWorks: [
      {
        title: "Kvinner, rase og klasse (Women, Race, & Class)",
        year: 1981,
        description: "Banebrytende forløper til interseksjonalitet: Viser hvordan den hvite middelklassefeminismen sviktet ved å ignorere svarte arbeiderkvinners kamper.",
      },
      {
        title: "Er fengsler avleggs? (Are Prisons Obsolete?)",
        year: 2003,
        description: "Kritikk av det «fengselsindustrielle komplekset» og visjon for restorativ rettferdighet uten masseinnsetting.",
      },
    ],
    thoughtExperiments: [
      {
        title: "Frihetens illusjon bak murene",
        image: '/images/hooks/angela-davis-murene.webp',
        description: "Et samfunn bygger enorme, privatiserte fengsler for å låse bort fattigdom, rasisme og psykiske lidelser. Vi later som om vi har løst sosiale problemer bare ved å gjøre menneskene usynlige bak betongmurer.",
        takeaway: "Ekte rettferdighet krever at vi bygger skoler, boliger og helsetilbud som forebygger nød, i stedet for å profitere på straff.",
      },
    ],
    receptionAndCritique:
      "Et globalt ikon for frigjøringskamp og interseksjonell analyse. Kritisert av konservative politikere i USA for sin historiske tilknytning til Sovjetunionen og for en fengselsavskaffelsesvisjon mange anser som urealistisk.",
  },

  'sor-juana': {
    philosopherId: 'sor-juana',
    historicalContext:
      "Juana Inés de la Cruz (1648–1695), født utenfor ekteskap i kolonitidens Mexico (Ny-Spania). Et vidunderbarn som lærte å lese som treåring og ba om å få kle seg som gutt for å studere ved universitetet i Mexico City. For å unngå ekteskap og få fred til å studere vitenskap, matematikk og filosofi gikk hun i kloster som hieronymitt-nonne. Hun samlet et av Amerikas største biblioteker i cellen sin før kirkens biskoper tvang henne til å selge alle bøkene og vie seg til botsøvelser.",
    majorWorks: [
      {
        title: "Svar til Søster Filotea (Respuesta a Sor Filotea de la Cruz)",
        year: 1691,
        description: "Den nye verdens første store feministiske manifest: Et brennende intellektuelt forsvar for kvinners gudgitte rett til lærdom og vitenskap.",
      },
      {
        title: "Første drøm (Primero Sueño)",
        year: 1692,
        description: "Et kosmisk filosofisk dikt om sjelens nattlige søken etter å fatte universets helhet.",
      },
    ],
    thoughtExperiments: [
      {
        title: "Filosofien i kjøkkenet",
        image: '/images/hooks/sor-juana-kjokkenet.webp',
        description: "Da en priorinne forbød henne å studere i tre måneder, begynte hun å studere vitenskapelige lover under matlaging: Hvorfor stivner et egg i varm olje mens sukker smelter til væske? «Hvis Aristoteles hadde laget mat, ville han skrevet langt mer!»",
        takeaway: "Erkjennelsestrangen kan aldri kveles av forbud; fornuften finner sannhet i de mest hverdagslige erfaringer.",
      },
    ],
    receptionAndCritique:
      "Kalt «Den tiende muse» og Mexicos nasjonalskatt; beundret i hele den spansktalende verden for sin lyriske genialitet og modige motstand mot kirkelig kvinnehat. Kritisert i samtiden av inkvisisjonen for å befatte seg med verdslig vitenskap.",
  },

  fanon: {
    philosopherId: 'fanon',
    historicalContext:
      "Frantz Fanon (1925–1961), født på Martinique i Karibia. Han kjempet for De frie franske styrkene mot nazistene under andre verdenskrig og utdannet seg til psykiater i Frankrike. Som overlege ved et psykiatrisk sykehus i Algerie under frigjøringskrigen mot Frankrike ble han rystet over de mentale traumene fra kolonial tortur. Han sluttet seg til Den algeriske nasjonale frigjøringsfronten (FLN) og ble dens fremste intellektuelle talsmann før han døde av leukemi bare 36 år gammel.",
    majorWorks: [
      {
        title: "Svart hud, hvite masker (Peau noire, masques blancs)",
        year: 1952,
        description: "En psykoanalytisk obduksjon av rasisme: Hvordan den koloniserte tvinges til å internalisere hvit overlegenhet og fremmedgjøres fra sitt eget selv.",
        url: "https://www.nb.no/search?q=%22Svart%20hud,%20hvite%20masker%22&creator=%22Fanon%22",
        urlLabel: "Se utgaver hos Nasjonalbiblioteket (nb.no)",
      },
      {
        title: "Jordens fordømte (Les Damnés de la Terre)",
        year: 1961,
        description: "Avkoloniseringens bibel (med forord av Jean-Paul Sartre): Analyse av voldens renselse, nasjonal kultur og den postkoloniale elitens forræderi.",
        url: "https://www.nb.no/items/URN:NBN:no-nb_digibok_2007071901090",
        urlLabel: "Les hos Nasjonalbiblioteket (nb.no)",
      },
    ],
    thoughtExperiments: [
      {
        title: "Det hvite blikkets fangenskap",
        image: '/images/hooks/fanon-blikket.webp',
        description: "En liten fransk gutt på gaten peker på Fanon og roper til moren sin at han er redd for den svarte mannen.",
        takeaway: "Den svarte mannen får ikke lov til å eksistere som et vanlig menneskelig subjekt; han fanges og fastfryses som et fryktet, fremmedgjort objekt i den hvites blikk.",
      },
    ],
    receptionAndCritique:
      "Inspirerte frigjøringsbevegelser i Afrika, Asia og Black Power i USA. Kritisert av liberale pasifister for å forsvare nødvendigheten av revolusjonær motvold mot koloniherrene, men hans analyse av rasisme og traumer regnes i dag som uovertruffen.",
  },

  'achille-mbembe': {
    philosopherId: 'achille-mbembe',
    historicalContext:
      "Achille Mbembe (født 1957 i Kamerun), professor i historie og politisk filosofi ved University of the Witwatersrand i Johannesburg, Sør-Afrika. En av verdens ledende teoretikere innen postkolonialisme og global politikk; tildelt den prestisjetunge Holbergprisen i 2024 for sitt arbeid med rase, suverenitet og planetær framtid.",
    majorWorks: [
      {
        title: "Nekropolitikk (Necropolitics)",
        year: 2019,
        description: "Banebrytende politisk filosofi: Suverenitet handler i dag ikke bare om å styre liv (biopolitikk), men om makten til å diktere hvem som må dø og hvem som får leve.",
      },
      {
        title: "Kritikk av den svarte fornuft (Critique de la raison nègre)",
        year: 2013,
        description: "Historisk og filosofisk analyse av hvordan kapitalismen oppfant «den svarte» som en vare og en ting for profitt.",
      },
      {
        title: "Jordens brutalisering (Brutalisme)",
        year: 2020,
        description: "Analyse av hvordan grenser, overvåking og økologisk ødeleggelse forvandler planeten til en rå utvinningssone.",
      },
    ],
    thoughtExperiments: [
      {
        title: "Dødssoner og dødsverdener",
        image: '/images/hooks/achille-mbembe-dodssonene.webp',
        description: "Moderne grensemurer, interneringsleirer for flyktninger og okkuperte territorier der mennesker fratas juridiske rettigheter og holdes i en permanent tilstand mellom liv og død.",
        takeaway: "Makt i det 21. århundre utøves gjennom å skape zoner av organisert sårbarhet og langsom død.",
      },
    ],
    receptionAndCritique:
      "En sentral stemme for å forstå vår tids globale kriser, migrasjon og rasisme. Kritisert av enkelte tradisjonelle statsvitere for å være for dystopisk og for å tone ned nasjonalstaters evne til demokratisk inkludering.",
  },

  'anton-wilhelm-amo': {
    philosopherId: 'anton-wilhelm-amo',
    historicalContext:
      "Født ca. 1703 i Axim (i dagens Ghana). Ble som barn brakt til Amsterdam og gitt som «gave» til hertugen av Braunschweig-Wolfenbüttel i Tyskland. Hertugen sørget for at han fikk full universitetsutdannelse ved universitetene i Halle og Wittenberg. Amo ble den første personen med afrikansk opprinnelse som tok en doktorgrad i filosofi i Europa og underviste som professor i Halle og Jena under opplysningstiden. Etter økende rasisme i Tyskland på 1740-tallet valgte han å vende tilbake til sitt fedreland Ghana, hvor han tilbrakte sine siste år.",
    majorWorks: [
      {
        title: "Om sinnets apati (De Humanae Mentis Apatheia)",
        year: 1734,
        description: "En skarp opplysningstids-dissertasjon som korrigerer Descartes’ dualisme: Menneskesinnet kan ikke føle fysisk smerte; all sansning tilhører kroppen.",
      },
      {
        title: "Avhandling om maurernes rettigheter i Europa",
        year: 1729,
        description: "En tapt juridisk avhandling som undersøkte romerrettens syn på afrikaneres frihet og likeverd.",
      },
    ],
    thoughtExperiments: [
      {
        title: "Sinnets urørlighet (Apatheia)",
        image: '/images/hooks/anton-wilhelm-amo-sinnets-urorlighet.webp',
        description: "Når du stikker fingeren på en torn, er det den fysiske kroppen som skades og registrerer smerteimpulsen; selve den tenkende ånden (mens) forblir immateriell og upåvirket av fysiske kutt.",
        takeaway: "Forvekslingen mellom kropp og ånd skyldes uklar begrepsbruk; sjelen er en ren, aktiv fornuftskraft som aldri lider passivt.",
      },
    ],
    receptionAndCritique:
      "Et historisk bevis mot 1700-tallets gryende vitenskapelige rasisme (David Hume og Kant hevdet feilaktig at afrikanere manglet abstrakt fornuftsevne, uvitende om at Amo allerede underviste tyskere i logikk). Gjenoppdaget som en banebrytende tenker i afrikansk og europeisk opplysningstradisjon.",
  },

  'zara-yaqob': {
    philosopherId: 'zara-yaqob',
    historicalContext:
      "Zera Yacob (1599–1692), etiopisk filosof. Utdannet i tradisjonell koptisk teologi under kong Susenyos, som konverterte til katolisismen under påtrykk fra portugisiske jesuitter. Da kongen krevde at alle borgere skulle konvertere, nektet Yacob å underkaste seg blindt og ble truet på livet. Han flyktet opp i fjellene og levde i to år i en hemmelig grotte ved Takkaze-elven, hvor han viet seg til å granske religionene med fornuftens lys før han skrev sin selvbiografiske avhandling.",
    majorWorks: [
      {
        title: "Undersøkelsen (Hatäta)",
        year: 1667,
        description: "En rasjonalistisk filosofisk traktat skrevet på ge'ez – samtidig med Descartes’ Meditasjoner – som etablerer fornuften som den eneste pålitelige dommer.",
      },
    ],
    thoughtExperiments: [
      {
        title: "Grotten ved Takkaze-elven",
        image: '/images/hooks/zara-yaqob-grotten.webp',
        description: "Alene i mørket i hulen spurte Yacob: Kristne, jøder og muslimer hevder alle at deres bok er den eneste sanne og at de andre lyver. Hvordan kan en rettferdig Skaper dømme folk for å følge foreldrenes tro? Hvis Gud er god, må han ha gitt alle mennesker samme redskap for å finne sannheten: den medfødte fornuften (lebuna).",
        takeaway: "Enhver religiøs lov som strider mot fornuft og skaperverkets orden (f.eks. faste som ødelegger helsen eller sølibat som hindrer liv) er menneskeskapt løgn.",
      },
    ],
    receptionAndCritique:
      "Afrikas fremste opplysningsfilosof; formulerte uavhengig rasjonalistiske prinsipper om toleranse, fornuft og kvinners likeverd lenge før de franske opplysningsfilosofene. Lenge oversett av eurosentriske filosofihistorikere, men i dag hyllet som et bevis på at opplysningstenkning er et universelt menneskelig fenomen.",
  },

  ptahhotep: {
    philosopherId: 'ptahhotep',
    historicalContext:
      "Vesir (førsteminister) under farao Djedkare Isesi i det gamle Egypt under det 5. dynasti (ca. 2400 f.Kr.) under Det gamle riket. Som en aldrende statsmann ønsket han å overlevere sin livsvisdom til sin sønn for å sikre fred, stabilitet og rettferdighet i samfunnet. Hans skrift er en av de aller eldste bevarte filosofiske bøkene i menneskehetens historie.",
    majorWorks: [
      {
        title: "Ptahhoteps maksimer (Instruksjonene til Ptahhotep)",
        year: -2400,
        description: "37 etiske maksimer og leveregler om rettferdighet (Ma'at), ydmykhet, selvkontroll, ekteskapelig kjærlighet og kunsten å lytte.",
      },
    ],
    thoughtExperiments: [
      {
        title: "Kunnskapens kilde hos tjenestejenten",
        image: '/images/hooks/ptahhotep-tjenestekvinnene.webp',
        description: "«Vær ikke hovmodig over din lærdom; rådspør både den uvitende og den vise. For kunnskapens grenser kan aldri nås, og ingen håndverker mestrer sitt fag fullkomment.» Gode ord er sjeldnere enn edelstener, sier Ptahhotep, men de kan finnes hos tjenestekvinnene ved kvernsteinene.",
        takeaway: "Sann visdom krever radikal ydmykhet og vilje til å lytte oppmerksomt til alle stemmer i samfunnet.",
      },
      {
        title: "Ma'ats evige balanse",
        image: '/images/hooks/ptahhotep-maat.webp',
        description: "Løgn og maktmisbruk kan gi kortsiktig vinning, men urettferdighet skaper sprekker i universets orden som til slutt vil ramle sammen over overgriperen.",
        takeaway: "Rettferdighet, balanse og sannhet (Ma'at) er selve kosmos’ grunnstruktur og overlever alle tider.",
      },
    ],
    receptionAndCritique:
      "Grunnsteinen for Afrikas og Egypts eldgamle visdomstradisjon (Sebait). Kritisert av moderne egalitære tenkere for å forsvare det tradisjonelle egyptiske klassesamfunnet, men beundret for sin vektlegging av lytteevne, emosjonell kontroll og godhet overfor underordnede.",
  },

};
