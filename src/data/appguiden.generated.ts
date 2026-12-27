// GENERERAD FIL – ändra data/appguiden.json och kör: bun scripts/build-data.mjs
import type { Appguide } from "./types";

export const guide: Appguide = {
  "version": "0.1",
  "sprak": "sv",
  "uppdaterad": "2026-12-27",
  "webbplats": {
    "arbetsnamn": "Appguiden för föräldrar",
    "ingress": "Vilka appar kan du känna dig trygg med på ditt barns telefon? Vi graderar varje app med ett enkelt trafikljus och visar exakt hur vi har tänkt.",
    "malgrupp": "Föräldrar till barn i åldern 9–12 år"
  },
  "regelverk": {
    "introduktion": "Varje app får 0–3 poäng på tre frågor. Ju lägre summa, desto bättre. Vi sätter två betyg: ett för appen som den är när du installerar den, och ett för appen med de bästa inställningarna en förälder kan göra.",
    "kriterier": [
      {
        "id": "pengar",
        "namn": "Pengar",
        "fraga": "Hur tjänar appen pengar?",
        "skala": [
          {
            "poang": 0,
            "beskrivning": "Ingen reklam och inget säljtryck"
          },
          {
            "poang": 1,
            "beskrivning": "Betald app, eller reklam och köp vid sidan av"
          },
          {
            "poang": 2,
            "beskrivning": "Köp i appen driver intäkterna"
          },
          {
            "poang": 3,
            "beskrivning": "Säljer uppmärksamhet: mer tid ger mer pengar"
          }
        ]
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
        "betydelse": "Vi avråder för barn i åldern 9–12 år."
      }
    ],
    "regler": [
      "Inställningar kan bara förbättra dragningskraft och exponering. Affärsmodellen är densamma.",
      "En inställning räknas bara om en förälder kan låsa den.",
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
          "exponering": 2,
          "summa": 8,
          "niva": "rod"
        }
      },
      "detaljer": {
        "omAppen": "TikTok visar korta videor i ett flöde som aldrig tar slut. Appen lär sig snabbt vad som fångar just ditt barn och visar mer av det. Barnet kan också publicera egna videor, kommentera och skicka meddelanden.",
        "affarsmodell": "TikTok är gratis och tjänar främst pengar på reklam. Ju längre barnet tittar, desto mer reklam kan visas.",
        "motivering": {
          "pengar": "Intäkterna bygger på uppmärksamhet: mer tid i appen ger mer pengar.",
          "dragningskraft": "Det oändliga flödet är själva appen. Det går inte att ta bort utan att ta bort TikTok.",
          "exponering": "Vem som helst kan publicera, och algoritmen kan leda barnet till olämpligt innehåll. Föräldrakontroller minskar risken men tar inte bort den."
        },
        "sammanfattning": "TikTok är röd även med bästa möjliga inställningar. EU-kommissionen bötfällde TikTok i december 2026 för appens beroendeframkallande design.",
        "gorSaHar": [
          "Vänta så länge det går.",
          "Om ditt barn ändå har TikTok: koppla ihop era konton med Familjeparkoppling (Family Pairing).",
          "Begränsa vem som kan skicka meddelanden till barnet.",
          "Sätt en tidsgräns i telefonen och håll TikTok utanför sovrummet."
        ],
        "dettaKvarstar": "Flödet finns kvar. En tidsgräns minskar tiden men ändrar inte hur appen fungerar."
      },
      "kallor": [
        {
          "titel": "EU bötfäller TikTok 1,91 miljarder euro (Brussels Times)",
          "url": "https://www.brusselstimes.com/2455289/eu-fines-tiktok-e1-91b-citing-addictive-design-harms-for-minors"
        },
        {
          "titel": "EU-kommissionen om TikToks design",
          "url": "https://digital-strategy.ec.europa.eu/sv/news/commission-preliminarily-finds-tiktoks-addictive-design-breach-digital-services-act"
        }
      ],
      "granskning": {
        "status": "utkast",
        "senastKontrollerad": "2026-12-27"
      }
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
          "exponering": 1,
          "summa": 7,
          "niva": "rod"
        }
      },
      "detaljer": {
        "omAppen": "På Instagram delar man bilder och videor, följer vänner och kända personer och skickar meddelanden. En stor del av appen är Reels, korta videor som väljs ut av en algoritm.",
        "affarsmodell": "Instagram ägs av Meta. Appen är gratis och tjänar pengar på reklam som riktas till användarna.",
        "motivering": {
          "pengar": "Intäkterna bygger på reklam och därmed på att barnet stannar kvar.",
          "dragningskraft": "Flödet och Reels har inget naturligt slut, och vi har inte hittat något sätt för föräldrar att stänga av dem.",
          "exponering": "Tonårskonton har skydd från start. Den som är under 16 behöver en förälders tillåtelse för att ändra dem. Föräldrar kan också välja ett strängare innehållsfilter."
        },
        "sammanfattning": "Skydden för tonåringar är bättre än hos många andra, men det beroendeframkallande flödet finns kvar. Därför är Instagram röd.",
        "gorSaHar": [
          "Vänta tills barnet är minst 13 år.",
          "Kontrollera att rätt födelseår är angivet, så att kontot blir ett tonårskonto.",
          "Slå på föräldratillsyn i Metas Family Center.",
          "Välj det strängaste innehållsfiltret.",
          "Sätt en tidsgräns i telefonen."
        ],
        "dettaKvarstar": "Reels och det rekommenderade flödet finns kvar. Jämförelse och social press går inte att ställa in bort."
      },
      "kallor": [
        {
          "titel": "Metas Family Center om Instagram",
          "url": "https://familycenter.meta.com/our-products/instagram"
        },
        {
          "titel": "Meta om tonårskonton, april 2026",
          "url": "https://about.fb.com/news/2026/04/instagram-expands-teen-accounts-inspired-by-13-content-ratings/"
        }
      ],
      "granskning": {
        "status": "utkast",
        "senastKontrollerad": "2026-12-27"
      }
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
          "dragningskraft": "Streaks skapar press att öppna appen varje dag, och ett videoflöde ligger bredvid chattarna. Vi har inte hittat något sätt för föräldrar att stänga av dem.",
          "exponering": "Användare under 18 kan bara kontaktas av vänner de har godkänt eller personer i telefonboken. Men åldern anges av barnet självt, och polisen nämner Snapchat som en vanlig första kontaktväg när gäng rekryterar unga."
        },
        "sammanfattning": "Snapchat liknar en vanlig meddelandeapp men är byggd för att barnet ska komma tillbaka varje dag. Föräldrar kan se en del, men styra ganska lite.",
        "gorSaHar": [
          "Säg ”inte än” om barnet är under 13 år.",
          "Ange barnets riktiga födelseår, annars kan skydden för unga utebli.",
          "Koppla ihop era konton i Family Center.",
          "Begränsa känsligt innehåll och stäng av svaren från My AI.",
          "Kom överens om att bara godkänna personer som barnet känner i verkligheten.",
          "Sätt en tidsgräns i telefonen."
        ],
        "dettaKvarstar": "Streaks, Spotlight och kartan finns kvar. Föräldrar kan se vilka barnet har kontakt med men inte vad som skrivs."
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
        }
      ],
      "granskning": {
        "status": "kallkontrollerad",
        "senastKontrollerad": "2026-12-27"
      }
    },
    {
      "id": "youtube",
      "namn": "YouTube",
      "kategori": "Video",
      "aldersgrans": "13 år för eget konto; yngre barn via föräldrastyrt konto",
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
          "pengar": 3,
          "dragningskraft": 2,
          "exponering": 1,
          "summa": 6,
          "niva": "orange"
        }
      },
      "detaljer": {
        "omAppen": "På YouTube finns videor om nästan allt. Mycket är lärorikt och roligt, men appen föreslår hela tiden nya videor. Shorts är ett flöde av korta klipp som liknar TikTok.",
        "affarsmodell": "YouTube ägs av Google. Gratisversionen tjänar pengar på reklam. Det finns också ett betalt abonnemang utan de flesta annonser.",
        "motivering": {
          "pengar": "Reklam är grunden i gratisversionen, så längre tittartid ger högre intäkter.",
          "dragningskraft": "Shorts är ett oändligt flöde. Med ett övervakat konto kan en förälder sätta gränsen för Shorts till noll. Rekommendationerna för vanliga videor finns kvar.",
          "exponering": "Vem som helst kan ladda upp videor. Ett övervakat konto filtrerar en del av det olämpliga innehållet."
        },
        "sammanfattning": "YouTube är ett gränsfall. Utan inställningar är appen röd, men utan Shorts blir den klart bättre.",
        "gorSaHar": [
          "Skapa ett övervakat konto till barnet via Family Link eller YouTubes Family Center.",
          "Sätt tidsgränsen för Shorts till noll minuter.",
          "Välj innehållsnivå efter barnets ålder.",
          "Stäng av automatisk uppspelning.",
          "Se över webbläsaren också, eftersom YouTube även går att öppna där."
        ],
        "dettaKvarstar": "Appen fortsätter att föreslå nya videor, och reklamen finns kvar i gratisversionen."
      },
      "kallor": [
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
        }
      ],
      "granskning": {
        "status": "utkast",
        "senastKontrollerad": "2026-12-27"
      }
    },
    {
      "id": "youtube-kids",
      "namn": "YouTube Kids",
      "kategori": "Video",
      "aldersgrans": "Ingen egen åldersgräns bekräftad; gjord för barn",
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
          "pengar": 3,
          "dragningskraft": 1,
          "exponering": 0,
          "summa": 4,
          "niva": "gul"
        }
      },
      "detaljer": {
        "omAppen": "YouTube Kids är en egen app med videor som ska passa barn. Föräldern skapar en profil och väljer innehållsnivå. Det strängaste läget visar bara sådant som föräldern själv har godkänt.",
        "affarsmodell": "Appen är gratis och tjänar pengar på reklam. Den ägs av Google.",
        "motivering": {
          "pengar": "Appen finansieras av reklam, även om den är gjord för barn.",
          "dragningskraft": "Appen föreslår nya videor. I läget ”Endast godkänt innehåll” kan barnet varken söka eller få fria rekommendationer.",
          "exponering": "Filtren är automatiska och kan missa olämpliga videor. Med endast godkänt innehåll bestämmer föräldern vad som visas."
        },
        "sammanfattning": "Ett bättre val än vanliga YouTube för yngre barn, särskilt om du själv väljer kanalerna.",
        "gorSaHar": [
          "Välj ”Endast godkänt innehåll” i barnets profil.",
          "Välj ut kanaler och videor tillsammans.",
          "Stäng av automatisk uppspelning.",
          "Använd appens timer."
        ],
        "dettaKvarstar": "Reklamen finns kvar. Korta klipp från godkända kanaler kan fortfarande visas."
      },
      "kallor": [
        {
          "titel": "YouTube Kids information till föräldrar",
          "url": "https://www.youtube.com/intl/ALL_in/kids/parent-resources/"
        }
      ],
      "granskning": {
        "status": "utkast",
        "senastKontrollerad": "2026-12-27"
      }
    },
    {
      "id": "webblasare",
      "namn": "Webbläsaren (Safari och Chrome)",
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
          "dragningskraft": 2,
          "exponering": 2,
          "summa": 5,
          "niva": "orange"
        },
        "alternativ": {
          "namn": "Endast godkända webbplatser",
          "beskrivning": "Om barnet bara kan öppna webbplatser som du har godkänt blir webbläsaren gul.",
          "pengar": 1,
          "dragningskraft": 1,
          "exponering": 1,
          "summa": 3,
          "niva": "gul"
        }
      },
      "detaljer": {
        "omAppen": "Webbläsaren finns redan i telefonen när du köper den. Den behövs för skola och information, men ger också tillgång till allt på nätet. Många appar som du har blockerat går att öppna som webbplatser i stället.",
        "affarsmodell": "Webbläsaren är gratis. Google tjänar pengar på sökreklam, och Apple får betalt för att ha Google som sökmotor i Safari. Själva webbläsaren visar normalt ingen egen reklam.",
        "motivering": {
          "pengar": "Reklamintäkterna finns runt webbläsaren men styr inte själva verktyget.",
          "dragningskraft": "Utan spärrar går det att öppna TikTok och andra oändliga flöden. Ett filter kan blockera de sajterna.",
          "exponering": "Utan spärrar finns ingen gräns för vad barnet kan hitta. Ett filter stoppar mycket men inte allt."
        },
        "sammanfattning": "En webbläsare utan spärrar är en av de största riskerna i telefonen. Med rätt spärrar kan den fungera bra.",
        "gorSaHar": [
          "iPhone: gå till Skärmtid och begränsa webbinnehåll.",
          "Android: öppna Family Link och välj inställningar för Chrome.",
          "Tillåt bara godkända webbplatser för yngre barn.",
          "Lägg gärna till ett DNS-filter som blockerar olämpliga sajter.",
          "Blockera webbversionerna av de appar som barnet inte får använda."
        ],
        "dettaKvarstar": "Inget filter är heltäckande. Ett DNS-filter i hemmets nät gäller inte när barnet använder mobildata."
      },
      "kallor": [
        {
          "titel": "Google om Chrome och barnets konto",
          "url": "https://support.google.com/families/answer/7087030?hl=en"
        }
      ],
      "granskning": {
        "status": "utkast",
        "senastKontrollerad": "2026-12-27"
      }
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
          "dragningskraft": 2,
          "exponering": 3,
          "summa": 6,
          "niva": "orange"
        },
        "medBastaInstallningar": {
          "pengar": 1,
          "dragningskraft": 2,
          "exponering": 2,
          "summa": 5,
          "niva": "orange"
        }
      },
      "detaljer": {
        "omAppen": "Discord består av grupper som kallas servrar. En server kan vara fem klasskamrater eller tusentals okända. Man skriver, pratar och delar skärm, ofta medan man spelar.",
        "affarsmodell": "Grundversionen är gratis. Discord säljer abonnemanget Nitro och visar sponsrade uppdrag.",
        "motivering": {
          "pengar": "Abonnemang är en viktig inkomst, och reklamen ligger vid sidan av.",
          "dragningskraft": "Ständiga notiser och konversationer som aldrig tar slut gör det svårt att lägga ifrån sig appen.",
          "exponering": "På öppna servrar möter barnet okända människor. Föräldrar kan följa aktiviteten men inte ta bort barnet från en server."
        },
        "sammanfattning": "Discord med några kända vänner är något helt annat än Discord på öppna servrar. Appen skiljer inte tydligt på dem.",
        "gorSaHar": [
          "Vänta tills barnet är minst 13 år.",
          "Koppla ihop era konton i Family Center.",
          "Gå igenom vilka servrar barnet är med i.",
          "Tillåt bara servrar med personer som barnet känner.",
          "Stäng av direktmeddelanden från okända."
        ],
        "dettaKvarstar": "Barnet kan fortfarande gå med i nya servrar. Du ser aktivitet men inte innehållet i meddelanden."
      },
      "kallor": [
        {
          "titel": "Discords ålderskontroll (TechCrunch)",
          "url": "https://techcrunch.com/2026/02/09/discord-to-roll-out-age-verification-next-month-for-full-access-to-its-platform/"
        }
      ],
      "granskning": {
        "status": "utkast",
        "senastKontrollerad": "2026-12-27"
      }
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
        "dettaKvarstar": "Belöningar, tidsbegränsade erbjudanden och köp av slumpmässigt innehåll finns kvar i många spel. För 13–15-åringar har föräldrar färre kontroller."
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
      }
    },
    {
      "id": "fortnite",
      "namn": "Fortnite",
      "kategori": "Spel",
      "aldersgrans": "PEGI-märkning ska kontrolleras",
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
        "affarsmodell": "Spelet är gratis. Epic Games tjänar pengar på utseenden, danser och säsongspass som köps med valutan V-Bucks.",
        "motivering": {
          "pengar": "Köp i spelet är den viktigaste inkomsten.",
          "dragningskraft": "Säsonger, dagliga uppdrag och erbjudanden som försvinner lockar barnet tillbaka.",
          "exponering": "Man spelar med okända och kan prata med dem. Föräldern kan begränsa eller stänga av röst- och textchatt."
        },
        "sammanfattning": "Fortnite kan vara riktigt socialt och roligt, men butiken och säsongerna är byggda för att hålla kvar barnet.",
        "gorSaHar": [
          "Ange barnets riktiga ålder när kontot skapas.",
          "Skapa en PIN-kod för föräldrakontroll hos Epic Games.",
          "Begränsa röst- och textchatt till vänner eller ingen.",
          "Kräv godkännande för köp.",
          "Kom överens om att spela klart matchen innan det är dags att sluta."
        ],
        "dettaKvarstar": "Butiken, säsongspasset och pressen att ha rätt utseende finns kvar."
      },
      "kallor": [
        {
          "titel": "Guide till föräldrakontroll i Fortnite (Engaged Family Gaming)",
          "url": "https://engagedfamilygaming.com/fortnite-parental-controls/"
        }
      ],
      "granskning": {
        "status": "utkast",
        "senastKontrollerad": "2026-12-27"
      }
    },
    {
      "id": "brawl-stars",
      "namn": "Brawl Stars",
      "kategori": "Spel",
      "aldersgrans": "13 år enligt uppgift om villkoren; butikernas märkning varierar",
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
        "affarsmodell": "Spelet är gratis. Supercell tjänar pengar på köp av valuta, figurer, utseenden och säsongspass.",
        "motivering": {
          "pengar": "Köp i spelet är grunden i affärsmodellen.",
          "dragningskraft": "Korta matcher, belöningar och tidsbegränsade händelser gör det lätt att ta en match till.",
          "exponering": "Den största risken är chatten i klubbar, där barnet kan möta okända."
        },
        "sammanfattning": "Själva spelet är ganska oskyldigt. Problemet är belöningarna och de ständiga erbjudandena.",
        "gorSaHar": [
          "Kräv lösenord för alla köp i telefonen, eller stäng av köp helt.",
          "Stäng av textchatten i spelets inställningar.",
          "Låt barnet bara vara med i klubbar med vänner.",
          "Bestäm antal matcher i stället för bara minuter."
        ],
        "dettaKvarstar": "Belöningssystemet går inte att stänga av. Köpspärrar i telefonen ändrar inte hur spelet är byggt."
      },
      "kallor": [
        {
          "titel": "Norska Balansebarn om Brawl Stars",
          "url": "https://www.balansebarn.no/en/app-guide/brawl-stars"
        },
        {
          "titel": "Säkerhetsinställningar för föräldrar",
          "url": "https://childrenofthedigitalage.org/information-guides-for-parents/brawl-stars-safety-settings/"
        }
      ],
      "granskning": {
        "status": "utkast",
        "senastKontrollerad": "2026-12-27"
      }
    },
    {
      "id": "whatsapp",
      "namn": "WhatsApp",
      "kategori": "Meddelanden",
      "aldersgrans": "13 år; föräldrastyrda konton för yngre håller på att införas",
      "kortBeskrivning": "Meddelanden och samtal med vänner och familj, men numera också kanaler och reklam.",
      "betyg": {
        "somInstallerad": {
          "pengar": 1,
          "dragningskraft": 1,
          "exponering": 2,
          "summa": 4,
          "niva": "gul"
        },
        "medBastaInstallningar": {
          "pengar": 1,
          "dragningskraft": 1,
          "exponering": 1,
          "summa": 3,
          "niva": "gul"
        },
        "alternativ": {
          "namn": "Föräldrastyrt konto för barn under 13",
          "beskrivning": "Ett föräldrastyrt konto saknar Kanaler, Status och reklam. Vi har inte kunnat bekräfta att det finns i Sverige ännu.",
          "pengar": 1,
          "dragningskraft": 0,
          "exponering": 1,
          "summa": 2,
          "niva": "gron"
        }
      },
      "detaljer": {
        "omAppen": "WhatsApp används för meddelanden, samtal och gruppchattar. Under fliken Uppdateringar finns även Status och Kanaler, där man kan följa företag och kända personer.",
        "affarsmodell": "WhatsApp ägs av Meta och är gratis. Intäkterna kommer bland annat från företagstjänster och från reklam under Uppdateringar. Reklamen visas inte bland de privata chattarna.",
        "motivering": {
          "pengar": "Reklamen är skild från de privata chattarna.",
          "dragningskraft": "Chattarna har inget oändligt flöde, men Kanaler och notiser drar till sig uppmärksamhet.",
          "exponering": "Den som har barnets nummer kan ta kontakt, och stora gruppchattar kan bli hårda. Med rätt inställningar minskar risken."
        },
        "sammanfattning": "En bra app för att hålla kontakten, men den har fått fler funktioner som liknar sociala medier.",
        "gorSaHar": [
          "Låt bara kontakter lägga till barnet i grupper.",
          "Tysta samtal från okända.",
          "Dölj profilbild och senast sedd för okända.",
          "Prata om hur man beter sig i gruppchattar.",
          "Undersök om föräldrastyrt konto är tillgängligt för ditt barn."
        ],
        "dettaKvarstar": "Kanaler och Status finns kvar i vanliga konton. Barnet kan själv ändra inställningarna i ett vanligt konto."
      },
      "kallor": [
        {
          "titel": "WhatsApp om föräldrastyrda konton",
          "url": "https://blog.whatsapp.com/introducing-parent-managed-accounts-on-whatsapp?lang=sv"
        },
        {
          "titel": "Meta om reklam under Uppdateringar",
          "url": "https://about.fb.com/news/2025/06/helping-you-find-more-channels-businesses-on-whatsapp/"
        }
      ],
      "granskning": {
        "status": "utkast",
        "senastKontrollerad": "2026-12-27"
      }
    },
    {
      "id": "chatgpt",
      "namn": "ChatGPT",
      "kategori": "AI-assistent",
      "aldersgrans": "13 år",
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
          "pengar": 1,
          "dragningskraft": 1,
          "exponering": 2,
          "summa": 4,
          "niva": "gul"
        }
      },
      "detaljer": {
        "omAppen": "ChatGPT svarar på frågor, förklarar skoluppgifter, skriver texter och skapar bilder. Den låter säker även när den har fel. Vissa unga använder den också för att prata om känslor.",
        "affarsmodell": "Grundversionen är gratis, och OpenAI säljer abonnemang med fler funktioner. Reklam förekommer i vissa versioner. Enligt en uppgift visas den inte för tonåringar.",
        "motivering": {
          "pengar": "Abonnemang är en viktig inkomst.",
          "dragningskraft": "Det finns inget flöde, men appen är alltid tillgänglig och lätt att fastna i ett samtal med.",
          "exponering": "Svaren kan vara felaktiga eller olämpliga, och barnet kan börja lita på AI:n som på en vän. Tonåringen kan själv koppla bort föräldern, så kontrollerna ger inget poängavdrag."
        },
        "sammanfattning": "Användbar tillsammans med en vuxen, men inte en ersättning för människor. Organisationen Common Sense Media bedömde i oktober 2026 tonårsversionen som en oacceptabel risk, vilket är strängare än vårt betyg.",
        "gorSaHar": [
          "Vänta tills barnet är minst 13 år.",
          "Koppla ihop era konton och ställ in tysta timmar.",
          "Använd den tillsammans i början.",
          "Lär barnet att kontrollera viktiga svar.",
          "Prata om att en AI inte är en vän eller terapeut."
        ],
        "dettaKvarstar": "Du kan inte läsa barnets konversationer, och barnet kan koppla bort ditt konto."
      },
      "kallor": [
        {
          "titel": "OpenAI om ChatGPT för tonåringar",
          "url": "https://openai.com/index/chatgpt-for-teens/"
        },
        {
          "titel": "Common Sense Medias riskbedömning",
          "url": "https://institute.commonsensemedia.org/sites/default/files/risk-assessments/csm-ai-risk-assessment-chatgpt-for-teens-10052026.pdf"
        }
      ],
      "granskning": {
        "status": "utkast",
        "senastKontrollerad": "2026-12-27"
      }
    },
    {
      "id": "duolingo",
      "namn": "Duolingo",
      "kategori": "Lärande",
      "aldersgrans": "Regler för yngre barn ska kontrolleras",
      "kortBeskrivning": "Lär dig språk i korta lektioner, med streaks som ska få dig att komma tillbaka.",
      "betyg": {
        "somInstallerad": {
          "pengar": 1,
          "dragningskraft": 2,
          "exponering": 0,
          "summa": 3,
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
        "affarsmodell": "Grundversionen är gratis. Den största delen av intäkterna kommer från abonnemang. Gratisversionen visar också reklam.",
        "motivering": {
          "pengar": "Abonnemang står för merparten av intäkterna.",
          "dragningskraft": "Streaks, topplistor och påminnelser är starka krokar, även om syftet är att barnet ska lära sig något.",
          "exponering": "Innehållet är kontrollerat, och risken för kontakt med okända är liten."
        },
        "sammanfattning": "En nyttig app med samma sorts knep som sociala medier. Pressen att hålla sin streak kan bli stressande.",
        "gorSaHar": [
          "Stäng av eller begränsa notiser.",
          "Prata om att det är okej att bryta en streak.",
          "Bestäm en lagom mängd, till exempel en lektion om dagen."
        ],
        "dettaKvarstar": "Streaks och topplistor är en del av appen."
      },
      "kallor": [
        {
          "titel": "Duolingos kvartalsrapport, tredje kvartalet 2026",
          "url": "https://www.sec.gov/Archives/edgar/data/0001562088/000162828026069474/q3fy26duolingo9-30x26share.htm"
        }
      ],
      "granskning": {
        "status": "utkast",
        "senastKontrollerad": "2026-12-27"
      }
    },
    {
      "id": "minecraft",
      "namn": "Minecraft",
      "kategori": "Spel",
      "aldersgrans": "PEGI-märkning ska kontrolleras",
      "kortBeskrivning": "Ett kreativt byggspel utan slut, bäst ensam eller med vänner man känner.",
      "betyg": {
        "somInstallerad": {
          "pengar": 1,
          "dragningskraft": 1,
          "exponering": 2,
          "summa": 4,
          "niva": "gul"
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
        "omAppen": "I Minecraft bygger man, utforskar och överlever i en värld av block. Det går att spela ensam, med vänner eller på öppna servrar med okända. Spelet uppmuntrar kreativitet och samarbete.",
        "affarsmodell": "Man köper spelet en gång. Microsoft tjänar också pengar på extra innehåll i en butik och på abonnemang för egna servrar.",
        "motivering": {
          "pengar": "Spelet är betalt, och de extra köpen ligger vid sidan av.",
          "dragningskraft": "Det är lätt att vilja bygga lite till, men spelet pressar inte barnet att komma tillbaka varje dag.",
          "exponering": "Öppna servrar innebär chatt med okända. Utan flerspelarläge försvinner den risken."
        },
        "sammanfattning": "Ett av de bästa spelen för barn, så länge du har koll på vilka de spelar med.",
        "gorSaHar": [
          "Skapa ett barnkonto i din Microsoft-familjegrupp.",
          "Låt flerspelarläget vara avstängt, eller tillåt bara vänner.",
          "Undvik öppna servrar.",
          "Kräv godkännande för köp."
        ],
        "dettaKvarstar": "Betyget med bästa inställningar gäller utan flerspelarläge. Spel med kända vänner ger en liten ökad risk."
      },
      "kallor": [
        {
          "titel": "Minecrafts guide för föräldrar",
          "url": "https://www.minecraft.net/en-us/article/parents--guide-minecraft"
        }
      ],
      "granskning": {
        "status": "utkast",
        "senastKontrollerad": "2026-12-27"
      }
    },
    {
      "id": "spotify",
      "namn": "Spotify",
      "kategori": "Musik",
      "aldersgrans": "Kontrolleras för Sverige; barnkonton finns för yngre",
      "kortBeskrivning": "Musik och poddar, med möjlighet att filtrera bort grovt språk.",
      "betyg": {
        "somInstallerad": {
          "pengar": 1,
          "dragningskraft": 1,
          "exponering": 1,
          "summa": 3,
          "niva": "gul"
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
        "omAppen": "Spotify har musik, poddar och ljudböcker. Appen innehåller även videor och rekommenderar nytt utifrån vad man lyssnar på.",
        "affarsmodell": "Spotify säljer abonnemang. Den som inte betalar får höra reklam.",
        "motivering": {
          "pengar": "Abonnemang är den viktigaste inkomsten.",
          "dragningskraft": "Appen rekommenderar innehåll och har videor, men barnet behöver sällan titta på skärmen.",
          "exponering": "Viss musik och vissa poddar passar inte barn. Föräldern kan filtrera grovt språk och stänga av video i ett barnkonto."
        },
        "sammanfattning": "Ett tryggt val för de flesta barn, särskilt med ett barnkonto.",
        "gorSaHar": [
          "Skapa ett barnkonto i familjeabonnemanget om det är tillgängligt.",
          "Stäng av innehåll med grovt språk.",
          "Stäng av video och rörliga bilder."
        ],
        "dettaKvarstar": "Rekommendationerna finns kvar."
      },
      "kallor": [
        {
          "titel": "Spotify om familjekontroller, april 2026",
          "url": "https://newsroom.spotify.com/2026-04-09/new-control-young-users-families/"
        },
        {
          "titel": "Spotify om barnkonton, juli 2026",
          "url": "https://newsroom.spotify.com/2026-07-15/managed-accounts-for-families-expansion/"
        }
      ],
      "granskning": {
        "status": "utkast",
        "senastKontrollerad": "2026-12-27"
      }
    },
    {
      "id": "signal",
      "namn": "Signal",
      "kategori": "Meddelanden",
      "aldersgrans": "Ska kontrolleras",
      "kortBeskrivning": "En enkel och privat meddelandeapp utan reklam och utan flöde.",
      "betyg": {
        "somInstallerad": {
          "pengar": 0,
          "dragningskraft": 0,
          "exponering": 1,
          "summa": 1,
          "niva": "gron"
        },
        "medBastaInstallningar": {
          "pengar": 0,
          "dragningskraft": 0,
          "exponering": 1,
          "summa": 1,
          "niva": "gron"
        }
      },
      "detaljer": {
        "omAppen": "Signal används för meddelanden, samtal och gruppchattar. Allt är krypterat. Det finns ingen reklam och inga rekommenderade videor.",
        "affarsmodell": "Signal drivs av en ideell stiftelse och finansieras främst av donationer. Appen säljer inte reklam.",
        "motivering": {
          "pengar": "Ingen reklam och inget säljtryck.",
          "dragningskraft": "Inget flöde, inga streaks och inga belöningar.",
          "exponering": "Okända kan skicka en meddelandeförfrågan om de har barnets nummer, men barnet måste godkänna den."
        },
        "sammanfattning": "Det enklaste valet för den som bara vill kunna skriva och ringa. Nackdelen är att färre vänner kanske har appen.",
        "gorSaHar": [
          "Välj ”Ingen” för vem som kan hitta barnet via telefonnumret.",
          "Lär barnet att bara godkänna personer det känner.",
          "Fråga vännernas föräldrar om fler vill byta till Signal."
        ],
        "dettaKvarstar": "Det finns inga föräldrakontroller i appen som vi känner till, och du kan inte se vad som skrivs."
      },
      "kallor": [
        {
          "titel": "Signal om telefonnummer och integritet",
          "url": "https://support.signal.org/hc/en-us/articles/6829998083994-Phone-Number-Privacy-and-Usernames-Deeper-Dive"
        },
        {
          "titel": "Signals säkerhetsråd",
          "url": "https://support.signal.org/hc/en-us/articles/9932632052378-How-to-protect-yourself-on-Signal"
        }
      ],
      "granskning": {
        "status": "utkast",
        "senastKontrollerad": "2026-12-27"
      }
    },
    {
      "id": "svt-barn",
      "namn": "SVT Barn",
      "kategori": "Video",
      "aldersgrans": "Gjord för barn från 3 år",
      "kortBeskrivning": "Reklamfria barnprogram från SVT, utvalda av människor.",
      "betyg": {
        "somInstallerad": {
          "pengar": 0,
          "dragningskraft": 0,
          "exponering": 0,
          "summa": 0,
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
        "omAppen": "SVT Barn samlar barnprogram från SVT i en egen app. Allt innehåll är gjort eller utvalt för barn. Det finns ingen chatt och inga videor från okända användare.",
        "affarsmodell": "SVT är public service och finansieras via en särskild avgift på skatten. Appen har ingen reklam och inga köp.",
        "motivering": {
          "pengar": "Ingen reklam och inga köp.",
          "dragningskraft": "Programmen har ett tydligt slut, och automatisk uppspelning går att stänga av.",
          "exponering": "Allt innehåll är utvalt för barn, och ingen kan kontakta barnet."
        },
        "sammanfattning": "Ett av de tryggaste valen. Den största frågan är hur mycket skärmtid ni vill ha.",
        "gorSaHar": [
          "Stäng av automatisk uppspelning av nästa avsnitt.",
          "Välj program tillsammans med yngre barn."
        ],
        "dettaKvarstar": "Även bra innehåll är skärmtid. Bestäm gärna i förväg hur många avsnitt det blir."
      },
      "kallor": [
        {
          "titel": "Vad är SVT Barn?",
          "url": "https://www.svt.se/kontakt/vad-ar-svt-barn"
        },
        {
          "titel": "SVT Barn i App Store",
          "url": "https://apps.apple.com/se/app/svt-barn/id848345240"
        }
      ],
      "granskning": {
        "status": "utkast",
        "senastKontrollerad": "2026-12-27"
      }
    }
  ]
};
