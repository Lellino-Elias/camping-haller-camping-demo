import type { CampsiteConfig } from "../types";

/**
 * Alpencamping Haller — Riezlern, Kleinwalsertal (Vorarlberg, Österreich).
 * Quelle: eigene Website (camping-haller.at) + Sommer-/Winter-Preislisten (PDF).
 * Inhalte zu 100 % aus der Quelle abgeleitet; Bilder ausschließlich vom Platz selbst.
 * Design FIX: kein theme, heroVariant "center".
 */
const IMG = "/campsites/camping-haller";

const campingHaller: CampsiteConfig = {
  name: "Alpencamping Haller",
  shortName: "Haller",
  slug: "camping-haller",
  ort: "Riezlern",
  region: "Kleinwalsertal",
  brandKind: "Alpencamping",
  regionLong: "Kleinwalsertal · Vorarlberg · Österreich",

  heroVariant: "center",

  claim: "Fantastische Aussichten warten auf dich",
  claimEmphasis: "Fantastische Aussichten",
  emailDetail: "die terrassierte Hanglage hoch über Riezlern",
  intro:
    "Im Herzen des Kleinwalsertals, etwas oberhalb von Riezlern, liegt unser kleiner, familiengeführter Platz — terrassierte Stellplätze, moderne Infrastruktur und ringsum die Berge, für die du herkommst.",

  statement: {
    text: "Hier stehst du in Terrassen über dem Tal — und schaust morgens zuerst auf die Berge.",
    emphasis: "in Terrassen über dem Tal",
  },

  pillars: [
    {
      title: "Terrassen über dem Tal",
      text: "Jeder Platz liegt eben auf einer Sonnenterrasse, mit freiem Blick über Riezlern auf die Berge.",
      image: { src: `${IMG}/gallery-c12feee32b.webp`, alt: "Terrassierte Stellplätze mit Bergpanorama am Alpencamping Haller" },
    },
    {
      title: "Bergbahn Unlimited gratis",
      text: "Ab der ersten Nacht fährst du kostenlos auf alle offenen Bergbahnen — das Ticket ist inklusive.",
      image: { src: `${IMG}/gallery-5426171608.webp`, alt: "Bergbahn-Gondel über dem Platz im Kleinwalsertal" },
    },
    {
      title: "Familiär geführt",
      text: "Wolfram Haller führt den kleinen Platz persönlich — überschaubar, ruhig und ohne Party-Trubel.",
      image: { src: `${IMG}/gallery-67c7664ec6.webp`, alt: "Familie beim Camping am Alpencamping Haller" },
    },
  ],

  usps: [
    "Bergbahn Unlimited gratis",
    "Terrassierte Stellplätze",
    "Familiär geführt",
    "Walserbus inklusive",
    "Hunde willkommen",
    "WLAN & Duschen inklusive",
  ],

  trust: {
    heading: "Klein, persönlich, mittendrin in den Bergen",
    headingEmphasis: "mittendrin in den Bergen",
    intro:
      "Wolfram Haller führt den Platz persönlich und überschaubar — kein Party-Camping, sondern Ruhe ab 22 Uhr und alles Wichtige in kurzer Reichweite. Bergbahn Unlimited und Walserbus sind ab der ersten Nacht inklusive.",
  },

  awards: [],

  saison: { von: "Mai", bis: "Oktober" },

  hero: {
    aerial: { src: `${IMG}/gallery-1c93652af0.webp`, alt: "Wohnmobile auf den Terrassenplätzen des Alpencamping Haller mit Bergpanorama" },
  },

  breather: {
    image: { src: `${IMG}/gallery-63d9f10262.webp`, alt: "Abendstimmung beim Camping über dem Kleinwalsertal" },
    line: "Abende, an denen die Berge langsam dunkel werden.",
  },

  camping: {
    heading: "Dein Platz im Kleinwalsertal",
    intro:
      "Vom terrassierten Stellplatz bis zum Skiraum: hier ist alles modern, gepflegt und nah beieinander — für Sommer wie Winter.",
    features: [
      {
        title: "Terrassierte Stellplätze",
        text: "Eben angelegte Terrassenplätze mit Strom und Wasser — und vor jedem Vorzelt das offene Bergpanorama.",
        image: { src: `${IMG}/gallery-d390ff3b75.webp`, alt: "Terrassierter Stellplatz mit Wohnmobil und Bergblick" },
      },
      {
        title: "Gemütlicher Aufenthaltsraum",
        text: "Eine warme Holzstube zum Aufwärmen, Spielen und Zusammensitzen, wenn es draußen einmal kühler wird.",
        image: { src: `${IMG}/gallery-893bdbfe6c.webp`, alt: "Holzvertäfelter Aufenthaltsraum am Alpencamping Haller" },
      },
      {
        title: "Ski- & Trockenraum",
        text: "Beheizter Ski- und Trockenraum mit Schuhwärmern — nasse Ausrüstung trocknet über Nacht von selbst.",
        image: { src: `${IMG}/gallery-41d190b8b8.webp`, alt: "Beheizter Ski- und Trockenraum mit Schuhwärmern" },
      },
      {
        title: "Fahrrad- & E-Bike-Keller",
        text: "Abschließbarer Fahrradkeller mit Reparaturstand und Ladeplätzen fürs E-Bike, gleich neben dem Platz.",
        image: { src: `${IMG}/activity-965350b108.webp`, alt: "Fahrradkeller mit Reparaturstand am Alpencamping Haller" },
      },
      {
        title: "Bergquellwasser am Platz",
        text: "Frisches Bergquellwasser direkt aus den Alpen — gratis am Platz, einfach die Flasche auffüllen.",
        image: { src: `${IMG}/gallery-1f8573e113.webp`, alt: "Wasserstelle mit Bergquellwasser am Alpencamping Haller" },
      },
      {
        title: "Sonnige Panoramalage",
        text: "Sonnige Hanglage hoch über Riezlern, mit freiem Blick über das Tal und auf die umliegenden Gipfel.",
        image: { src: `${IMG}/gallery-465c661682.webp`, alt: "Panoramablick über die Stellplätze ins Kleinwalsertal" },
      },
    ],
  },

  kinder: {
    heading: "Abenteuerland für die Kleinen",
    intro:
      "Spielplatz oberhalb der Terrassen, ein Spielraum für Regentage und jede Menge Platz zum Toben — die Kleinen langweilen sich hier nicht.",
    features: [
      {
        title: "Naturspielplatz",
        text: "Der Naturspielplatz aus Holz liegt oberhalb der Stellplätze und ist den ganzen Sommer geöffnet.",
        image: { src: `${IMG}/kids-e6233d78d4.webp`, alt: "Naturspielplatz aus Holz am Alpencamping Haller" },
      },
      {
        title: "Spielraum für Regentage",
        text: "Tischkicker, Sitzsäcke und Musik im Aufenthaltsraum — der Treffpunkt für Kinder an Regentagen.",
        image: { src: `${IMG}/gallery-d105577bb2.webp`, alt: "Tischkicker im Aufenthaltsraum am Alpencamping Haller" },
      },
    ],
  },

  aktivitaeten: {
    heading: "Das Kleinwalsertal beginnt am Platz",
    intro:
      "Wandern, Biken, Baden oder mit der Bergbahn hinauf — die schönsten Ecken des Tals erreichst du dank Bergbahn Unlimited und Walserbus bequem ab dem Platz.",
    items: [
      {
        title: "Wandern & Bergtouren",
        text: "Vom gemütlichen Talweg bis zur Gipfeltour — markierte Wege starten rund um Riezlern.",
        image: { src: `${IMG}/activity-0b73f894a3.webp`, alt: "Wanderer auf einem Grat über dem Kleinwalsertal" },
      },
      {
        title: "Mountainbiken & E-Bike",
        text: "Touren und Trails durchs ganze Tal, dazu E-Bike-Ladeplätze und ein Bikekeller am Platz.",
        image: { src: `${IMG}/activity-d13d189e36.webp`, alt: "Mountainbiker beim Rasten im Kleinwalsertal" },
      },
      {
        title: "Sommer-Bergbahnen",
        text: "Mit Bergbahn Unlimited fährst du ab der ersten Nacht kostenlos auf alle offenen Bergbahnen.",
        image: { src: `${IMG}/activity-c231715725.webp`, alt: "Sommer-Bergbahn im Kleinwalsertal" },
      },
      {
        title: "Erlebnisbad Riezlern",
        text: "Das Freibad in Riezlern mit Liegewiese und Rutsche liegt nur wenige Minuten entfernt.",
        image: { src: `${IMG}/gallery-74842455b6.webp`, alt: "Freibad in Riezlern mit Liegewiese" },
      },
    ],
  },

  anreise: {
    heading: "Über Oberstdorf ins Tal",
    modes: [
      {
        title: "Mit dem Auto",
        text: "Das Kleinwalsertal erreichst du nur über Oberstdorf (B19/B201) — von dort sind es wenige Minuten nach Riezlern, dann dem Köpfleweg folgen.",
      },
      {
        title: "Mit der Bahn",
        text: "Nächster Bahnhof ist Oberstdorf; von dort bringen dich Bus oder Taxi ins Tal — vor Ort bist du mit dem Walserbus gratis unterwegs.",
      },
      {
        title: "Mit dem Flugzeug",
        text: "Die Flughäfen Memmingen und Friedrichshafen liegen jeweils rund eine Autostunde entfernt.",
      },
    ],
  },

  galerie: {
    heading: "Aussichten, die bleiben",
    headingEmphasis: "Aussichten",
    intro: "Ein paar Eindrücke vom Platz und aus dem Tal — Sommer wie Winter.",
    tag: "Kleinwalsertal · Sommer & Winter",
    moreCount: 24,
    images: [
      { src: `${IMG}/gallery-e77d428963.webp`, alt: "Gäste genießen den Bergblick vom Wohnmobil mit E-Bikes am Platz" },
      { src: `${IMG}/gallery-a80565a683.webp`, alt: "Stellplätze mit Blick auf die Kirche von Riezlern" },
      { src: `${IMG}/gallery-62440625df.webp`, alt: "Hund auf der Bergwiese über dem Kleinwalsertal" },
      { src: `${IMG}/amenity-40104330fe.webp`, alt: "Modernes, helles Sanitärgebäude am Alpencamping Haller" },
    ],
  },

  booking: {
    heading: "Sichere dir deinen Platz über dem Tal",
    headingEmphasis: "über dem Tal",
    intro:
      "Sag uns Zeitraum und Personen — Wolfram Haller meldet sich persönlich mit deiner Verfügbarkeit.",
    pricesArePlaceholder: false,
    priceNote:
      "Sommer 2026 (22.05.–31.10.): Stellplatz € 16 plus Erwachsener € 15,70, Kind 5–13 J. € 12 — inkl. Bergbahn Unlimited, Walserbus, WLAN & Duschen; zzgl. Gästetaxe € 4,40 p. P. ab 14 J. und Strom € 1/kWh. Ab 8 Nächten 3 %, ab 15 Nächten 10 % Rabatt.",
    highlight: {
      title: "Bergbahn Unlimited inklusive",
      text: "Ab der ersten Nacht gratis auf alle offenen Bergbahnen in Oberstdorf und im Kleinwalsertal.",
    },
    categories: [
      { id: "stellplatz", label: "Stellplatz (2 Pers.)", perNight: 47.40, perExtraGuest: 15.70 },
    ],
  },

  kontakt: {
    tel: "+43 5517 5343",
    telHref: "tel:+4355175343",
    mail: "info@camping-haller.at",
    adresse: "Köpfleweg 10a · A-6991 Riezlern · Kleinwalsertal",
    coords: { lat: 47.3564316, lng: 10.1873979 },
  },

  languages: ["DE"],

  nav: [
    { label: "Camping", href: "#camping", children: [
      { label: "Stellplätze", href: "#camping" },
      { label: "Aufenthalt", href: "#camping" },
    ]},
    { label: "Familie", href: "#kinder" },
    { label: "Aktiv", href: "#aktivitaeten" },
    { label: "Preise & Anreise", href: "#booking", children: [
      { label: "Preise", href: "#booking" },
      { label: "Anreise", href: "#anreise" },
    ]},
  ],
};

export default campingHaller;
