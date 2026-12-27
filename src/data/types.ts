export type KriteriumId = "pengar" | "dragningskraft" | "exponering";
export type NivaId = "gron" | "gul" | "orange" | "rod";

export type Betyg = Record<KriteriumId, number> & { summa: number; niva: NivaId };
export type AlternativBetyg = Betyg & { namn: string; beskrivning: string };

export type Kriterium = {
  id: KriteriumId;
  namn: string;
  fraga: string;
  forklaring?: string;
  skala: { poang: number; beskrivning: string }[];
};

export type Niva = {
  id: NivaId;
  namn: string;
  min: number;
  max: number;
  farg: string;
  betydelse: string;
};

export type App = {
  id: string;
  logga?: string;
  namn: string;
  kategori: string;
  aldersgrans: string;
  kortBeskrivning: string;
  betyg: {
    somInstallerad: Betyg;
    medBastaInstallningar: Betyg;
    alternativ?: AlternativBetyg;
  };
  detaljer: {
    omAppen: string;
    affarsmodell: string;
    motivering: Record<KriteriumId, string>;
    problematiskaFunktioner?: { namn: string; beskrivning: string }[];
    sammanfattning: string;
    gorSaHar: string[];
    dettaKvarstar: string;
    lasNerAppen: string;
  };
  kallor: { titel: string; url: string }[];
  granskning: { status: string; senastKontrollerad: string };
};

export type GuideAvsnitt = { rubrik: string; steg: string[]; tips?: string };
export type TelefonPlattform = {
  titel: string;
  version: string;
  avsnitt: GuideAvsnitt[];
  begransningar: string;
};
export type Telefonguide = {
  titel: string;
  slug: string;
  ingress: string;
  viktigast: string[];
  iphone: TelefonPlattform;
  android: TelefonPlattform;
  dns: {
    titel: string;
    webbplats: string;
    vadArDet: string;
    viktigtAttVeta: string;
    pris: string;
    avsnitt: GuideAvsnitt[];
    omNagotInteFungerar: string;
  };
  prataMedBarnet: string;
  kallor: { titel: string; url: string }[];
  granskning: { status: string; senastKontrollerad: string };
};

export type Appguide = {
  version: string;
  sprak: string;
  uppdaterad: string;
  webbplats: { arbetsnamn: string; ingress: string; malgrupp: string };
  regelverk: {
    introduktion: string;
    kriterier: Kriterium[];
    nivaer: Niva[];
    regler: string[];
    omBetygen: string;
  };
  appar: App[];
  telefonguide: Telefonguide;
};
