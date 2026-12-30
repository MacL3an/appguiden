// GENERERAD FIL – ändra data/appguiden.json och kör: bun scripts/build-data.mjs
import type { Appguide } from "./types";

export const guide: Appguide = {
  "version": "0.7",
  "sprak": "sv",
  "uppdaterad": "2026-12-27",
  "webbplats": {
    "arbetsnamn": "Appguiden för föräldrar",
    "ingress": "Vilka appar kan du känna dig trygg med på ditt barns telefon? Vi graderar varje app med ett enkelt trafikljus och visar exakt hur vi har tänkt.",
    "malgrupp": "Föräldrar till barn i åldern 9–12 år"
  },
  "regelverk": {
    "introduktion": "Varje app får 0–3 poäng på tre frågor. Ju lägre summa, desto bättre. Vi sätter två betyg: ett för appen som den är när du installerar den, och ett för appen med de bästa inställningarna en förälder kan göra. Där kan det ingå att betala för en version utan reklam.",
    "kriterier": [
      {
        "id": "pengar",
        "namn": "Pengar",
        "fraga": "Hur tjänar appen pengar?",
        "skala": [
          {
            "poang": 0,
            "beskrivning": "Du betalar direkt för appen, eller så är den gratis utan reklam. Inget säljtryck"
          },
          {
            "poang": 1,
            "beskrivning": "Gratisversion med reklam, eller extra köp, vid sidan av huvudfunktionen"
          },
          {
            "poang": 2,
            "beskrivning": "Köp i appen driver intäkterna"
          },
          {
            "poang": 3,
            "beskrivning": "Säljer uppmärksamhet: mer tid ger mer pengar"
          }
        ],
        "forklaring": "Att betala direkt för en app, som engångsköp eller abonnemang, är en rimlig affärsmodell och ger inga poäng. Poäng ges när appen tjänar mer ju mer barnet använder den, eller när den försöker få barnet att göra köp i appen. Appar och spel som tar betalt direkt brukar inte heller ha beroendeframkallande mekanismer, eftersom de inte tjänar mer på att barnet fortsätter. Därför skulle klassiska tv-spel som man köper en gång, utan köp i spelet eller chatt med okända, i princip alltid få betyget grön."
      },
      {
        "id": "dragningskraft",
        "namn": "Dragningskraft",
        "fraga": "Är appen byggd för att vara svår att lägga ifrån sig?",
        "skala": [
          {
            "poang": 0,
            "beskrivning": "Inga krokar"
          },
          {
            "poang": 1,
            "beskrivning": "Milda knuffar"
          },
          {
            "poang": 2,
            "beskrivning": "Starka krokar, eller ett flöde bredvid huvudfunktionen"
          },
          {
            "poang": 3,
            "beskrivning": "Ett oändligt flöde är huvudfunktionen, eller öppet tillgängligt utan spärr"
          }
        ]
      },
      {
        "id": "exponering",
        "namn": "Exponering",
        "fraga": "Kan barnet möta okända eller skadligt innehåll?",
        "skala": [
          {
            "poang": 0,
            "beskrivning": "Stängt och utvalt innehåll"
          },
          {
            "poang": 1,
            "beskrivning": "Liten risk"
          },
          {
            "poang": 2,
            "beskrivning": "Verklig risk"
          },
          {
            "poang": 3,
            "beskrivning": "Öppet för okända eller för allt på nätet"
          }
        ]
      }
    ],
    "nivaer": [
      {
        "id": "gron",
        "namn": "Grön",
        "min": 0,
        "max": 2,
        "farg": "#2E9E5B",
        "betydelse": "Känns tryggt för de flesta barn."
      },
      {
        "id": "gul",
        "namn": "Gul",
        "min": 3,
        "max": 4,
        "farg": "#E5B700",
        "betydelse": "Går bra om du har lite koll."
      },
      {
        "id": "orange",
        "namn": "Orange",
        "min": 5,
        "max": 6,
        "farg": "#E8772E",
        "betydelse": "Kräver inställningar och en engagerad förälder."
      },
      {
        "id": "rod",
        "namn": "Röd",
        "min": 7,
        "max": 9,
        "farg": "#D13B3B",
        "betydelse": "Vi rekommenderar inte appen."
      }
    ],
    "regler": [
      "Inställningar i appen kan bara förbättra dragningskraft och exponering. Poängen för pengar kan bara bli bättre om du betalar för en version utan reklam.",
      "En inställning räknas bara om en förälder kan låsa den. Om barnet själv kan ändra den, eller koppla bort föräldern, räknas den inte.",
      "Tidsgränser förbättrar inte betyget. De begränsar användningen men ändrar inte appen.",
      "Om dragningskraften fortfarande är 3 med de bästa inställningarna är appen alltid röd.",
      "Appens egen åldersgräns visas bredvid betyget men påverkar inte poängen."
    ],
    "omBetygen": "Betygen är våra egna bedömningar, inte fakta från myndigheter. Appar ändras ofta, så vi visar när varje app senast kontrollerades."
  },
  "appar": [
    {
      "id": "tiktok",
      "namn": "TikTok",
      "kategori": "Sociala medier",
      "aldersgrans": "13 år",
      "kortBeskrivning": "Ett oändligt flöde av korta videor som väljs ut av en algoritm.",
      "betyg": {
        "somInstallerad": {
          "pengar": 3,
          "dragningskraft": 3,
          "exponering": 3,
          "summa": 9,
          "niva": "rod"
        },
        "medBastaInstallningar": {
          "pengar": 3,
          "dragningskraft": 3,
          "exponering": 3,
          "summa": 9,
          "niva": "rod"
        }
      },
      "detaljer": {
        "omAppen": "TikTok visar korta videor i ett flöde som aldrig tar slut. Appen lär sig snabbt vad som fångar just ditt barn och visar mer av det. Barnet kan också publicera egna videor och kommentera. Direktmeddelanden är inte tillgängliga för den som är under 16 år.",
        "affarsmodell": "TikTok är gratis och tjänar främst pengar på reklam. Ju längre barnet tittar, desto mer reklam kan visas.",
        "motivering": {
          "pengar": "Intäkterna bygger på uppmärksamhet: mer tid i appen ger mer pengar.",
          "dragningskraft": "Det oändliga flödet är själva appen. Det går att stänga av personliga rekommendationer, men då visas ett flöde med populära videor i stället.",
          "exponering": "Vem som helst kan publicera, och flödet kan leda barnet till olämpligt innehåll. Föräldern kan begränsa en del, men tonåringen kan koppla bort föräldern. Därför ger kontrollerna ingen bättre poäng."
        },
        "sammanfattning": "TikTok är röd även med bästa möjliga inställningar. EU-kommissionen bötfällde TikTok i december 2026 för appens beroendeframkallande design. TikTok har sagt att företaget ska överklaga.",
        "gorSaHar": [
          "Vi rekommenderar inte TikTok. Blockera appen och tiktok.com.",
          "Om barnet redan har TikTok: koppla ihop era konton med Familjekoppling.",
          "Stäng av personliga rekommendationer tillsammans.",
          "Sätt en tidsgräns i telefonen och håll TikTok utanför sovrummet."
        ],
        "dettaKvarstar": "Flödet finns kvar, och tonåringen kan koppla bort ditt konto. En tidsgräns minskar tiden men ändrar inte hur appen fungerar.",
        "lasNerAppen": "1. Blockera TikTok i Skärmtid (iPhone) eller Family Link (Android), och blockera tiktok.com i webbläsaren.\n\nOm barnet redan har TikTok:\n2. Kontrollera att den riktiga åldern är angiven i kontot.\n3. Skapa ett eget TikTok-konto och koppla ihop det med barnets genom Familjekoppling.\n4. Slå på begränsat läge och gör kontot privat.\n5. Begränsa kommentarer och stäng av sökfunktionen om du vill.\n6. Filtrera bort ord och ämnen som barnet inte ska se.\n7. Ställ in skärmtid och tider då appen ska vara stängd.\n8. Stäng av personliga rekommendationer i barnets app.\n\nDet här går inte att låsa: själva flödet och valet av personliga rekommendationer. Barnet kan också koppla bort dig. Enligt TikTok får du då ett meddelande, och inställningarna ligger kvar i 48 timmar. Den enda säkra spärren är att blockera appen.",
        "problematiskaFunktioner": [
          {
            "namn": "För dig-flödet",
            "beskrivning": "Ett flöde utan slut som anpassas efter vad barnet stannar kvar vid. Det finns ingen naturlig punkt där det är dags att sluta."
          },
          {
            "namn": "Automatisk uppspelning",
            "beskrivning": "Nästa video startar direkt, så barnet behöver aldrig välja att fortsätta. EU-kommissionen har pekat ut både detta och det oändliga flödet som beroendeframkallande."
          },
          {
            "namn": "Korta videor",
            "beskrivning": "Varje video är så kort att det alltid känns som att man hinner med en till."
          },
          {
            "namn": "Gillamarkeringar och följare",
            "beskrivning": "Siffrorna är synliga och kan göra att barnet mäter sitt eget värde i dem."
          },
          {
            "namn": "Trender och utmaningar",
            "beskrivning": "Det som är populärt sprids snabbt. Det mesta är ofarligt, men en del kan vara farligt eller elakt att härma."
          },
          {
            "namn": "Offentligt konto",
            "beskrivning": "Konton för 13–15-åringar är privata från början, men barnet kan själv göra kontot offentligt om föräldern inte har låst det."
          }
        ]
      },
      "kallor": [
        {
          "titel": "EU bötfäller TikTok 1,91 miljarder euro (Brussels Times)",
          "url": "https://www.brusselstimes.com/2455289/eu-fines-tiktok-e1-91b-citing-addictive-design-harms-for-minors"
        },
        {
          "titel": "EU-kommissionen om TikToks design",
          "url": "https://digital-strategy.ec.europa.eu/sv/news/commission-preliminarily-finds-tiktoks-addictive-design-breach-digital-services-act"
        },
        {
          "titel": "TikTok om Familjekoppling",
          "url": "https://www.tiktok.com/support/faq_detail?id=7543604781667867142&lang=sv"
        },
        {
          "titel": "TikTok om personliga rekommendationer",
          "url": "https://support.tiktok.com/en/account-and-privacy/account-privacy-settings/managing-personalization-on-tiktok"
        },
        {
          "titel": "TikTok om inställningar för användare under 18",
          "url": "https://support.tiktok.com/en/account-and-privacy/account-privacy-settings/privacy-and-safety-settings-for-users-under-age-18"
        },
        {
          "titel": "Test av TikToks föräldrakontroller (Fortune, 2025)",
          "url": "https://fortune.com/well/2025/03/13/will-tiktoks-new-parental-controls-work/"
        }
      ],
      "granskning": {
        "status": "kallkontrollerad",
        "senastKontrollerad": "2026-12-27"
      },
      "logga": "/__l5e/assets-v1/5175629b-4160-4fe0-ab9d-da8409b29547/tiktok.png"
    },
    {
      "id": "instagram",
      "namn": "Instagram",
      "kategori": "Sociala medier",
      "aldersgrans": "13 år",
      "kortBeskrivning": "Bilder, videor och meddelanden, med ett flöde av rekommenderade klipp.",
      "betyg": {
        "somInstallerad": {
          "pengar": 3,
          "dragningskraft": 3,
          "exponering": 2,
          "summa": 8,
          "niva": "rod"
        },
        "medBastaInstallningar": {
          "pengar": 3,
          "dragningskraft": 3,
          "exponering": 2,
          "summa": 8,
          "niva": "rod"
        }
      },
      "detaljer": {
        "omAppen": "På Instagram delar man bilder och videor, följer vänner och kända personer och skickar meddelanden. En stor del av appen är Reels, korta videor som väljs ut av en algoritm.",
        "affarsmodell": "Instagram ägs av Meta. Appen är gratis och tjänar pengar på reklam som riktas till användarna.",
        "motivering": {
          "pengar": "Intäkterna bygger på reklam och därmed på att barnet stannar kvar.",
          "dragningskraft": "Flödet och Reels har inget naturligt slut. Vi har inte hittat något sätt för föräldrar i Sverige att stänga av dem.",
          "exponering": "Tonårskonton har skydd från start, och den som är under 16 behöver en förälders tillåtelse för att lätta på dem. Vanlig vägledning kan tonåringen avsluta själv. Vi har inte kunnat bekräfta vad den extra vägledningen i EU låser, så den ger ingen bättre poäng ännu."
        },
        "sammanfattning": "Skydden för tonåringar är bättre än hos många andra, men det beroendeframkallande flödet finns kvar. Därför är Instagram röd.",
        "gorSaHar": [
          "Vi rekommenderar inte Instagram. Blockera appen och instagram.com.",
          "Om barnet redan har Instagram: kontrollera att rätt födelseår är angivet, så att kontot får skydden för unga.",
          "Slå på vägledning i Familjecenter. Välj den extra vägledning som bara föräldrar kan ta bort, om den erbjuds.",
          "Välj ”Begränsat innehåll”.",
          "Sätt en tidsgräns i telefonen."
        ],
        "dettaKvarstar": "Reels och det rekommenderade flödet finns kvar. Jämförelse och social press går inte att ställa in bort.",
        "lasNerAppen": "1. Blockera Instagram i Skärmtid (iPhone) eller Family Link (Android), och blockera instagram.com i webbläsaren.\n\nOm barnet redan har Instagram:\n2. Kontrollera födelseåret, så att kontot får skydden för unga.\n3. Öppna Familjecenter i Instagram på din telefon och bjud in barnet till vägledning.\n4. Välj den extra vägledning som bara föräldrar kan ta bort, om den erbjuds. Den finns i EU.\n5. Välj ”Begränsat innehåll”.\n6. Kontrollera att kontot är privat och att bara personer som barnet följer kan skicka meddelanden.\n7. Ställ in en daglig tidsgräns och ett viloläge på natten.\n\nDet här går inte att låsa: Reels och Utforska går inte att stänga av. Vanlig vägledning kan barnet avsluta själv, men du får ett meddelande.",
        "problematiskaFunktioner": [
          {
            "namn": "Reels",
            "beskrivning": "Ett flöde av korta videor utan slut, liknande TikTok. Vi har inte hittat något sätt för föräldrar i Sverige att stänga av det."
          },
          {
            "namn": "Utforska",
            "beskrivning": "En sida med rekommenderat innehåll från konton som barnet inte följer."
          },
          {
            "namn": "Gillamarkeringar och följare",
            "beskrivning": "Gör popularitet mätbar och lätt att jämföra."
          },
          {
            "namn": "Tillrättalagda bilder",
            "beskrivning": "Barnet ser andras bästa stunder och redigerade utseenden, vilket kan påverka självkänslan."
          },
          {
            "namn": "Stories",
            "beskrivning": "Inlägg som försvinner efter ett dygn. De kan skapa stress över att missa något, och barnet kan se när andra umgås utan det."
          },
          {
            "namn": "Direktmeddelanden",
            "beskrivning": "Tonårskonton begränsar vilka som kan skriva till barnet, men skyddet förutsätter att rätt ålder är angiven."
          }
        ]
      },
      "kallor": [
        {
          "titel": "Metas Family Center om Instagram",
          "url": "https://familycenter.meta.com/our-products/instagram"
        },
        {
          "titel": "Meta om tonårskonton, april 2026",
          "url": "https://about.fb.com/news/2026/04/instagram-expands-teen-accounts-inspired-by-13-content-ratings/"
        },
        {
          "titel": "Instagram om tonårskonton",
          "url": "https://help.instagram.com/995996839195964"
        },
        {
          "titel": "Instagram om begränsat innehåll",
          "url": "https://help.instagram.com/1809725022975458/?locale=sv_SE"
        },
        {
          "titel": "Meta om vägledning",
          "url": "https://familycenter.meta.com/supervision/"
        },
        {
          "titel": "Instagram om extra vägledning i EU",
          "url": "https://help.instagram.com/252324384605131"
        }
      ],
      "granskning": {
        "status": "kallkontrollerad",
        "senastKontrollerad": "2026-12-27"
      },
      "logga": "/__l5e/assets-v1/2a761682-3d10-4fc7-a492-dc0afb05ba61/instagram.png"
    },
    {
      "id": "snapchat",
      "namn": "Snapchat",
      "kategori": "Meddelanden och sociala medier",
      "aldersgrans": "13 år",
      "kortBeskrivning": "Bilder och meddelanden som försvinner, med dagliga ”streaks” och ett videoflöde.",
      "betyg": {
        "somInstallerad": {
          "pengar": 3,
          "dragningskraft": 2,
          "exponering": 2,
          "summa": 7,
          "niva": "rod"
        },
        "medBastaInstallningar": {
          "pengar": 3,
          "dragningskraft": 2,
          "exponering": 2,
          "summa": 7,
          "niva": "rod"
        }
      },
      "detaljer": {
        "omAppen": "Snapchat används mest för att skicka bilder och meddelanden som försvinner efter att de har visats. Appen har också korta videor (Spotlight), innehåll från kända profiler och medier, en karta och en AI-chattbot. En streak räknar hur många dagar i rad två vänner har skickat snaps till varandra.",
        "affarsmodell": "Snapchat är gratis. Omkring 80 procent av intäkterna kommer från reklam och resten främst från abonnemang.",
        "motivering": {
          "pengar": "Merparten av intäkterna kommer från reklam, så mer tid i appen lönar sig.",
          "dragningskraft": "Streaks skapar press att öppna appen varje dag, kartan visar vad vännerna gör och ett videoflöde ligger bredvid chattarna. Vi har inte hittat något sätt för föräldrar att stänga av dem.",
          "exponering": "Användare under 18 kan bara kontaktas av vänner de har godkänt eller personer i telefonboken. Men åldern anges av barnet självt, och polisen nämner Snapchat som en vanlig första kontaktväg när gäng rekryterar unga."
        },
        "sammanfattning": "Snapchat liknar en vanlig meddelandeapp men är byggd för att barnet ska komma tillbaka varje dag. Föräldrar kan se en del, men styra ganska lite.",
        "gorSaHar": [
          "Vi rekommenderar inte Snapchat. Blockera appen.",
          "Om barnet redan har Snapchat: ange barnets riktiga födelseår, annars kan skydden för unga utebli.",
          "Koppla ihop era konton i Family Center.",
          "Begränsa känsligt innehåll och stäng av svaren från My AI.",
          "Kom överens om att bara godkänna personer som barnet känner i verkligheten.",
          "Sätt en tidsgräns i telefonen."
        ],
        "dettaKvarstar": "Streaks, Spotlight och kartan finns kvar. Föräldrar kan se vilka barnet har kontakt med men inte vad som skrivs.",
        "lasNerAppen": "1. Blockera Snapchat i Skärmtid (iPhone) eller Family Link (Android).\n\nOm barnet redan har Snapchat:\n2. Kontrollera att barnets riktiga födelseår står i Snapchat. Det styr vilka skydd som gäller.\n3. Installera Snapchat på din egen telefon och bli vän med barnet i appen.\n4. Öppna Family Center i din app och bjud in barnet. Barnet måste godkänna inbjudan.\n5. Slå på begränsningen av känsligt innehåll i Family Center.\n6. Stäng av svaren från My AI i Family Center.\n7. Gå igenom vänlistan tillsammans och ta bort alla som barnet inte känner.\n8. Öppna kartan på barnets telefon och slå på spökläge, så att ingen ser var barnet är. Barnet kan stänga av det igen.\n9. Sätt en tidsgräns i telefonen med Skärmtid (iPhone) eller Family Link (Android).\n\nDet här går inte att låsa: vi har inte hittat någon spärr för streaks, Spotlight eller kartan. Vill du vara säker på att slippa dem behöver du blockera hela appen.",
        "problematiskaFunktioner": [
          {
            "namn": "Kartan (Snap Map)",
            "beskrivning": "Visar var vänner är, om de delar sin plats. Barnet kan se att andra umgås utan det, vilket kan ge en känsla av utanförskap. Platsdelning är avstängd från början för tonåringar, men trycket från vänner att slå på den kan vara stort."
          },
          {
            "namn": "Streaks",
            "beskrivning": "Räknar hur många dagar i rad två vänner har skickat snaps. Det kan kännas som att vänskapen står på spel om man missar en dag."
          },
          {
            "namn": "Bästa vänner",
            "beskrivning": "Appen räknar ut vilka vänner barnet har mest kontakt med. Betalversionen har även haft en funktion som visar hur nära man står en vän, som planeter runt en sol. Den stängdes av som standard 2024 efter kritik om att den skapade oro hos tonåringar."
          },
          {
            "namn": "Meddelanden som försvinner",
            "beskrivning": "Det blir svårare för barnet att visa vad som har hänt vid mobbning eller kontakt med främlingar. Mottagaren kan ändå ta en skärmbild, så inget är säkert borta."
          },
          {
            "namn": "Skönhetsfilter",
            "beskrivning": "Filter som ändrar ansiktet kan påverka hur barnet ser på sitt eget utseende. Enligt NPR i oktober 2026 begränsar Snapchat dem inte för tonåringar."
          },
          {
            "namn": "Spotlight",
            "beskrivning": "Ett flöde med korta videor, liknande TikTok, bredvid chattarna."
          },
          {
            "namn": "My AI",
            "beskrivning": "En chattbot bland vännernas chattar. Föräldrar kan stänga av svaren."
          }
        ]
      },
      "kallor": [
        {
          "titel": "Snapchats hjälpsida om Family Center",
          "url": "https://help.snapchat.com/hc/en-us/articles/7121384944788"
        },
        {
          "titel": "Snapchats skydd för tonåringar",
          "url": "https://parents.snapchat.com/safeguards-for-teens"
        },
        {
          "titel": "Så fungerar streaks",
          "url": "https://help.snapchat.com/hc/en-us/articles/7012394193684"
        },
        {
          "titel": "Snaps intäkter tredje kvartalet 2026",
          "url": "https://ppc.land/snap-ad-revenue-gains-4-as-subscriptions-supply-74-of-q3-growth/"
        },
        {
          "titel": "Polisen om gängrekrytering",
          "url": "https://polisen.se/gangrekrytering"
        },
        {
          "titel": "EU-kommissionens granskning",
          "url": "https://digital-strategy.ec.europa.eu/en/news/commission-investigates-snapchats-compliance-child-protection-rules-under-digital-services-act"
        },
        {
          "titel": "Studie om social övervakning på Snapchat och psykisk hälsa (Cyberpsychology)",
          "url": "https://cyberpsychology.eu/article/view/33170"
        },
        {
          "titel": "Snapchat stänger av vänrankning som standard (TechCrunch, 2024)",
          "url": "https://techcrunch.com/2024/04/05/snapchat-turns-off-controversial-solar-system-feature-by-default-after-bad-press"
        },
        {
          "titel": "Skönhetsfilter och tonåringar (NPR, oktober 2026)",
          "url": "https://www.npr.org/2026/10/25/nx-s1-6011190/meta-facebook-settlement-beauty-filters-ai"
        }
      ],
      "granskning": {
        "status": "kallkontrollerad",
        "senastKontrollerad": "2026-12-27"
      },
      "logga": "/__l5e/assets-v1/98d50ec6-b942-424d-aad8-5a9f16085f02/snapchat.png"
    },
    {
      "id": "youtube",
      "namn": "YouTube",
      "kategori": "Video",
      "aldersgrans": "13 år för eget konto; yngre barn behöver ett övervakat konto",
      "kortBeskrivning": "Världens största videotjänst, med allt från skolhjälp till ändlösa korta klipp.",
      "betyg": {
        "somInstallerad": {
          "pengar": 3,
          "dragningskraft": 3,
          "exponering": 2,
          "summa": 8,
          "niva": "rod"
        },
        "medBastaInstallningar": {
          "pengar": 1,
          "dragningskraft": 2,
          "exponering": 1,
          "summa": 4,
          "niva": "gul"
        }
      },
      "detaljer": {
        "omAppen": "På YouTube finns videor om nästan allt. Mycket är lärorikt och roligt, men appen föreslår hela tiden nya videor. Shorts är ett flöde av korta klipp som liknar TikTok.",
        "affarsmodell": "YouTube ägs av Google. Gratisversionen tjänar pengar på reklam. Det finns också ett betalt abonnemang utan de flesta annonser.",
        "motivering": {
          "pengar": "Reklam är grunden i gratisversionen, så längre tittartid ger högre intäkter. Med YouTube Premium för familjen slipper barnet YouTubes annonser, men reklam och sponsring inuti videorna finns kvar.",
          "dragningskraft": "Shorts är ett oändligt flöde. För barn under 13 kan en förälder sätta gränsen till noll. Enstaka Shorts kan ändå synas i sökningar och på startsidan, och vanliga rekommendationer finns kvar.",
          "exponering": "Vem som helst kan ladda upp videor. Ett övervakat konto filtrerar en del av det olämpliga innehållet."
        },
        "sammanfattning": "YouTube är ett gränsfall. Appen kan bli gul om du betalar för YouTube Premium för familjen, stänger flödet med Shorts och även blockerar YouTube i webbläsaren. Utan Premium blir den orange.",
        "gorSaHar": [
          "Skapa ett övervakat konto till barnet.",
          "Skaffa YouTube Premium för familjen, så slipper barnet YouTubes annonser.",
          "Välj innehållsnivån Äldre barn för 9–12 år.",
          "Sätt gränsen för Shorts till noll minuter.",
          "Lås automatisk uppspelning.",
          "Blockera youtube.com i webbläsaren."
        ],
        "dettaKvarstar": "Appen fortsätter att föreslå nya videor, enstaka Shorts kan dyka upp och reklamen finns kvar i gratisversionen. Även med Premium finns reklam och sponsring inuti videorna kvar.",
        "lasNerAppen": "1. Skapa ett Google-konto till barnet i Family Link, med rätt födelsedatum.\n2. Öppna YouTube på din telefon och gå till Familjecenter. Välj barnet.\n3. Välj innehållsnivån ”Äldre barn” för 9–12 år.\n4. Öppna Tidshantering och sätt den dagliga gränsen för Shorts till noll minuter.\n5. Slå på ”Inaktivera automatisk uppspelning och automatisk scrollning”.\n6. Blockera youtube.com i barnets webbläsare, annars går Shorts att nå den vägen.\n7. Kontrollera på barnets telefon att det är inloggat på rätt konto och att Shorts-flödet är stängt.\n8. Skaffa YouTube Premium för familjen och kontrollera att annonserna är borta på barnets konto.\n\nGäller barn under 13 år. En tonåring kan själv avsluta övervakningen.",
        "problematiskaFunktioner": [
          {
            "namn": "Shorts",
            "beskrivning": "Ett flöde av korta klipp utan slut. För barn under 13 kan föräldern sätta gränsen till noll, men enstaka klipp kan ändå synas i sökningar och på startsidan."
          },
          {
            "namn": "Automatisk uppspelning",
            "beskrivning": "Nästa video startar av sig själv. Föräldern kan låsa funktionen för övervakade konton."
          },
          {
            "namn": "Rekommendationer",
            "beskrivning": "Startsidan och förslagen bredvid videon lockar vidare till nästa. De går inte att stänga av helt för barnet."
          },
          {
            "namn": "Reklam och dold marknadsföring",
            "beskrivning": "Utöver vanliga annonser gör många profiler reklam i sina egna videor. Det kan vara svårt för barn att skilja den från resten."
          },
          {
            "namn": "Starka band till profiler",
            "beskrivning": "Barnet kan uppleva en youtubare som en vän och påverkas mycket av vad personen säger och säljer."
          }
        ]
      },
      "kallor": [
        {
          "titel": "YouTube om barnkonton och Premium för familjen",
          "url": "https://support.google.com/youtubekids/answer/10315824?hl=sv"
        },
        {
          "titel": "YouTubes hjälpsida om föräldrakontroller",
          "url": "https://support.google.com/youtube/answer/13877231"
        },
        {
          "titel": "YouTube om nya kontroller för tonåringar",
          "url": "https://blog.youtube/news-and-events/updates-youtube-supervised-accounts-teens/?utm_id=teens"
        },
        {
          "titel": "Shorts kan sättas till noll minuter (Social Media Today)",
          "url": "https://www.socialmediatoday.com/news/youtube-adds-enhanced-parental-controls-offers-tips-to-families/818020/"
        },
        {
          "titel": "YouTube om Shorts-gränsen i Europa",
          "url": "https://blog.youtube/news-and-events/new-youtube-shorts-parental-controls-europe/"
        },
        {
          "titel": "Common Sense Media om YouTubes föräldrakontroller",
          "url": "https://www.commonsensemedia.org/articles/parents-ultimate-guide-how-to-set-parent-controls-on-youtube"
        },
        {
          "titel": "Avsluta övervakning för tonåringar",
          "url": "https://support.google.com/youtube/answer/15253498?hl=sv"
        }
      ],
      "granskning": {
        "status": "kallkontrollerad",
        "senastKontrollerad": "2026-12-27"
      },
      "logga": "/__l5e/assets-v1/dfd5d754-f310-4d06-b928-c00f3383bd49/youtube.png"
    },
    {
      "id": "youtube-kids",
      "namn": "YouTube Kids",
      "kategori": "Video",
      "aldersgrans": "Ingen nedre gräns; gjord för barn under 13 år",
      "kortBeskrivning": "En barnversion av YouTube där föräldern kan välja exakt vad som får visas.",
      "betyg": {
        "somInstallerad": {
          "pengar": 3,
          "dragningskraft": 2,
          "exponering": 1,
          "summa": 6,
          "niva": "orange"
        },
        "medBastaInstallningar": {
          "pengar": 1,
          "dragningskraft": 1,
          "exponering": 0,
          "summa": 2,
          "niva": "gron"
        }
      },
      "detaljer": {
        "omAppen": "YouTube Kids är en egen app med videor som ska passa barn. Föräldern skapar en profil och väljer innehållsnivå. Det strängaste läget visar bara sådant som föräldern själv har godkänt.",
        "affarsmodell": "Appen är gratis och tjänar pengar på reklam. Den ägs av Google.",
        "motivering": {
          "pengar": "Appen visar ett begränsat antal granskade annonser. De går inte att klicka på. Med YouTube Premium försvinner de, men videor som i sig är reklam kan finnas kvar.",
          "dragningskraft": "Appen föreslår nya videor. När du godkänner innehållet själv försvinner sökningen, och förslagen kommer bara från det du har godkänt.",
          "exponering": "Filtren är automatiska och kan missa olämpliga videor. Med endast godkänt innehåll bestämmer föräldern vad som visas."
        },
        "sammanfattning": "Ett bättre val än vanliga YouTube för yngre barn, särskilt om du själv väljer kanalerna. Appen kan bli grön om du dessutom betalar för YouTube Premium. Utan Premium blir den gul.",
        "gorSaHar": [
          "Välj ”Godkänn innehållet själv”.",
          "Välj ut kanaler och videor tillsammans.",
          "Skaffa YouTube Premium och aktivera det i YouTube Kids, så försvinner annonserna.",
          "Lås automatisk uppspelning.",
          "Byt ut multiplikationstalet mot en egen kod."
        ],
        "dettaKvarstar": "Reklamen finns kvar i gratisversionen. Med Premium kan det fortfarande finnas videor som i sig är reklam.",
        "lasNerAppen": "1. Öppna YouTube Kids på barnets telefon och gå till föräldrainställningarna.\n2. Byt till en egen kod. Standardspärren är ett multiplikationstal, som många 9–12-åringar klarar.\n3. Öppna barnets profil och välj ”Godkänn innehållet själv”. Det kan också heta ”Endast godkänt innehåll”.\n4. Välj de kanaler och videor som barnet får se.\n5. Öppna Familjecenter i YouTube och slå på ”Inaktivera automatisk uppspelning”, så att barnet inte kan slå på den igen.\n6. Blockera den vanliga YouTube-appen och youtube.com om barnet bara ska använda YouTube Kids.\n7. Har du YouTube Premium: aktivera det med ditt eget Google-konto i YouTube Kids på barnets telefon. Det måste göras på varje enhet."
      },
      "kallor": [
        {
          "titel": "YouTube Premium i YouTube Kids",
          "url": "https://support.google.com/youtubekids/answer/7030712?hl=sv"
        },
        {
          "titel": "YouTube Kids information till föräldrar",
          "url": "https://www.youtube.com/intl/ALL_in/kids/parent-resources/"
        },
        {
          "titel": "Innehåll och reklam i YouTube Kids",
          "url": "https://support.google.com/youtubekids/answer/6130561?hl=sv"
        },
        {
          "titel": "Föräldrainställningar i YouTube Kids",
          "url": "https://support.google.com/youtubekids/answer/6172308?hl=sv"
        },
        {
          "titel": "Automatisk uppspelning i YouTube Kids",
          "url": "https://support.google.com/youtubekids/answer/7348846?hl=sv"
        }
      ],
      "granskning": {
        "status": "kallkontrollerad",
        "senastKontrollerad": "2026-12-27"
      },
      "logga": "/__l5e/assets-v1/229504ff-5310-4691-ada2-7b4e869d99a0/youtube-kids.png"
    },
    {
      "id": "webblasare",
      "namn": "Webbläsare",
      "kategori": "Verktyg",
      "aldersgrans": "Ingen",
      "kortBeskrivning": "Dörren till hela internet, och en väg runt många av de andra spärrarna.",
      "betyg": {
        "somInstallerad": {
          "pengar": 1,
          "dragningskraft": 3,
          "exponering": 3,
          "summa": 7,
          "niva": "rod"
        },
        "medBastaInstallningar": {
          "pengar": 1,
          "dragningskraft": 1,
          "exponering": 1,
          "summa": 3,
          "niva": "gul"
        }
      },
      "detaljer": {
        "omAppen": "En webbläsare finns redan i telefonen när du köper den. Den behövs för skola och information, men ger också tillgång till allt på nätet. Många appar som du har blockerat går att öppna som webbplatser i stället.",
        "affarsmodell": "Webbläsaren är gratis. Företagen bakom tjänar främst pengar på sökreklam och avtal med sökmotorer. Själva webbläsaren visar normalt ingen egen reklam.",
        "motivering": {
          "pengar": "Reklamintäkterna finns runt webbläsaren men styr inte själva verktyget.",
          "dragningskraft": "Utan spärrar går det att öppna TikTok och andra oändliga flöden. Med Skärmtid eller Family Link kan du tillåta bara de webbplatser du har godkänt.",
          "exponering": "Utan spärrar finns ingen gräns för vad barnet kan hitta. Med bara godkända webbplatser är risken liten. Ett filter stoppar mycket men inte allt."
        },
        "sammanfattning": "En webbläsare utan spärrar är en av de största riskerna i telefonen. Om barnet bara kan öppna webbplatser som du har godkänt blir den gul. Med enbart ett filter blir den orange.",
        "gorSaHar": [
          "Tillåt bara godkända webbplatser.",
          "Använd annars filtret för vuxeninnehåll och blockera enskilda webbplatser.",
          "Blockera alla webbläsare utom den som omfattas av filtret.",
          "Lägg gärna till NextDNS som ett extra skydd."
        ],
        "dettaKvarstar": "Inget filter är heltäckande. Ett DNS-filter kan ofta stängas av på telefonen, så använd det tillsammans med telefonens egna spärrar.",
        "lasNerAppen": "iPhone (iOS 27)\n1. Öppna Inställningar > Familj och välj barnet.\n2. Gå till Appar och webbplatser > Begränsningar och tryck på Filtrering under Webbplatser.\n3. Välj ”Endast godkända webbplatser” (säkrast) eller ”Begränsa webbplatser för vuxna”.\n4. Blockera andra webbläsare än den som följer med telefonen.\n\nAndroid\n1. Öppna Family Link och välj barnet.\n2. Gå till Kontroller och öppna inställningarna för webben.\n3. Välj ”Tillåt endast godkända webbplatser” (säkrast) eller ”Försök blockera webbplatser med explicit innehåll”.\n4. Lägg till webbplatser som ska vara blockerade, till exempel tiktok.com och youtube.com.\n5. Blockera andra webbläsare under Skärmtid > Tidsgränser > Appgränser.\n\nExtra skydd: lägg till NextDNS. Se sidan ”Lås ner telefonen”."
      },
      "kallor": [
        {
          "titel": "Apple om barnets begränsningar",
          "url": "https://support.apple.com/sv-se/105121"
        },
        {
          "titel": "Google om webbfilter för barn",
          "url": "https://support.google.com/families/answer/7087030?hl=sv"
        },
        {
          "titel": "NextDNS",
          "url": "https://nextdns.io/"
        }
      ],
      "granskning": {
        "status": "kallkontrollerad",
        "senastKontrollerad": "2026-12-27"
      },
      "logga": "/__l5e/assets-v1/009041d9-9000-49a8-88af-08b5ba901425/webblasare.png"
    },
    {
      "id": "discord",
      "namn": "Discord",
      "kategori": "Meddelanden och grupper",
      "aldersgrans": "13 år",
      "kortBeskrivning": "Chatt, röst och video i grupper, populärt bland dem som spelar.",
      "betyg": {
        "somInstallerad": {
          "pengar": 1,
          "dragningskraft": 1,
          "exponering": 3,
          "summa": 5,
          "niva": "orange"
        },
        "medBastaInstallningar": {
          "pengar": 1,
          "dragningskraft": 1,
          "exponering": 3,
          "summa": 5,
          "niva": "orange"
        }
      },
      "detaljer": {
        "omAppen": "Discord består av grupper som kallas servrar. En server kan vara fem klasskamrater eller tusentals okända. Man skriver, pratar och delar skärm, ofta medan man spelar.",
        "affarsmodell": "Grundversionen är gratis. Discord säljer abonnemanget Nitro och digitala föremål i en butik, och visar sponsrade uppdrag.",
        "motivering": {
          "pengar": "Abonnemang är en viktig inkomst, vilket är bra. Poängen kommer av sponsrade uppdrag och köp vid sidan av.",
          "dragningskraft": "Discord är uppbyggt kring samtal, inte kring ett oändligt flöde som väljs ut av en algoritm. Notiser, olästa meddelanden och sponsrade uppdrag med belöningar är milda knuffar.",
          "exponering": "På öppna servrar möter barnet okända människor. Föräldrar kan styra vissa inställningar, men tonåringen kan när som helst koppla bort föräldern. Därför ger kontrollerna ingen bättre poäng."
        },
        "sammanfattning": "Discord med några kända vänner är något helt annat än Discord på öppna servrar. Appen skiljer inte tydligt på dem.",
        "gorSaHar": [
          "Ange barnets riktiga ålder.",
          "Koppla ihop era konton i Family Center.",
          "Begränsa vem som kan skicka direktmeddelanden.",
          "Gå igenom servrarna tillsammans."
        ],
        "dettaKvarstar": "Du kan inte läsa meddelanden, ta bort barnet från en server eller hindra att barnet kopplar bort dig. Du får e-post om det händer.",
        "lasNerAppen": "1. Kontrollera att kontot har barnets riktiga ålder, så att tonårsskydden gäller.\n2. Öppna Family Center i Discord på båda telefonerna och koppla ihop kontona.\n3. Begränsa vem som får skicka direktmeddelanden till barnet.\n4. Slå på filtret för känsligt innehåll.\n5. Gå igenom serverlistan tillsammans och lämna servrar med okända.\n6. Kom överens om att barnet frågar innan det går med i en ny server.\n\nDet här går inte att låsa: barnet kan själv koppla bort dig i Family Center och gå med i nya servrar. Den enda säkra spärren är att blockera appen."
      },
      "kallor": [
        {
          "titel": "Discords ålderskontroll (TechCrunch)",
          "url": "https://techcrunch.com/2026/02/09/discord-to-roll-out-age-verification-next-month-for-full-access-to-its-platform/"
        },
        {
          "titel": "Discord om säkerhet för tonåringar, september 2026",
          "url": "https://discord.com/blog/safer-for-teens-same-discord-for-adults"
        },
        {
          "titel": "Discord om Family Center",
          "url": "https://discord.com/safety/family-center-is-getting-an-update"
        },
        {
          "titel": "Discords villkor",
          "url": "https://discord.com/terms"
        }
      ],
      "granskning": {
        "status": "kallkontrollerad",
        "senastKontrollerad": "2026-12-27"
      },
      "logga": "/__l5e/assets-v1/d5552f31-5f32-4a69-bfd1-ae66ed810a3a/discord.png"
    },
    {
      "id": "roblox",
      "namn": "Roblox",
      "kategori": "Spel",
      "aldersgrans": "Barnkonton från 5 år; fler funktioner med stigande ålder",
      "kortBeskrivning": "En plattform med miljontals spel som är gjorda av användarna själva.",
      "betyg": {
        "somInstallerad": {
          "pengar": 2,
          "dragningskraft": 2,
          "exponering": 2,
          "summa": 6,
          "niva": "orange"
        },
        "medBastaInstallningar": {
          "pengar": 2,
          "dragningskraft": 2,
          "exponering": 1,
          "summa": 5,
          "niva": "orange"
        }
      },
      "detaljer": {
        "omAppen": "Roblox är inte ett spel utan en plattform med miljontals. Vissa är kreativa och roliga, andra är mest gjorda för att barnet ska spendera pengar. Man spelar ofta med andra, och det går att chatta efter en ålderskontroll.",
        "affarsmodell": "Roblox är gratis att börja med. Intäkterna kommer bland annat från Robux, en valuta som köps för riktiga pengar, samt abonnemang och reklam. Viss reklam får visas även för barn under 13 år.",
        "motivering": {
          "pengar": "Köp i spelen är en central del av affärsmodellen.",
          "dragningskraft": "Spelskapare får färdiga verktyg för dagliga belöningar, och nya spel föreslås hela tiden. Vi har inte hittat någon avstängning för det.",
          "exponering": "Barn på 9–12 år kan som standard chatta med närliggande åldersgrupper, upp till 15 år. Ålderskontrollen gör ibland fel. Föräldern kan stänga av chatten och blockera spel."
        },
        "sammanfattning": "Roblox kan vara kreativt och socialt, men kräver en engagerad förälder. Norska Medietilsynet har pekat på ett massivt köptryck i de spel som myndigheten granskade.",
        "gorSaHar": [
          "Koppla ditt konto till barnets och kontrollera att åldern stämmer.",
          "Stäng av chatten.",
          "Gå igenom och välj spel tillsammans.",
          "Sätt gränser för tid och pengar.",
          "Undvik presentkort, eftersom de inte omfattas av utgiftsgränsen."
        ],
        "dettaKvarstar": "Belöningar, tidsbegränsade erbjudanden och köp av slumpmässigt innehåll finns kvar i många spel. För 13–15-åringar har föräldrar färre kontroller.",
        "lasNerAppen": "1. Skapa ett eget Roblox-konto och koppla det till barnets som förälder.\n2. Kontrollera att barnets ålder är rätt. Rätta den om ålderskontrollen har gissat fel.\n3. Stäng av chatten i föräldrakontrollerna.\n4. Sänk gränsen för vilket innehåll som är tillåtet och blockera spel som du inte vill ha.\n5. Sätt en utgiftsgräns och en daglig tidsgräns.\n6. Gå igenom vänlistan och blockera personer som barnet inte känner.\n7. Kräv godkännande för köp i telefonen också.\n\nDet här går inte att låsa: dagliga belöningar och spelrekommendationer. Presentkort omfattas inte av utgiftsgränsen. För 13–15-åringar kan du styra chatten och blockera spel, men inte sätta utgiftsgräns eller blockera vänner.",
        "problematiskaFunktioner": [
          {
            "namn": "Robux",
            "beskrivning": "Riktiga pengar växlas till en låtsasvaluta. Då blir det svårare för barnet att förstå vad något faktiskt kostar."
          },
          {
            "namn": "Slumpmässiga köp",
            "beskrivning": "I vissa spel köper man något utan att veta vad man får. Det påminner om spel om pengar. Vi har inte hittat någon särskild spärr för det."
          },
          {
            "namn": "Dagliga belöningar",
            "beskrivning": "Många spel belönar barnet för att logga in varje dag eller spela länge."
          },
          {
            "namn": "Tidsbegränsade erbjudanden",
            "beskrivning": "Föremål som snart försvinner skapar stress att köpa nu."
          },
          {
            "namn": "Figurens utseende",
            "beskrivning": "Kläder och föremål till figuren kostar ofta Robux. Barn med en enkel figur kan känna sig utanför."
          },
          {
            "namn": "Chatt med andra",
            "beskrivning": "Barn på 9–12 år kan som standard chatta med närliggande åldersgrupper, upp till 15 år. Föräldern kan stänga av chatten."
          },
          {
            "namn": "Spel av ojämn kvalitet",
            "beskrivning": "Spelen görs av användarna själva. Titta på varje spel för sig, eftersom ett tryggt spel inte säger något om nästa."
          }
        ]
      },
      "kallor": [
        {
          "titel": "Roblox föräldrakontroller",
          "url": "https://about.roblox.com/parental-controls"
        },
        {
          "titel": "Roblox om ålderskontroll för chatt",
          "url": "https://about.roblox.com/newsroom/2026/01/roblox-age-checks-required-to-chat"
        },
        {
          "titel": "SVT om fel i ålderskontrollen",
          "url": "https://www.svt.se/kultur/fusk-och-felbedomningar-i-barnens-favoritspel-roblox"
        },
        {
          "titel": "Medietilsynets rapport",
          "url": "https://kommunikasjon.ntb.no/pressemelding/19113859/ny-rapport-fra-medietilsynet-betydelig-risiko-pa-spillplattformen-roblox?publisherId=89456"
        },
        {
          "titel": "Roblox regler för reklam",
          "url": "https://devforum.roblox.com/t/new-advertising-policies-standards/4527365"
        }
      ],
      "granskning": {
        "status": "kallkontrollerad",
        "senastKontrollerad": "2026-12-27"
      },
      "logga": "/__l5e/assets-v1/378c09e6-362d-4398-8dc9-650ba7b6f2ed/roblox.png"
    },
    {
      "id": "fortnite",
      "namn": "Fortnite",
      "kategori": "Spel",
      "aldersgrans": "PEGI 12; 13+ i svenska App Store",
      "kortBeskrivning": "Ett snabbt actionspel där man tävlar mot andra, med en butik full av tillfälliga erbjudanden.",
      "betyg": {
        "somInstallerad": {
          "pengar": 2,
          "dragningskraft": 2,
          "exponering": 2,
          "summa": 6,
          "niva": "orange"
        },
        "medBastaInstallningar": {
          "pengar": 2,
          "dragningskraft": 2,
          "exponering": 1,
          "summa": 5,
          "niva": "orange"
        }
      },
      "detaljer": {
        "omAppen": "Fortnite är mest känt för spelläget där många spelare kämpar tills en person eller ett lag är kvar. Här finns också byggläge, konserter och spel som andra har skapat. Många barn använder Fortnite för att umgås med vänner.",
        "affarsmodell": "Spelet är gratis. Epic Games tjänar pengar på utseenden, danser och säsongspass som köps med valutan V-Bucks. Spelöar som andra har skapat kan även sälja slumpmässiga föremål.",
        "motivering": {
          "pengar": "Köp i spelet är den viktigaste inkomsten.",
          "dragningskraft": "Säsonger, dagliga uppdrag och erbjudanden som försvinner lockar barnet tillbaka.",
          "exponering": "Barnet spelar matcher med okända. Barn under 13 kan inte använda röstchatt eller skriva fritt förrän en förälder godkänner det. Föräldern kan låsa både chatt och vänförfrågningar."
        },
        "sammanfattning": "Fortnite kan vara riktigt socialt och roligt, men butiken och säsongerna är byggda för att hålla kvar barnet.",
        "gorSaHar": [
          "Ange barnets riktiga ålder.",
          "Skapa en PIN-kod för föräldrakontroll.",
          "Lås chatt, vänförfrågningar och slumpmässiga köp.",
          "Kräv godkännande för köp i telefonen också."
        ],
        "dettaKvarstar": "Butiken, säsongspasset och pressen att ha rätt utseende finns kvar.",
        "lasNerAppen": "1. Kontrollera att barnets riktiga födelsedatum står i Epic Games-kontot.\n2. Öppna föräldrakontrollerna i Fortnite eller på Epic Games webbplats och skapa en sexsiffrig PIN-kod.\n3. Ställ in röst- och textchatt på ”Ingen” eller bara vänner.\n4. Kräv PIN-kod för nya vänförfrågningar.\n5. Välj högsta tillåtna åldersmärkning för spelöar.\n6. Stäng av köp av slumpmässiga föremål.\n7. Kräv godkännande för köp i App Store eller Google Play. PIN-koden hos Epic stoppar inte de köpen.\n\nDet här går inte att låsa: säsonger, uppdrag och butikens tillfälliga erbjudanden. V-Bucks som redan finns på kontot kan användas utan PIN-kod."
      },
      "kallor": [
        {
          "titel": "Guide till föräldrakontroll i Fortnite (Engaged Family Gaming)",
          "url": "https://engagedfamilygaming.com/fortnite-parental-controls/"
        },
        {
          "titel": "Epic Games föräldrakontroller",
          "url": "https://safety.epicgames.com/parental-controls"
        },
        {
          "titel": "Konton för barn under 13",
          "url": "https://safety.epicgames.com/cabined-accounts"
        },
        {
          "titel": "Nederländska ACM om Fortnite",
          "url": "https://www.acm.nl/en/publications/ruling-district-court-rotterdam-epics-objection-declared-unfounded"
        },
        {
          "titel": "Fortnite i svenska App Store",
          "url": "https://apps.apple.com/se/app/fortnite/id6483539426"
        }
      ],
      "granskning": {
        "status": "kallkontrollerad",
        "senastKontrollerad": "2026-12-27"
      },
      "logga": "/__l5e/assets-v1/a5950a01-3b1d-4c52-af90-cd891179b857/fortnite.png"
    },
    {
      "id": "brawl-stars",
      "namn": "Brawl Stars",
      "kategori": "Spel",
      "aldersgrans": "PEGI 16 på Google Play i Sverige; 13+ i App Store",
      "kortBeskrivning": "Korta och snabba matcher med figurer som man samlar och uppgraderar.",
      "betyg": {
        "somInstallerad": {
          "pengar": 2,
          "dragningskraft": 2,
          "exponering": 1,
          "summa": 5,
          "niva": "orange"
        },
        "medBastaInstallningar": {
          "pengar": 2,
          "dragningskraft": 2,
          "exponering": 1,
          "summa": 5,
          "niva": "orange"
        }
      },
      "detaljer": {
        "omAppen": "I Brawl Stars spelar man korta matcher, ofta i lag. Man samlar figurer, låser upp nya och gör dem starkare. Barnet kan gå med i en klubb och chatta med andra medlemmar.",
        "affarsmodell": "Spelet är gratis. Supercell tjänar pengar på köp av valuta, figurer, utseenden och säsongspass. Det går även att köpa slumpmässiga föremål för riktiga pengar.",
        "motivering": {
          "pengar": "Köp i spelet är grunden i affärsmodellen.",
          "dragningskraft": "Korta matcher, belöningar och tidsbegränsade händelser gör det lätt att ta en match till.",
          "exponering": "Den största risken är chatten i klubbar. Barn med rätt ålder angiven kan bara gå med i familjevänliga klubbar med strängare filter."
        },
        "sammanfattning": "Själva spelet är ganska oskyldigt. Problemet är belöningarna och de ständiga erbjudandena.",
        "gorSaHar": [
          "Ange barnets riktiga ålder.",
          "Stäng av eller kräv godkännande för alla köp.",
          "Koppla kontot till Supercell ID Family.",
          "Låt barnet bara vara med i klubbar med vänner."
        ],
        "dettaKvarstar": "Belöningssystemet går inte att stänga av. Köpspärrar i telefonen ändrar inte hur spelet är byggt.",
        "lasNerAppen": "1. Kontrollera att barnets riktiga ålder är angiven. Då gäller Supercells skydd för yngre spelare.\n2. Skapa en familj i Supercell ID, så att du kan hantera barnets konto och vänlista.\n3. iPhone: stäng av köp inuti appar i Skärmtid, eller slå på Be om att få köpa.\n4. Android: kräv godkännande för alla köp i Family Link.\n5. Gå igenom barnets klubb och vänlista tillsammans.\n\nDet här går inte att låsa: belöningarna och erbjudandena. Vi har inte heller hittat någon bekräftad föräldraspärr för chatten."
      },
      "kallor": [
        {
          "titel": "Norska Balansebarn om Brawl Stars",
          "url": "https://www.balansebarn.no/en/app-guide/brawl-stars"
        },
        {
          "titel": "Säkerhetsinställningar för föräldrar",
          "url": "https://childrenofthedigitalage.org/information-guides-for-parents/brawl-stars-safety-settings/"
        },
        {
          "titel": "Supercells information till föräldrar",
          "url": "https://supercell.com/en/parents/"
        },
        {
          "titel": "Skydd för yngre spelare i Brawl Stars",
          "url": "https://support.supercell.com/brawl-stars/en/articles/younger-players.html"
        },
        {
          "titel": "Brawl Stars på Google Play i Sverige",
          "url": "https://play.google.com/store/apps/details?id=com.supercell.brawlstars&gl=SE"
        }
      ],
      "granskning": {
        "status": "kallkontrollerad",
        "senastKontrollerad": "2026-12-27"
      },
      "logga": "/__l5e/assets-v1/65a25d68-a282-4d05-97e8-b85d2041e1cc/brawl-stars.png"
    },
    {
      "id": "star-stable",
      "logga": "/__l5e/assets-v1/73eb7331-5f32-41ab-89d5-2653d195568e/star-stable.png",
      "namn": "Star Stable",
      "kategori": "Spel",
      "aldersgrans": "PEGI 12 på Google Play i Sverige; 9+ i App Store",
      "kortBeskrivning": "Ett svenskt hästspel på nätet, med medlemskap, köp i spelet och chatt.",
      "betyg": {
        "somInstallerad": {
          "pengar": 2,
          "dragningskraft": 2,
          "exponering": 1,
          "summa": 5,
          "niva": "orange"
        },
        "medBastaInstallningar": {
          "pengar": 2,
          "dragningskraft": 2,
          "exponering": 0,
          "summa": 4,
          "niva": "gul"
        }
      },
      "detaljer": {
        "omAppen": "I Star Stable rider man, tar hand om hästar och löser uppdrag i en stor värld tillsammans med andra spelare. Spelet görs av ett svenskt företag och finns för dator, iPhone och Android.",
        "affarsmodell": "Början av spelet är gratis. För att komma vidare behövs medlemskapet Star Rider, som köps för en period eller som en engångsbetalning. Hästar, kläder och annat köps med valutan Star Coins, som också säljs för riktiga pengar.",
        "motivering": {
          "pengar": "Medlemskapet är en rimlig affärsmodell, men spelet säljer också Star Coins. EU:s konsumentmyndigheter kritiserade 2025 bland annat köpuppmaningar riktade till barn och otydlig information om valutan. Engångsbetalningen tar inte bort köpen.",
          "dragningskraft": "Dagliga uppdrag, säsonger och hästar som bara säljs en kort tid lockar barnet tillbaka.",
          "exponering": "Barnet kan chatta med okända, men chatten är bara text och den filtreras och övervakas. Vi bedömer därför chatten som en liten risk. En förälder kan be kundtjänst att stänga av den; då blir exponeringen 0 poäng, även om barnet fortfarande möter andra spelare."
        },
        "sammanfattning": "Ett fint hästspel i grunden, men med ständiga erbjudanden om nya hästar och kläder. Star Stable är orange som installerat och gult när chatten är avstängd.",
        "gorSaHar": [
          "Skapa kontot tillsammans, med barnets riktiga ålder och din e-postadress.",
          "Be kundtjänst att stänga av chatten.",
          "Spärra köp i telefonen och spara inget kort på webbplatsen.",
          "Kom överens i förväg om vad spelet får kosta.",
          "Visa barnet hur man ignorerar och anmäler andra spelare."
        ],
        "dettaKvarstar": "Tidsbegränsade erbjudanden, dagliga uppdrag och pressen att ha rätt häst finns kvar. Vi har inte hittat någon föräldraspärr för köp i själva spelet.",
        "lasNerAppen": "1. Skapa kontot med barnets riktiga ålder och din e-postadress som förälder. Tills du har godkänt kontot är chatten och köp av Star Coins låsta. Utan godkännande tas kontot bort efter 90 dagar.\n2. Kontakta Star Stables kundtjänst från kontots e-postadress och be dem stänga av chatten permanent. Vänta på svar innan barnet börjar spela.\n3. iPhone: stäng av köp inuti appar i Skärmtid, eller slå på Be om att få köpa.\n4. Android: kräv godkännande för alla köp i Family Link.\n5. Spara inget kort på Star Stables webbplats. Spärrarna i telefonen gäller inte köp där.\n6. Ett medlemskap för en period förnyas automatiskt. Säg upp det i tid, eller välj engångsbetalningen.\n\nDet här går inte att låsa: erbjudandena och de dagliga uppdragen. Barnet kan själv ändra inställningarna för inbjudningar från andra.",
        "problematiskaFunktioner": [
          {
            "namn": "Erbjudanden som försvinner",
            "beskrivning": "Vissa hästar, kläder och husdjur säljs bara under en kort tid. Det kan få barnet att känna att det måste köpa nu."
          },
          {
            "namn": "Star Coins",
            "beskrivning": "Spelets egen valuta gör det svårare att se vad något kostar i kronor."
          },
          {
            "namn": "Dagliga uppdrag och kalendrar",
            "beskrivning": "Nya uppdrag och gåvor ger barnet skäl att logga in ofta."
          },
          {
            "namn": "Chatt med andra",
            "beskrivning": "Barnet kan skriva med spelare det inte känner. Chatten har filter och moderatorer, men inget filter stoppar allt."
          }
        ]
      },
      "kallor": [
        {
          "titel": "Star Stables information till föräldrar",
          "url": "https://www.starstable.com/en/parents"
        },
        {
          "titel": "Star Stable om säkerhet på nätet",
          "url": "https://www.starstable.com/parents/onlinesafety"
        },
        {
          "titel": "Star Stables integritetspolicy",
          "url": "https://www.starstable.com/en/privacy"
        },
        {
          "titel": "Star Stable om att stänga av chatten",
          "url": "https://help.starstable.com/hc/en-us/articles/360001405879-Can-I-deactivate-the-chat-for-my-child"
        },
        {
          "titel": "EU-kommissionen om samordnade granskningar",
          "url": "https://commission.europa.eu/topics/consumers/consumer-rights-and-complaints/enforcement-consumer-protection/coordinated-actions/social-media-online-games-and-search-engines_en"
        },
        {
          "titel": "Star Stable på Google Play i Sverige",
          "url": "https://play.google.com/store/apps/details?id=com.starstable.ssom&hl=sv&gl=SE"
        },
        {
          "titel": "Star Stable i svenska App Store",
          "url": "https://apps.apple.com/se/app/star-stable-online-horse-game/id1445695988"
        }
      ],
      "granskning": {
        "status": "utkast",
        "senastKontrollerad": "2026-12-27"
      }
    },
    {
      "id": "ea-sports-fc",
      "logga": "/__l5e/assets-v1/f1d118ee-1d8f-4e4d-a128-4e98bf6be160/ea-sports-fc.png",
      "namn": "EA Sports FC",
      "kategori": "Spel",
      "aldersgrans": "PEGI 16 (FC 27)",
      "kortBeskrivning": "Fotbollsspelet som tidigare hette FIFA. Kostar pengar, men säljer också spelarpaket med slumpat innehåll.",
      "betyg": {
        "somInstallerad": {
          "pengar": 2,
          "dragningskraft": 2,
          "exponering": 2,
          "summa": 6,
          "niva": "orange"
        },
        "medBastaInstallningar": {
          "pengar": 2,
          "dragningskraft": 2,
          "exponering": 1,
          "summa": 5,
          "niva": "orange"
        }
      },
      "detaljer": {
        "omAppen": "EA Sports FC är ett fotbollsspel för tv-spelskonsol och dator, med riktiga lag och spelare. Det går att spela ensam, med vänner i soffan eller mot andra på nätet. I läget Ultimate Team bygger man ett eget lag av spelarkort. Betyget gäller FC 27, inte den separata mobilappen FC Mobile.",
        "affarsmodell": "Man köper spelet, men det säljer också valutan FC Points. Den används till bland annat säsongspass och paket med slumpade spelarkort. Löpande tjänster och köp stod för 71 procent av EA:s totala intäkter räkenskapsåret 2026. Siffran gäller hela företaget.",
        "motivering": {
          "pengar": "Spelet kostar pengar men försöker ändå få spelaren att köpa mer. Enligt PEGI finns ingen gräns för hur många slumpade paket man kan köpa.",
          "dragningskraft": "Dagliga och veckovisa uppdrag, säsonger och belöningar som försvinner lockar spelaren tillbaka.",
          "exponering": "Barnet kan möta och prata med okända på nätet. I konsolens föräldrakontroller kan du låsa kommunikationen."
        },
        "sammanfattning": "Själva fotbollen är oskyldig, men Ultimate Team bygger på slumpade paket. Därför har FC 27 åldersmärkningen PEGI 16, och spelet är orange trots att man betalar för det.",
        "gorSaHar": [
          "Tänk på att FC 27 är märkt PEGI 16.",
          "Låt barnet spela på ett eget barnkonto, inte på ditt.",
          "Sätt utgiftsgränsen i konsolen till noll.",
          "Stäng av chatt med okända.",
          "Håll er till Avspark och Karriär, och undvik Ultimate Team."
        ],
        "dettaKvarstar": "Uppdrag, säsonger och slumpade paket finns kvar i spelet. Vi har inte hittat någon föräldraspärr för enbart Ultimate Team.",
        "lasNerAppen": "1. Skapa ett barnkonto i konsolen och hos EA, med barnets riktiga födelsedatum.\n2. PlayStation: öppna föräldrakontrollerna, sätt utgiftsgränsen till noll och begränsa kommunikationen.\n3. Xbox: kräv godkännande för köp och blockera kommunikation och flerspelarläge.\n4. Nintendo Switch: begränsa kommunikationen med PIN-kod och spärra köp genom ditt eget Nintendo-konto.\n5. Spara inget kort i konsolen och undvik presentkort. Pengar som redan finns på kontot kan gå att använda.\n6. Sätt konsolens åldersgräns efter barnets ålder. Då bör FC 27 blockeras, och du får själv välja om du vill göra ett undantag.\n7. Testa att köp och Ultimate Team verkligen är stängda på barnets konto.\n\nDet här går inte att låsa: uppdragen och säsongerna. Spelets eget verktyg Playtime kan sätta gränser för matcher och paket, men lita inte på det som spärr eftersom barnet kan ändra gränserna.",
        "problematiskaFunktioner": [
          {
            "namn": "Slumpade spelarpaket",
            "beskrivning": "Man betalar utan att veta vad man får. Det påminner om spel om pengar, och chansen till en riktigt bra spelare är ofta liten."
          },
          {
            "namn": "Ultimate Team",
            "beskrivning": "Laget går att förbättra i det oändliga, och den som betalar kan komma framåt snabbare."
          },
          {
            "namn": "Uppdrag och säsonger",
            "beskrivning": "Belöningar som försvinner gör det svårt att ta en paus."
          },
          {
            "namn": "FC Points",
            "beskrivning": "Spelets egen valuta gör det svårare att se vad ett paket kostar i kronor."
          }
        ]
      },
      "kallor": [
        {
          "titel": "PEGI om EA Sports FC 27",
          "url": "https://pegi.info/search-pegi?id=112817"
        },
        {
          "titel": "PEGI om nya åldersgränser för slumpade köp",
          "url": "https://pegi.info/news/pegi-updates-age-ratings-existing-games-paid-random-items"
        },
        {
          "titel": "EA Sports FC i svenska PlayStation Store",
          "url": "https://www.playstation.com/sv-se/games/ea-sports-fc/"
        },
        {
          "titel": "EA:s årsredovisning 2026",
          "url": "https://www.boardroomalpha.com/sec/ea-10-k-2026-05-11-0001628280-26-033617"
        },
        {
          "titel": "PlayStation om föräldrakontroller",
          "url": "https://www.playstation.com/sv-se/support/account/ps5-parental-controls-spending-limits/"
        },
        {
          "titel": "Guide till föräldrakontroller på Xbox (ESRB)",
          "url": "https://www.esrb.org/tools-for-parents/parental-controls/xbox/"
        },
        {
          "titel": "EA om Playtime",
          "url": "https://help.ea.com/en/help/ea-sports-fc/fc-playtime-controls/"
        }
      ],
      "granskning": {
        "status": "utkast",
        "senastKontrollerad": "2026-12-27"
      }
    },
    {
      "id": "mario-kart",
      "logga": "/__l5e/assets-v1/d8ee939a-90a1-40b1-b77f-65bf95cb637d/mario-kart.png",
      "namn": "Mario Kart",
      "kategori": "Spel",
      "aldersgrans": "PEGI 3",
      "kortBeskrivning": "Ett klassiskt racingspel som man köper en gång och gärna spelar tillsammans i soffan.",
      "betyg": {
        "somInstallerad": {
          "pengar": 0,
          "dragningskraft": 1,
          "exponering": 1,
          "summa": 2,
          "niva": "gron"
        },
        "medBastaInstallningar": {
          "pengar": 0,
          "dragningskraft": 0,
          "exponering": 0,
          "summa": 0,
          "niva": "gron"
        }
      },
      "detaljer": {
        "omAppen": "I Mario Kart kör man gokart mot varandra med figurer från Nintendos spel. Det går att spela ensam, med familj och vänner i samma rum eller mot andra på nätet. Betyget gäller Mario Kart World till Nintendo Switch 2 och Mario Kart 8 Deluxe till Nintendo Switch.",
        "affarsmodell": "Man köper spelet en gång. Till Mario Kart 8 Deluxe finns extra banor att köpa. För att spela på nätet krävs abonnemanget Nintendo Switch Online.",
        "motivering": {
          "pengar": "Man betalar direkt för spelet. Vi har inte hittat några köp i Mario Kart World, och de extra banorna till Mario Kart 8 Deluxe är ett vanligt tillägg som spelet klarar sig utan.",
          "dragningskraft": "Ibland ordnas tävlingar på nätet under en kort tid. Utan spel på nätet finns inga sådana krokar, och vi har inte hittat några dagliga belöningar eller streaks i Mario Kart World.",
          "exponering": "På nätet kan barnet köra mot okända, men möjligheterna att prata är små. Utan Nintendo Switch Online går det inte att spela på nätet, och då försvinner risken."
        },
        "sammanfattning": "Ett bra exempel på ett klassiskt tv-spel: du betalar en gång, och sedan försöker spelet inte sälja mer eller locka barnet tillbaka varje dag.",
        "gorSaHar": [
          "Spela gärna tillsammans i soffan.",
          "Vänta med Nintendo Switch Online om barnet inte ska spela på nätet.",
          "Skapa ett barnkonto i din Nintendo-familjegrupp.",
          "Ställ in speltid i Nintendos app för föräldrakontroll."
        ],
        "dettaKvarstar": "Betyget med bästa inställningar gäller utan spel på nätet. Även ett bra spel är skärmtid, så bestäm gärna i förväg hur många lopp det blir.",
        "lasNerAppen": "1. Skapa ett barnkonto till barnet i din familjegrupp hos Nintendo.\n2. Installera Nintendos app för föräldrakontroll på din telefon och koppla den till konsolen. Välj en PIN-kod som barnet inte känner till.\n3. Begränsa kommunikationen med andra. Inställningen gäller alla som använder konsolen.\n4. Ställ in speltid och läggdags, och välj att spelet ska pausas när tiden är slut. Annars får barnet bara en påminnelse.\n5. Nintendo Switch 2: låt GameChat vara avstängt, eller godkänn bara vänner som ni känner.\n6. Spärra köp för barnet i ditt eget Nintendo-konto.\n7. Skaffa inte Nintendo Switch Online om barnet inte ska spela på nätet. Vi har inte hittat någon egen spärr för att köra mot okända.",
        "problematiskaFunktioner": [
          {
            "namn": "Lopp mot okända",
            "beskrivning": "Med Nintendo Switch Online kan barnet köra mot spelare från hela världen. Välj läget för vänner om ni vill spela på nätet."
          },
          {
            "namn": "GameChat",
            "beskrivning": "På Nintendo Switch 2 kan man prata och visa video med vänner. För barn under 16 år krävs en förälders godkännande."
          }
        ]
      },
      "kallor": [
        {
          "titel": "Mario Kart World hos Nintendo",
          "url": "https://www.nintendo.com/en-gb/Games/Nintendo-Switch-2-games/Mario-Kart-World-2790000.html"
        },
        {
          "titel": "Mario Kart 8 Deluxe hos Nintendo",
          "url": "https://www.nintendo.com/en-gb/Games/Nintendo-Switch-games/Mario-Kart-8-Deluxe-1173281.html"
        },
        {
          "titel": "Föräldraguide till Mario Kart World (ESRB)",
          "url": "https://www.esrb.org/blog/a-parents-guide-to-mario-kart-world/"
        },
        {
          "titel": "Nintendo om spel på nätet i Mario Kart World",
          "url": "https://en-americas-support.nintendo.com/app/answers/detail/a_id/68610"
        },
        {
          "titel": "Nintendo om föräldrakontroller",
          "url": "https://www.nintendo.com/en-gb/Support/Parental-Controls/Parental-Controls-for-Nintendo-Switch-2-and-Nintendo-Switch-Overview-FAQ-1494768.html"
        },
        {
          "titel": "Nintendo om GameChat",
          "url": "https://www.nintendo.com/en-gb/Hardware/Nintendo-Switch-2/GameChat/GameChat-2785625.html"
        }
      ],
      "granskning": {
        "status": "kallkontrollerad",
        "senastKontrollerad": "2026-12-27"
      }
    },
    {
      "id": "whatsapp",
      "namn": "WhatsApp",
      "kategori": "Meddelanden",
      "aldersgrans": "13 år; yngre barn behöver ett föräldrastyrt konto",
      "kortBeskrivning": "Meddelanden och samtal med vänner och familj, men numera också kanaler och reklam.",
      "betyg": {
        "somInstallerad": {
          "pengar": 1,
          "dragningskraft": 2,
          "exponering": 2,
          "summa": 5,
          "niva": "orange"
        },
        "medBastaInstallningar": {
          "pengar": 1,
          "dragningskraft": 0,
          "exponering": 1,
          "summa": 2,
          "niva": "gron"
        }
      },
      "detaljer": {
        "omAppen": "WhatsApp används för meddelanden, samtal och gruppchattar. Under fliken Uppdateringar finns även Status och Kanaler, där man kan följa företag och kända personer.",
        "affarsmodell": "WhatsApp ägs av Meta och är gratis. Intäkterna kommer bland annat från företagstjänster och från reklam i Status och Kanaler, som införs gradvis. Reklamen visas inte bland de privata chattarna.",
        "motivering": {
          "pengar": "Reklamen är skild från de privata chattarna.",
          "dragningskraft": "Kanaler och Status ligger bredvid chattarna, och appen föreslår nya kanaler att följa. Med föräldrakontroller kan du blockera båda.",
          "exponering": "Okända kan ta kontakt, och stora gruppchattar kan bli hårda. Med föräldrastyrt konto eller föräldrakontroller kan du låsa vem som får kontakta barnet eller lägga till det i grupper."
        },
        "sammanfattning": "WhatsApp kan bli grön, men bara om du använder föräldrastyrt konto eller föräldrakontroller och blockerar Kanaler och Status. Utan dem är appen orange.",
        "gorSaHar": [
          "Undersök om föräldrastyrt konto eller föräldrakontroller finns på era telefoner.",
          "Låt bara kontakter lägga till barnet i grupper.",
          "Tysta samtal från okända.",
          "Prata om hur man beter sig i gruppchattar."
        ],
        "dettaKvarstar": "Utan föräldrakontroller finns Kanaler och Status kvar, och barnet kan ändra inställningarna. Även med föräldrakontroller kan det finnas okända i en grupp.",
        "lasNerAppen": "Barn under 13 år\n1. Uppdatera WhatsApp på båda telefonerna och se om du kan skapa ett föräldrastyrt konto.\n2. Ha båda telefonerna till hands och koppla ihop dem med QR-koden.\n3. Välj en PIN-kod som barnet inte känner till.\n4. Bestäm vem som får kontakta barnet och vilka grupper det får gå med i.\n5. Finns inte funktionen: avstå från WhatsApp, eftersom åldersgränsen för vanliga konton är 13 år.\n\n13–17 år\n1. Öppna Inställningar och leta efter Föräldrakontroller.\n2. Koppla ihop kontona och välj en PIN-kod.\n3. Ställ in Kanaler på ”Ingen” och blockera Status.\n4. Avsluta kanaler som barnet redan följer. De påverkas inte av spärren.\n5. Lås integritetsinställningarna, så att bara kontakter kan lägga till barnet i grupper.\n\nSaknas föräldrakontroller går inget i WhatsApp att låsa. Gå då igenom inställningarna tillsammans: grupper, okända samtal, profilbild och senast sedd."
      },
      "kallor": [
        {
          "titel": "WhatsApp om föräldrastyrda konton",
          "url": "https://blog.whatsapp.com/introducing-parent-managed-accounts-on-whatsapp?lang=sv"
        },
        {
          "titel": "Meta om reklam under Uppdateringar",
          "url": "https://about.fb.com/news/2025/06/helping-you-find-more-channels-businesses-on-whatsapp/"
        },
        {
          "titel": "WhatsApp om föräldrakontroller för tonåringar, september 2026",
          "url": "https://blog.whatsapp.com/new-controls-to-help-parents-guide-their-teens-on-whatsapp"
        },
        {
          "titel": "WhatsApp om föräldrastyrda konton (hjälpsida)",
          "url": "https://faq.whatsapp.com/899820539143195"
        }
      ],
      "granskning": {
        "status": "kallkontrollerad",
        "senastKontrollerad": "2026-12-27"
      },
      "logga": "/__l5e/assets-v1/276a9843-3c39-4672-ad53-5150d4f25577/whatsapp.svg"
    },
    {
      "id": "chatgpt",
      "namn": "ChatGPT",
      "kategori": "AI-assistent",
      "aldersgrans": "13 år, med förälders tillåtelse för den som är under 18",
      "kortBeskrivning": "En AI som svarar på frågor och hjälper till med text, men som ibland har fel.",
      "betyg": {
        "somInstallerad": {
          "pengar": 1,
          "dragningskraft": 1,
          "exponering": 2,
          "summa": 4,
          "niva": "gul"
        },
        "medBastaInstallningar": {
          "pengar": 0,
          "dragningskraft": 1,
          "exponering": 2,
          "summa": 3,
          "niva": "gul"
        }
      },
      "detaljer": {
        "omAppen": "ChatGPT svarar på frågor, förklarar skoluppgifter, skriver texter och skapar bilder. Den låter säker även när den har fel. Vissa unga använder den också för att prata om känslor.",
        "affarsmodell": "Grundversionen är gratis och kan visa reklam. OpenAI säljer också abonnemang. Enligt OpenAI visas ingen reklam för konton som har identifierats som tillhörande någon under 18.",
        "motivering": {
          "pengar": "Abonnemang är en viktig inkomst, vilket är bra. Poängen kommer av att gratisversionen kan visa reklam för vuxna. Med abonnemanget Plus visas ingen reklam.",
          "dragningskraft": "Det finns inget flöde, men appen är alltid tillgänglig och lätt att fastna i ett samtal med.",
          "exponering": "Svaren kan vara felaktiga eller olämpliga, och barnet kan börja lita på AI:n som på en vän. Tonåringen kan själv koppla bort föräldern, så kontrollerna ger inget poängavdrag."
        },
        "sammanfattning": "Användbar tillsammans med en vuxen, men inte en ersättning för människor. Organisationen Common Sense Media bedömde i oktober 2026 tonårsversionen som en oacceptabel risk, vilket är strängare än vårt betyg.",
        "gorSaHar": [
          "Ange barnets riktiga ålder.",
          "Koppla ihop era konton.",
          "Använd appen tillsammans i början.",
          "Lär barnet att kontrollera viktiga svar.",
          "Prata om att en AI inte är en vän eller terapeut."
        ],
        "dettaKvarstar": "Du kan inte läsa barnets konversationer, och barnet kan koppla bort ditt konto. Du får ett meddelande om det händer. Lita inte på att appen varnar dig om barnet mår dåligt.",
        "lasNerAppen": "1. Kontrollera att barnets riktiga ålder är angiven, så att tonårsversionen används.\n2. Öppna Inställningar > Föräldrakontroller i ChatGPT och bjud in barnet.\n3. Slå på begränsningen av känsligt innehåll.\n4. Stäng av minne, röstläge och bildskapande om barnet inte behöver dem.\n5. Stäng av att konversationer används för att träna modellen.\n6. Ställ in tysta timmar, till exempel på natten.\n\nDet här går inte att låsa: barnet kan koppla bort ditt konto. Tysta timmar har gått att kringgå genom att ändra telefonens tidszon. För barn under 13 är det säkraste att blockera appen."
      },
      "kallor": [
        {
          "titel": "OpenAI om ChatGPT för tonåringar",
          "url": "https://openai.com/index/chatgpt-for-teens/"
        },
        {
          "titel": "Common Sense Medias riskbedömning",
          "url": "https://institute.commonsensemedia.org/sites/default/files/risk-assessments/csm-ai-risk-assessment-chatgpt-for-teens-10052026.pdf"
        },
        {
          "titel": "OpenAI:s frågor och svar om tonårsversionen",
          "url": "https://help.openai.com/en/articles/12315553-chatgpt-for-teens-faq"
        },
        {
          "titel": "OpenAI om reklam i ChatGPT",
          "url": "https://help.openai.com/sv-se/articles/20001047-ads-in-chatgpt"
        },
        {
          "titel": "OpenAI:s villkor i EU",
          "url": "https://openai.com/policies/eu-terms-of-use"
        }
      ],
      "granskning": {
        "status": "kallkontrollerad",
        "senastKontrollerad": "2026-12-27"
      },
      "logga": "/__l5e/assets-v1/87e722ec-8773-46f2-96bf-e5fed184d079/chatgpt.png"
    },
    {
      "id": "duolingo",
      "namn": "Duolingo",
      "kategori": "Lärande",
      "aldersgrans": "Ingen minimiålder hittad; barn under 13 får ett begränsat barnkonto",
      "kortBeskrivning": "Lär dig språk i korta lektioner, med streaks som ska få dig att komma tillbaka.",
      "betyg": {
        "somInstallerad": {
          "pengar": 1,
          "dragningskraft": 2,
          "exponering": 1,
          "summa": 4,
          "niva": "gul"
        },
        "medBastaInstallningar": {
          "pengar": 1,
          "dragningskraft": 2,
          "exponering": 0,
          "summa": 3,
          "niva": "gul"
        }
      },
      "detaljer": {
        "omAppen": "Duolingo lär ut språk genom korta övningar som känns som ett spel. Barnet samlar poäng, tävlar i topplistor och håller en streak vid liv genom att öva varje dag.",
        "affarsmodell": "Grundversionen är gratis. Omkring 87 procent av intäkterna kommer från abonnemang och 7 procent från reklam.",
        "motivering": {
          "pengar": "Abonnemang står för merparten av intäkterna, vilket är bra. Poängen kommer av att gratisversionen har reklam och köp.",
          "dragningskraft": "Streaks, topplistor och påminnelser är starka krokar, även om syftet är att barnet ska lära sig något.",
          "exponering": "Andra kan följa barnet, men i ett barnkonto går det inte att skriva fritt till varandra. Sociala funktioner kan stängas av, och då krävs en förälders tillåtelse för att slå på dem igen."
        },
        "sammanfattning": "En nyttig app med samma sorts knep som sociala medier. Pressen att hålla sin streak kan bli stressande.",
        "gorSaHar": [
          "Skapa kontot med barnets riktiga ålder och din e-postadress.",
          "Stäng av sociala funktioner.",
          "Begränsa notiser.",
          "Prata om att det är okej att bryta en streak."
        ],
        "dettaKvarstar": "Streaks finns kvar. För 13–15-åringar kan de sociala funktionerna inte låsas.",
        "lasNerAppen": "1. Skapa kontot med barnets riktiga ålder, så att det blir ett barnkonto.\n2. Ange din egen e-postadress som förälder. Annars kan barnet godkänna ändringar själv.\n3. Öppna inställningarna för integritet och stäng av sociala funktioner. Då försvinner även topplistorna.\n4. Stäng av påminnelser i appen eller i telefonens inställningar.\n5. Kräv godkännande för köp i telefonen.\n\nDet här går inte att låsa: streaks."
      },
      "kallor": [
        {
          "titel": "Duolingos kvartalsrapport, tredje kvartalet 2026",
          "url": "https://www.sec.gov/Archives/edgar/data/0001562088/000162828026069474/q3fy26duolingo9-30x26share.htm"
        },
        {
          "titel": "Duolingos integritetspolicy",
          "url": "https://www.duolingo.com/privacy"
        }
      ],
      "granskning": {
        "status": "kallkontrollerad",
        "senastKontrollerad": "2026-12-27"
      },
      "logga": "/__l5e/assets-v1/9847e251-fd9d-4024-a0d2-99bd5f6ca969/duolingo.png"
    },
    {
      "id": "minecraft",
      "namn": "Minecraft",
      "kategori": "Spel",
      "aldersgrans": "PEGI 7",
      "kortBeskrivning": "Ett kreativt byggspel utan slut, bäst ensam eller med vänner man känner.",
      "betyg": {
        "somInstallerad": {
          "pengar": 0,
          "dragningskraft": 1,
          "exponering": 2,
          "summa": 3,
          "niva": "gul"
        },
        "medBastaInstallningar": {
          "pengar": 0,
          "dragningskraft": 0,
          "exponering": 0,
          "summa": 0,
          "niva": "gron"
        }
      },
      "detaljer": {
        "omAppen": "I Minecraft bygger man, utforskar och överlever i en värld av block. Det går att spela ensam, med vänner eller på öppna servrar med okända. Spelet uppmuntrar kreativitet och samarbete.",
        "affarsmodell": "Man köper spelet en gång. Microsoft tjänar också pengar på extra innehåll i butiken Marketplace och på abonnemanget Realms, som ger en egen server.",
        "motivering": {
          "pengar": "Man betalar direkt för spelet, vilket är en rimlig affärsmodell. Det finns extra innehåll att köpa, men spelet fungerar fullt ut utan det.",
          "dragningskraft": "Själva spelet pressar inte barnet att komma tillbaka varje dag. Öppna servrar kan ha egna belöningar som lockar, men de försvinner utan flerspelarläge.",
          "exponering": "Öppna servrar innebär chatt med okända. Utan flerspelarläge försvinner den risken."
        },
        "sammanfattning": "Ett av de bästa spelen för barn, så länge du har koll på vilka de spelar med.",
        "gorSaHar": [
          "Skapa ett barnkonto i din Microsoft-familjegrupp.",
          "Låt flerspelarläget vara avstängt, eller tillåt bara vänner.",
          "Undvik öppna servrar.",
          "Kräv godkännande för köp."
        ],
        "dettaKvarstar": "Betyget med bästa inställningar gäller utan flerspelarläge. Spel med kända vänner ger en liten ökad risk.",
        "lasNerAppen": "1. Skapa ett Microsoft-konto till barnet med rätt ålder och lägg till det i din familjegrupp.\n2. Logga in på barnets konto i Minecraft på telefonen.\n3. Öppna barnets inställningar för integritet och onlinesäkerhet hos Xbox med ditt eget konto.\n4. Kontrollera att flerspelarläge och kommunikation är blockerade. Det ska vara standard för barnkonton.\n5. Vill du tillåta vänner: slå på flerspelarläget, men låt bara vänner kommunicera och godkänn själv nya vänner.\n6. Kräv godkännande för köp både hos Microsoft och i telefonen.\n\nBara en vuxen i familjegruppen kan ändra inställningarna. Var försiktig med inbjudningslänkar till Realms, eftersom alla som har länken kan gå med."
      },
      "kallor": [
        {
          "titel": "Minecrafts guide för föräldrar",
          "url": "https://www.minecraft.net/en-us/article/parents--guide-minecraft"
        },
        {
          "titel": "Minecraft på Google Play i Sverige",
          "url": "https://play.google.com/store/apps/details?id=com.mojang.minecraftpe&gl=SE"
        },
        {
          "titel": "Xbox för familjer",
          "url": "https://www.xbox.com/en-GB/family-hub"
        },
        {
          "titel": "Guide till föräldrakontroll i Minecraft (Gardion)",
          "url": "https://gardion.io/blog/parental-controls-minecraft/"
        }
      ],
      "granskning": {
        "status": "kallkontrollerad",
        "senastKontrollerad": "2026-12-27"
      },
      "logga": "/__l5e/assets-v1/be10a676-b0bf-4fa6-9686-55fcc5365177/minecraft.png"
    },
    {
      "id": "spotify",
      "namn": "Spotify",
      "kategori": "Musik",
      "aldersgrans": "13 år för eget konto; yngre barn kan ha ett hanterat konto",
      "kortBeskrivning": "Musik och poddar, med möjlighet att filtrera bort grovt språk.",
      "betyg": {
        "somInstallerad": {
          "pengar": 1,
          "dragningskraft": 2,
          "exponering": 1,
          "summa": 4,
          "niva": "gul"
        },
        "medBastaInstallningar": {
          "pengar": 0,
          "dragningskraft": 1,
          "exponering": 0,
          "summa": 1,
          "niva": "gron"
        }
      },
      "detaljer": {
        "omAppen": "Spotify har musik, poddar och ljudböcker. Appen innehåller även videor och rekommenderar nytt utifrån vad man lyssnar på.",
        "affarsmodell": "Omkring 90 procent av intäkterna kommer från abonnemang och resten från reklam.",
        "motivering": {
          "pengar": "Abonnemang är den viktigaste inkomsten, vilket är bra. Poängen kommer av att gratisversionen har reklam. Med Premium Family är musiken reklamfri, och barnet kan inte göra köp i ett hanterat konto.",
          "dragningskraft": "Appen har rullande videor bredvid musiken. I ett hanterat konto är video avstängt från början.",
          "exponering": "Viss musik och vissa poddar passar inte barn. I ett hanterat konto är grovt språk bortfiltrerat, och poddar och meddelanden saknas."
        },
        "sammanfattning": "Ett tryggt val för de flesta barn, särskilt med ett hanterat konto.",
        "gorSaHar": [
          "Skapa ett hanterat konto om barnet är under 13. Det är gratis, men med Premium Family slipper barnet reklamen.",
          "Låt grovt språk och video vara avstängda.",
          "Blockera artister eller låtar som inte passar."
        ],
        "dettaKvarstar": "Musikkatalogen är öppen, och filtret bygger på skivbolagens egen märkning. Gratisversionen har reklam för Spotifys egna tjänster.",
        "lasNerAppen": "1. Öppna Spotify på din telefon och välj att lägga till ett konto för ett barn under 13. Det kallas hanterat konto.\n2. Skapa en PIN-kod för föräldrakontrollerna.\n3. Kontrollera att innehåll med grovt språk är avstängt.\n4. Kontrollera att video och Canvas (rörliga bilder) är avstängda.\n5. Blockera artister eller låtar som du inte vill att barnet ska höra.\n6. Logga in med det hanterade kontot på barnets telefon och logga ut från andra konton.\n\nFör 13–15-åringar i ett familjeabonnemang kan den som ansvarar för abonnemanget styra grovt språk och video, men poddar är öppna."
      },
      "kallor": [
        {
          "titel": "Spotify om familjekontroller, april 2026",
          "url": "https://newsroom.spotify.com/2026-04-09/new-control-young-users-families/"
        },
        {
          "titel": "Spotify om barnkonton, juli 2026",
          "url": "https://newsroom.spotify.com/2026-07-15/managed-accounts-for-families-expansion/"
        },
        {
          "titel": "Spotify om hanterade konton",
          "url": "https://www.spotify.com/se/managed-account/"
        },
        {
          "titel": "Spotifys föräldraguide",
          "url": "https://www.spotify.com/se/safetyandprivacy/parental-guide"
        }
      ],
      "granskning": {
        "status": "kallkontrollerad",
        "senastKontrollerad": "2026-12-27"
      },
      "logga": "/__l5e/assets-v1/89b09fe3-76cf-4acf-bacd-0145c25b2fa4/spotify.png"
    },
    {
      "id": "signal",
      "namn": "Signal",
      "kategori": "Meddelanden",
      "aldersgrans": "13 år",
      "kortBeskrivning": "En enkel och privat meddelandeapp utan reklam och utan flöde.",
      "betyg": {
        "somInstallerad": {
          "pengar": 0,
          "dragningskraft": 1,
          "exponering": 1,
          "summa": 2,
          "niva": "gron"
        },
        "medBastaInstallningar": {
          "pengar": 0,
          "dragningskraft": 1,
          "exponering": 1,
          "summa": 2,
          "niva": "gron"
        }
      },
      "detaljer": {
        "omAppen": "Signal används för meddelanden, samtal och gruppchattar. Allt är krypterat. Appen har Stories, inlägg som försvinner efter 24 timmar, men ingen reklam och inga rekommenderade videor.",
        "affarsmodell": "Signal drivs av en ideell stiftelse och finansieras främst av donationer. Det finns också en betald tjänst för säkerhetskopiering. Appen visar ingen reklam.",
        "motivering": {
          "pengar": "Ingen reklam och inget säljtryck.",
          "dragningskraft": "Det finns inget flöde och inga streaks. Stories är en mild knuff som går att stänga av, men föräldern kan inte låsa det.",
          "exponering": "Okända kan skicka en förfrågan om de har barnets nummer eller användarnamn, eller är med i samma grupp. Barnet måste godkänna den innan chatten börjar, och samtal från okända ringer inte före det. Det går inte att söka fritt efter personer. Därför bedömer vi risken som liten."
        },
        "sammanfattning": "Den enklaste meddelandeappen vi har granskat. Främlingar kan skicka en förfrågan, så lär barnet att bara godkänna personer det känner. Åldersgränsen är 13 år, trots det gröna betyget.",
        "gorSaHar": [
          "Tänk på att Signals åldersgräns är 13 år.",
          "Begränsa vem som kan hitta barnet via telefonnumret.",
          "Stäng av Stories.",
          "Lär barnet att bara godkänna personer det känner."
        ],
        "dettaKvarstar": "Signal har inga föräldrakontroller. Du kan inte se vad som skrivs, och meddelanden kan ställas in så att de försvinner.",
        "lasNerAppen": "1. Öppna Inställningar > Integritet > Telefonnummer på barnets telefon.\n2. Välj ”Ingen” för vem som kan hitta barnet via numret. Vänner behöver då barnets exakta användarnamn.\n3. Öppna Inställningar > Stories och stäng av Stories.\n4. Gå igenom meddelandeförfrågningar tillsammans och blockera okända.\n5. Kom överens om att barnet frågar innan det går med i en grupp via en länk.\n\nInget av detta går att låsa. Barnet kan ändra tillbaka, så gå igenom inställningarna tillsammans då och då."
      },
      "kallor": [
        {
          "titel": "Signal om telefonnummer och integritet",
          "url": "https://support.signal.org/hc/en-us/articles/6829998083994-Phone-Number-Privacy-and-Usernames-Deeper-Dive"
        },
        {
          "titel": "Signals säkerhetsråd",
          "url": "https://support.signal.org/hc/en-us/articles/9932632052378-How-to-protect-yourself-on-Signal"
        },
        {
          "titel": "Signals villkor",
          "url": "https://signal.org/legal/"
        },
        {
          "titel": "Signal om Stories",
          "url": "https://signal.org/blog/introducing-stories/"
        },
        {
          "titel": "Qustodio om Signal för barn",
          "url": "https://www.qustodio.com/en/blog/is-signal-app-safe-for-kids/"
        }
      ],
      "granskning": {
        "status": "kallkontrollerad",
        "senastKontrollerad": "2026-12-27"
      },
      "logga": "/__l5e/assets-v1/a57d5192-19e5-42d9-ab8d-4dd3dae5506e/signal-blue.svg"
    },
    {
      "id": "svt-barn",
      "namn": "SVT Barn",
      "kategori": "Video",
      "aldersgrans": "Ingen åldersgräns; programmen är för barn upp till 15 år",
      "kortBeskrivning": "Reklamfria barnprogram från SVT.",
      "betyg": {
        "somInstallerad": {
          "pengar": 0,
          "dragningskraft": 1,
          "exponering": 0,
          "summa": 1,
          "niva": "gron"
        },
        "medBastaInstallningar": {
          "pengar": 0,
          "dragningskraft": 1,
          "exponering": 0,
          "summa": 1,
          "niva": "gron"
        }
      },
      "detaljer": {
        "omAppen": "SVT Barn samlar barnprogram från SVT i en egen app. Den är testad för att vara lätt att använda från tre års ålder. SVT satsar nu på SVT Play och skriver att SVT Barn kan läggas ner på sikt.",
        "affarsmodell": "SVT är public service och finansieras via en särskild avgift på skatten. Appen har ingen reklam och inga köp.",
        "motivering": {
          "pengar": "Ingen reklam och inga köp.",
          "dragningskraft": "Programmen har ett tydligt slut. Automatisk uppspelning och förslag på nya program är milda knuffar. Uppspelningen kan stängas av, men vi har inte hittat något sätt att låsa den.",
          "exponering": "Allt innehåll är gjort för barn, och vi har inte hittat någon chatt. En liten del av ungdomsprogrammen tar upp ämnen som sex, alkohol och droger."
        },
        "sammanfattning": "Ett av de tryggaste valen. Den största frågan är hur mycket skärmtid ni vill ha.",
        "gorSaHar": [
          "Stäng av automatisk uppspelning av nästa avsnitt.",
          "Välj program tillsammans med yngre barn."
        ],
        "dettaKvarstar": "Även bra innehåll är skärmtid. Bestäm gärna i förväg hur många avsnitt det blir.",
        "lasNerAppen": "1. Öppna inställningarna längst ned i SVT Barn.\n2. Stäng av automatisk uppspelning av nästa avsnitt.\n3. Stäng av trailrar.\n4. Sätt en tidsgräns i telefonen om du vill begränsa tittandet.\n\nAppen behöver knappt låsas. Vi har inte hittat något lås för inställningarna, så barnet kan ändra tillbaka."
      },
      "kallor": [
        {
          "titel": "Vad är SVT Barn?",
          "url": "https://www.svt.se/kontakt/vad-ar-svt-barn"
        },
        {
          "titel": "SVT Barn i App Store",
          "url": "https://apps.apple.com/se/app/svt-barn/id848345240"
        },
        {
          "titel": "SVT om appen SVT Barn",
          "url": "https://www.svt.se/kontakt/svt-barn-appen"
        }
      ],
      "granskning": {
        "status": "kallkontrollerad",
        "senastKontrollerad": "2026-12-27"
      },
      "logga": "/__l5e/assets-v1/d01b43cf-80bd-420c-a05d-645e929e94ab/svt-barn.png"
    }
  ],
  "telefonguide": {
    "titel": "Lås ner telefonen",
    "slug": "las-ner-telefonen",
    "ingress": "De viktigaste spärrarna finns i telefonen, inte i apparna. Gör det här innan barnet får sin telefon, eller sätt er ner tillsammans och gå igenom den som barnet redan har.",
    "viktigast": [
      "Skapa ett barnkonto med rätt ålder.",
      "Kräv ditt godkännande för alla nya appar och köp.",
      "Begränsa vilka webbplatser som går att öppna.",
      "Ställ in tider då telefonen vilar.",
      "Välj en kod som barnet inte känner till."
    ],
    "iphone": {
      "titel": "iPhone",
      "version": "Gäller iOS 27. Menyerna ser annorlunda ut i äldre versioner. Uppdatera gärna både din och barnets telefon först.",
      "avsnitt": [
        {
          "rubrik": "Skapa ett barnkonto",
          "steg": [
            "Öppna Inställningar > Familj på din egen iPhone.",
            "Lägg till en familjemedlem och välj att skapa ett barnkonto.",
            "Ange barnets riktiga födelsedatum. Det styr vilka skydd som slås på.",
            "Logga in med barnets konto på barnets telefon. Dela aldrig ditt eget konto."
          ]
        },
        {
          "rubrik": "Skydda inställningarna med en kod",
          "steg": [
            "Öppna Inställningar > Familj och välj barnet.",
            "Leta upp inställningen för att låsa Skärmtid med en lösenkod.",
            "Välj en fyrsiffrig kod som skiljer sig från koden som låser upp telefonen.",
            "Lägg till ditt Apple-konto för återställning om du glömmer koden."
          ],
          "tips": "Skriv aldrig in koden när barnet ser på."
        },
        {
          "rubrik": "Godkänn appar och köp",
          "steg": [
            "Gå till Inställningar > Familj > barnets namn > Appar och webbplatser > Begränsningar.",
            "Öppna Be om köp och slå på ”Kräv köpgodkännande”.",
            "Du får en förfrågan när barnet vill ladda ner något."
          ],
          "tips": "Appar som har laddats ner tidigare kan hämtas igen utan förfrågan. Blockera dem i stället."
        },
        {
          "rubrik": "Blockera appar och sätt åldersgräns",
          "steg": [
            "Gå till Appar och webbplatser, tryck på appen och välj ”Blockera app”.",
            "Gå till Begränsa innehåll/integritet och välj en åldersgräns för appar."
          ]
        },
        {
          "rubrik": "Begränsa webben",
          "steg": [
            "Gå till Appar och webbplatser > Begränsningar och tryck på Filtrering under Webbplatser.",
            "Välj ”Endast godkända webbplatser” för yngre barn, annars ”Begränsa webbplatser för vuxna”."
          ]
        },
        {
          "rubrik": "Bestäm tider",
          "steg": [
            "Öppna Skärmtidsschema och lägg till ett schema, till exempel för natten.",
            "Öppna Tidsbegränsningar och sätt gränser för spel och sociala medier."
          ]
        },
        {
          "rubrik": "Begränsa kontakter",
          "steg": [
            "Öppna Tillåtna kontakter och välj vilka barnet får ha kontakt med.",
            "Kontrollera att Kommunikationssäkerhet är på. Den gör nakenbilder suddiga."
          ],
          "tips": "Kontaktgränsen gäller Meddelanden, FaceTime och Telefon, inte andra appar."
        },
        {
          "rubrik": "Dela plats",
          "steg": [
            "Slå på platsdelning med familjen i Hitta.",
            "Berätta för barnet att du kan se platsen, och varför."
          ]
        }
      ],
      "begransningar": "Vi har inte hittat någon inställning i Skärmtid som hindrar barnet från att ta bort ett DNS-filter eller använda VPN. Kräv därför godkännande för alla nya appar."
    },
    "android": {
      "titel": "Android",
      "version": "Du styr telefonen med Googles app Family Link. Menyerna kan se olika ut beroende på tillverkare.",
      "avsnitt": [
        {
          "rubrik": "Skapa ett barnkonto",
          "steg": [
            "Installera Family Link på din egen telefon.",
            "Skapa ett Google-konto till barnet med rätt födelsedatum och ge ditt samtycke.",
            "Logga in med barnets konto på barnets telefon. Ta bort andra konton."
          ]
        },
        {
          "rubrik": "Godkänn appar och köp",
          "steg": [
            "Öppna Family Link och välj barnet.",
            "Gå till Kontroller > Google Play.",
            "Välj ”Allt innehåll” under Kräv godkännande för."
          ],
          "tips": "Skriv in ditt lösenord själv om barnet frågar dig på plats, och låt inte barnet se det."
        },
        {
          "rubrik": "Blockera appar och sätt åldersgräns",
          "steg": [
            "Gå till Skärmtid > Tidsgränser > Appgränser, välj appen och ändra till Blockerad.",
            "Gå till Kontroller > Google Play och välj högsta tillåtna ålder för appar och spel."
          ],
          "tips": "Åldersgränsen påverkar inte appar som redan är installerade. Blockera dem var för sig."
        },
        {
          "rubrik": "Begränsa webben",
          "steg": [
            "Gå till Kontroller och öppna inställningarna för webben.",
            "Välj ”Tillåt endast godkända webbplatser” för yngre barn, annars ”Försök blockera webbplatser med explicit innehåll”.",
            "Blockera andra webbläsare."
          ]
        },
        {
          "rubrik": "Bestäm tider",
          "steg": [
            "Gå till Skärmtid > Tidsgränser och slå på Daglig gräns.",
            "Gå till Skärmtid > Scheman och slå på Paus för natten och eventuellt Skoltid."
          ]
        },
        {
          "rubrik": "Dela plats",
          "steg": [
            "Öppna Plats i Family Link och aktivera platsdelning.",
            "Berätta för barnet att du kan se platsen, och varför."
          ]
        }
      ],
      "begransningar": "Googles hjälpsidor säger inget om att Family Link kan låsa DNS- eller VPN-inställningar. Räkna med att barnet kan ändra dem."
    },
    "dns": {
      "titel": "Extra skydd med NextDNS",
      "webbplats": "https://nextdns.io/",
      "vadArDet": "Varje gång telefonen öppnar en app eller webbplats slår den upp adressen i en sorts telefonkatalog, som kallas DNS. NextDNS är en katalog där du bestämmer vad som inte går att slå upp. Då kan du blockera till exempel TikTok i både appen och webbläsaren.",
      "viktigtAttVeta": "NextDNS är ett extra skydd, inte ett lås. Räkna med att barnet kan stänga av det. Använd det tillsammans med Skärmtid eller Family Link, och kräv godkännande för nya appar så att barnet inte kan installera ett VPN.",
      "pris": "Gratis upp till 300 000 uppslag i månaden. Därefter slutar filtret att fungera till nästa månad. Obegränsad användning kostar 25 kr i månaden eller 250 kr om året (december 2026).",
      "avsnitt": [
        {
          "rubrik": "1. Skapa ditt filter",
          "steg": [
            "Gå till my.nextdns.io på din egen telefon eller dator och skapa ett konto.",
            "Öppna Föräldrakontroll.",
            "Lägg till det du vill blockera under Webbplatser, appar och spel, till exempel TikTok, Snapchat eller Instagram.",
            "Blockera kategorier som porr, spel om pengar och dejting.",
            "Slå på Framtvinga SafeSearch.",
            "Slå på ”Blockera metoder för att kringgå filtrering”."
          ],
          "tips": "NextDNS blockerar hela tjänster. Det går alltså inte att blockera bara Shorts och behålla resten av YouTube."
        },
        {
          "rubrik": "2. Skydda barnets integritet",
          "steg": [
            "Öppna Inställningar i NextDNS och gå till loggarna.",
            "Stäng av loggar, eller välj kort lagringstid.",
            "Välj Europeiska unionen som lagringsplats om loggarna är på. Standard är USA."
          ]
        },
        {
          "rubrik": "3a. Installera på iPhone",
          "steg": [
            "Öppna apple.nextdns.io på barnets telefon och skapa en profil med ditt NextDNS-ID.",
            "Ladda ner profilen.",
            "Öppna Inställningar, tryck på den nedladdade profilen och välj Installera.",
            "Stäng av Privat reläservice i iCloud om ni har det, eftersom det kan störa filtret."
          ]
        },
        {
          "rubrik": "3b. Installera på Android",
          "steg": [
            "Öppna Inställningar > Nätverk och internet > Privat DNS på barnets telefon.",
            "Välj värdnamn för leverantör av privat DNS.",
            "Skriv in adressen från NextDNS. Den ser ut så här: xxxxxx.dns.nextdns.io.",
            "Tryck på Spara."
          ],
          "tips": "På Samsung finns inställningen under Anslutningar > Fler anslutningsinställningar."
        },
        {
          "rubrik": "4. Testa",
          "steg": [
            "Försök öppna en blockerad webbplats på wifi.",
            "Stäng av wifi och testa igen med mobildata.",
            "Gör om testet då och då för att se att filtret fortfarande är på."
          ]
        }
      ],
      "omNagotInteFungerar": "Inloggningssidor för wifi på till exempel tåg och hotell kan krångla. Stäng av filtret tillfälligt, logga in och slå på det igen. Om en app slutar fungera kan du tillåta dess adress i NextDNS."
    },
    "prataMedBarnet": "Berätta vilka spärrar du har satt och varför. Spärrar fungerar bäst när barnet vet att de finns och kan be om undantag. Gå igenom dem tillsammans när barnet blir äldre.",
    "kallor": [
      {
        "titel": "Apple: barnets begränsningar",
        "url": "https://support.apple.com/sv-se/105121"
      },
      {
        "titel": "Apple: Skärmtid för barn",
        "url": "https://support.apple.com/sv-se/108806"
      },
      {
        "titel": "Apple: webbplatser",
        "url": "https://support.apple.com/sv-se/127512"
      },
      {
        "titel": "Apple: skapa barnkonto",
        "url": "https://support.apple.com/102617"
      },
      {
        "titel": "Apple: lösenkod för Skärmtid",
        "url": "https://support.apple.com/126533"
      },
      {
        "titel": "Google: börja med Family Link",
        "url": "https://support.google.com/families/answer/7101025?hl=sv"
      },
      {
        "titel": "Google: godkänna köp",
        "url": "https://support.google.com/families/answer/7039872?hl=sv"
      },
      {
        "titel": "Google: hantera appar",
        "url": "https://support.google.com/families/answer/7103028?hl=sv"
      },
      {
        "titel": "Google: skärmtid",
        "url": "https://support.google.com/families/answer/7103340?hl=sv"
      },
      {
        "titel": "Google: webbfilter",
        "url": "https://support.google.com/families/answer/7087030?hl=sv"
      },
      {
        "titel": "NextDNS: priser",
        "url": "https://nextdns.io/pricing"
      },
      {
        "titel": "NextDNS: integritet",
        "url": "https://nextdns.io/privacy"
      },
      {
        "titel": "NextDNS: profil för Apple-enheter",
        "url": "https://apple.nextdns.io/"
      }
    ],
    "granskning": {
      "status": "kallkontrollerad",
      "senastKontrollerad": "2026-12-27"
    }
  }
};
