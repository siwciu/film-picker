// Katalog filmlooków GRKit v1.7.3 i silnik rekomendacji FilmPicker.
//
// Każdy film ma macierz dopasowania `fit` w skali 0–3 dla trzech osi decyzji:
//   subject – główny temat kadru,
//   light   – sytuacja świetlna (pora dnia + pogoda + charakter światła w jednym pytaniu),
//   look    – efekt, jaki fotograf chce uzyskać.
// Brak klucza = 0. Pytanie „kind” (kolor / cz-b) tylko filtruje pulę.
// `tones` = 5 próbek (cień, zieleń, skóra, niebo, światło) przepuszczonych przez tablicę podglądu
// GRKit v1.7.3 (GR III 2.21) — liczone skryptem tools/tones.py, nie wpisywać ręcznie.
// Balans drzewa sprawdza tools/balance.html — uruchom go po każdej zmianie macierzy.

const FILMS = [
  // ── Kolor ────────────────────────────────────────────────────────────────
  {
    id: "aerocolor-iv", grkitId: "aerocolor-iv-v1", name: "Aerocolor IV", kind: "color",
    tones: ["#2a1e1b", "#4c4b2e", "#bca89d", "#6888a4", "#d0d7d9"],
    desc: {
      pl: "Film lotniczy: chłodne, głębokie błękity i wysoki kontrast. Niebo i szkło wychodzą bardzo graficznie.",
      en: "Aerial film: cool, deep blues and high contrast. Skies and glass look strikingly graphic."
    },
    bestFor: {
      pl: "architektura i krajobraz w pełnym słońcu, błękitne niebo",
      en: "architecture and landscapes in full sun, blue skies"
    },
    fit: {
      subject: { architecture: 3, landscape: 3, street: 1 },
      light: { sun: 3, golden: 1 },
      look: { cool: 3, vivid: 2, dramatic: 1 }
    }
  },
  {
    id: "astia-100f", grkitId: "astia-100f-v1", name: "Astia 100F", kind: "color",
    tones: ["#2c2c2b", "#636c49", "#bc9184", "#527388", "#c2bebd"],
    desc: {
      pl: "Slajd o łagodnym kontraście i bardzo wiernej skórze. Spokojny, elegancki kolor bez przesady.",
      en: "A low-contrast slide film with very faithful skin. Calm, elegant colour without exaggeration."
    },
    bestFor: {
      pl: "portret w miękkim świetle, światło z okna, moda",
      en: "portraits in soft light, window light, fashion"
    },
    fit: {
      subject: { portrait: 3, nature: 1 },
      light: { overcast: 3, indoor: 3, golden: 1 },
      look: { natural: 3, soft: 2 }
    }
  },
  {
    id: "ektachrome-e100", grkitId: "ektachrome-e100-v1", name: "Ektachrome E100", kind: "color",
    tones: ["#282624", "#5a6332", "#b79c83", "#607a95", "#c6c4c2"],
    desc: {
      pl: "Czysty, neutralnie-chłodny slajd. Przejrzyste światło, czyste biele i wierne błękity wody i nieba.",
      en: "A clean, neutral-to-cool slide film. Clear light, clean whites and faithful blues of water and sky."
    },
    bestFor: {
      pl: "podróże i pejzaż w dobrym świetle, morze, góry",
      en: "travel and landscapes in good light, sea, mountains"
    },
    fit: {
      subject: { landscape: 2, everyday: 3, nature: 1 },
      light: { sun: 3, overcast: 1 },
      look: { cool: 2, natural: 3 }
    }
  },
  {
    id: "ektar-100", grkitId: "ektar-100-edge-v1", name: "Ektar 100", kind: "color",
    tones: ["#201f22", "#485623", "#c59774", "#4684b1", "#c9cbcc"],
    desc: {
      pl: "Najbardziej nasycony negatyw: soczyste czerwienie i błękity, wyraźny kontrast. Mało łaskawy dla skóry.",
      en: "The most saturated negative: juicy reds and blues, crisp contrast. Not flattering for skin."
    },
    bestFor: {
      pl: "krajobraz i architektura w słońcu, kolorowe miasto",
      en: "landscapes and architecture in sunlight, colourful cities"
    },
    fit: {
      subject: { landscape: 3, architecture: 3, street: 1 },
      light: { sun: 3, golden: 2 },
      look: { vivid: 3, warm: 1, dramatic: 1 }
    }
  },
  {
    id: "eterna-500t", grkitId: "eterna-500t-3523xd-v1", name: "Eterna 500T", kind: "color",
    tones: ["#2f200f", "#504819", "#b29b7e", "#687b96", "#bcc7bb"],
    desc: {
      pl: "Kinowy film tungstenowy Fuji: przygaszone barwy, chłodne cienie, miękki kontrast. Nastrój zamiast efektu.",
      en: "Fuji's tungsten cinema stock: muted colours, cool shadows, gentle contrast. Mood over punch."
    },
    bestFor: {
      pl: "wnętrza, deszczowe ulice, wieczorne sceny w sztucznym świetle",
      en: "interiors, rainy streets, evening scenes under artificial light"
    },
    fit: {
      subject: { street: 2, portrait: 2, everyday: 2 },
      light: { indoor: 3, moody: 3, night: 1, blue: 1 },
      look: { cinematic: 3, cool: 1, soft: 1 }
    }
  },
  {
    id: "fujicolor-c200", grkitId: "c200-premier-v1", name: "Fujicolor C200", kind: "color",
    tones: ["#121616", "#445920", "#d4a16f", "#407dbd", "#d2d3d9"],
    desc: {
      pl: "Prosty film amatorski: lekko chłodny, z zielonkawymi cieniami. Szczery, „pamiątkowy” kolor.",
      en: "A simple consumer film: slightly cool with greenish shadows. Honest, snapshot-style colour."
    },
    bestFor: {
      pl: "codzienność, spacery i zieleń w zwykłym dziennym świetle",
      en: "everyday life, walks and greenery in ordinary daylight"
    },
    fit: {
      subject: { everyday: 3, nature: 2, street: 1 },
      light: { overcast: 3, sun: 1 },
      look: { natural: 2, cool: 2 }
    }
  },
  {
    id: "fuji-160c", grkitId: "fuji-160c-v1", name: "Fuji 160C", kind: "color",
    tones: ["#2c2a24", "#527531", "#c6a690", "#7787a8", "#cdcccc"],
    desc: {
      pl: "Profesjonalny negatyw z mocniejszym kontrastem i nasyceniem niż typowe filmy portretowe, ale nadal z czystą skórą.",
      en: "A professional negative with more contrast and saturation than typical portrait films, yet still clean skin."
    },
    bestFor: {
      pl: "ludzie w dziennym słońcu, imprezy plenerowe, moda",
      en: "people in daylight sun, outdoor events, fashion"
    },
    fit: {
      subject: { portrait: 3, everyday: 2, street: 1 },
      light: { sun: 3, overcast: 1 },
      look: { natural: 2, vivid: 2 }
    }
  },
  {
    id: "gold-200", grkitId: "gold-200-premier-v1", name: "Gold 200", kind: "color",
    tones: ["#131a1a", "#3a5522", "#cc9b7a", "#4d83b3", "#ced1d5"],
    desc: {
      pl: "Ciepłe, złociste tony i żółtawe światła. Klasyczny letni, wakacyjny klimat Kodaka.",
      en: "Warm, golden tones and yellowish highlights. The classic Kodak summer-holiday feel."
    },
    bestFor: {
      pl: "złota godzina, słoneczne ulice, wakacje, jesień",
      en: "golden hour, sunny streets, holidays, autumn"
    },
    fit: {
      subject: { street: 2, everyday: 2, nature: 1 },
      light: { golden: 3, sun: 2 },
      look: { warm: 3, vivid: 1 }
    }
  },
  {
    id: "instax", grkitId: "instax-v1", name: "Instax", kind: "color",
    tones: ["#22151e", "#46452e", "#b9a18c", "#647394", "#c7c7c7"],
    desc: {
      pl: "Wygląd zdjęcia natychmiastowego: podniesione czernie, niski kontrast, lekko chłodne światła.",
      en: "The instant-print look: lifted blacks, low contrast and slightly cool highlights."
    },
    bestFor: {
      pl: "spotkania, imprezy i bliskie kadry we wnętrzu, z fleszem",
      en: "get-togethers, parties and close shots indoors, with flash"
    },
    fit: {
      subject: { everyday: 3, portrait: 2 },
      light: { indoor: 3, blue: 1, night: 1 },
      look: { soft: 3, warm: 1 }
    }
  },
  {
    id: "kodachrome-64", grkitId: "kodachrome-64-v1", name: "Kodachrome 64", kind: "color",
    tones: ["#2c2925", "#5a6939", "#b29383", "#637d8f", "#bfbdb7"],
    desc: {
      pl: "Legenda reportażu: głębokie czerwienie, ciemne błękity i gęsty, wyrazisty kontrast w stylu retro.",
      en: "A documentary legend: deep reds, dark blues and dense, punchy retro contrast."
    },
    bestFor: {
      pl: "ulica i reportaż w ostrym słońcu, podróże w stylu vintage",
      en: "street and documentary in hard sun, vintage-style travel"
    },
    fit: {
      subject: { street: 3, everyday: 1, architecture: 1 },
      light: { sun: 3, golden: 1 },
      look: { warm: 2, vivid: 2, dramatic: 3 }
    }
  },
  {
    id: "portra-160-vc", grkitId: "portra-160-vc-v1", name: "Portra 160 VC", kind: "color",
    tones: ["#172326", "#467044", "#caa48e", "#7191ac", "#d3cccd"],
    desc: {
      pl: "Portra w wersji „vivid color”: żywsze barwy i więcej kontrastu, wciąż przyjazna dla skóry.",
      en: "Portra's “vivid color” variant: livelier colours and more contrast while still kind to skin."
    },
    bestFor: {
      pl: "kolorowy portret w plenerze, ludzie w złotym świetle",
      en: "colourful outdoor portraits, people in golden light"
    },
    fit: {
      subject: { portrait: 3, everyday: 1 },
      light: { golden: 3, sun: 2 },
      look: { vivid: 3, warm: 1 }
    }
  },
  {
    id: "portra-400", grkitId: "portra-400-endura-v1", name: "Portra 400", kind: "color",
    tones: ["#232726", "#565b27", "#b8917a", "#5180a6", "#c4c5c6"],
    desc: {
      pl: "Wzorzec portretowy: ciepła, gładka skóra, szeroka tolerancja i delikatne przejścia tonalne.",
      en: "The portrait benchmark: warm, smooth skin, wide latitude and gentle tonal transitions."
    },
    bestFor: {
      pl: "portret, śluby i ludzie w cieniu lub o zachodzie słońca",
      en: "portraits, weddings and people in shade or at sunset"
    },
    fit: {
      subject: { portrait: 3, everyday: 1 },
      light: { golden: 3, overcast: 2 },
      look: { natural: 2, warm: 2 }
    }
  },
  {
    id: "portra-800", grkitId: "portra-800-push2-v1", name: "Portra 800 +2", kind: "color",
    tones: ["#181c1e", "#405d20", "#ca9367", "#3e7fb2", "#cbccce"],
    desc: {
      pl: "Portra 800 wywołana z przeciągnięciem o 2 EV: cieplej, bardziej kontrastowo i gęściej w kolorze.",
      en: "Portra 800 pushed two stops: warmer, more contrast and denser colour."
    },
    bestFor: {
      pl: "zmierzch, koncerty, ludzie w ciepłym świetle lamp",
      en: "dusk, concerts, people under warm lamplight"
    },
    fit: {
      subject: { portrait: 2, everyday: 2, street: 1 },
      light: { blue: 3, indoor: 2, night: 2 },
      look: { warm: 3, cinematic: 1, dramatic: 1 }
    }
  },
  {
    id: "precisa-100", grkitId: "precisa-100-v1", name: "Precisa 100", kind: "color",
    tones: ["#242223", "#4f643d", "#bb987d", "#466c8b", "#c8c7c8"],
    desc: {
      pl: "Chłodny slajd z turkusowymi błękitami i wyraźnym kontrastem. Świeży, nowoczesny kolor miasta.",
      en: "A cool slide film with turquoise blues and clear contrast. Fresh, modern city colour."
    },
    bestFor: {
      pl: "miasto i architektura w jasny dzień, nowoczesne wnętrza",
      en: "cities and architecture on bright days, modern interiors"
    },
    fit: {
      subject: { architecture: 3, street: 2 },
      light: { overcast: 3, sun: 1, indoor: 1 },
      look: { cool: 3, vivid: 1 }
    }
  },
  {
    id: "pro-400h", grkitId: "pro-400h-crystal-v1", name: "Pro 400H", kind: "color",
    tones: ["#182220", "#4f6228", "#bc957d", "#547b9e", "#cac6c0"],
    desc: {
      pl: "Pastelowy, „powietrzny” Fuji: miętowe zielenie, jasne światła, miękkość prześwietlonego negatywu.",
      en: "Airy, pastel Fuji: minty greens, bright highlights and the softness of an overexposed negative."
    },
    bestFor: {
      pl: "zieleń, ogrody, śluby w plenerze w pochmurny dzień",
      en: "greenery, gardens, outdoor weddings on cloudy days"
    },
    fit: {
      subject: { nature: 3, portrait: 2, everyday: 1 },
      light: { overcast: 3, moody: 2, golden: 1 },
      look: { soft: 3, cool: 1 }
    }
  },
  {
    id: "provia-100f", grkitId: "provia-100f-v1", name: "Provia 100F", kind: "color",
    tones: ["#272628", "#50633c", "#c1a28b", "#5e7896", "#cccccb"],
    desc: {
      pl: "Neutralny slajd referencyjny: wierne kolory, dobre zielenie, umiarkowane nasycenie.",
      en: "The neutral reference slide film: faithful colour, good greens, moderate saturation."
    },
    bestFor: {
      pl: "pejzaż i przyroda, kiedy kolor ma być prawdziwy",
      en: "landscapes and nature when colour must look true"
    },
    fit: {
      subject: { landscape: 3, nature: 3 },
      light: { sun: 2, overcast: 2, golden: 1 },
      look: { natural: 3, vivid: 1 }
    }
  },
  {
    id: "superia-400", grkitId: "xtra-400-crystal-v1", name: "Superia 400", kind: "color",
    tones: ["#111c1c", "#4b6927", "#cb9d77", "#4977aa", "#d1ccca"],
    desc: {
      pl: "Amatorski Fuji X-TRA: chłodny, z mocną zielenią i lekkim kontrastem. Dobrze znosi mieszane światło.",
      en: "Consumer Fuji X-TRA: cool, strong greens and gentle contrast. Copes well with mixed light."
    },
    bestFor: {
      pl: "ulica w szary lub deszczowy dzień, miasto pod wieczór",
      en: "streets on grey or rainy days, the city towards evening"
    },
    fit: {
      subject: { street: 3, everyday: 2, nature: 1 },
      light: { moody: 3, overcast: 2, night: 1 },
      look: { cool: 3, natural: 1 }
    }
  },
  {
    id: "ultramax-400", grkitId: "ultramax-400-ultra-v1", name: "UltraMax 400", kind: "color",
    tones: ["#1a161c", "#534f22", "#b69078", "#4988ae", "#c0c2c9"],
    desc: {
      pl: "Ciepły, energiczny film amatorski Kodaka: nasycone, radosne kolory i solidny kontrast.",
      en: "Kodak's warm, energetic consumer film: saturated, cheerful colour and solid contrast."
    },
    bestFor: {
      pl: "rodzina, podróże i codzienność w słoneczny dzień",
      en: "family, travel and everyday life on sunny days"
    },
    fit: {
      subject: { everyday: 3, street: 1, portrait: 1 },
      light: { sun: 3, indoor: 1 },
      look: { warm: 2, vivid: 2 }
    }
  },
  {
    id: "velvia-100", grkitId: "velvia-100-v1", name: "Velvia 100", kind: "color",
    tones: ["#1d1c1d", "#51652d", "#c2a387", "#5e7aa3", "#ccccca"],
    desc: {
      pl: "Ekstremalne nasycenie i głębokie zielenie. Ożywia pochmurny las i zachód słońca, ale przerysowuje skórę.",
      en: "Extreme saturation and deep greens. Brings an overcast forest or sunset to life, but overdoes skin."
    },
    bestFor: {
      pl: "przyroda, las, kwiaty, jesień i spektakularne zachody",
      en: "nature, forests, flowers, autumn and spectacular sunsets"
    },
    fit: {
      subject: { nature: 3, landscape: 2 },
      light: { golden: 3, overcast: 2, moody: 1 },
      look: { vivid: 3, dramatic: 2 }
    }
  },
  {
    id: "vision3-250d", grkitId: "vision3-250d-2383-v1", name: "Vision3 250D", kind: "color",
    tones: ["#192120", "#4b5a24", "#b6917a", "#557a97", "#c3beb5"],
    desc: {
      pl: "Dzienny film kinowy z kopią 2383: kontrast kinowej projekcji, lekki teal & orange, filmowy kolor.",
      en: "Daylight cinema stock with a 2383 print: projection contrast, subtle teal & orange, movie colour."
    },
    bestFor: {
      pl: "miasto i ludzie w dzień, kadry „jak z filmu”",
      en: "city and people by day, frames that look like a movie still"
    },
    fit: {
      subject: { street: 3, everyday: 2, landscape: 1, portrait: 1 },
      light: { sun: 2, golden: 2, overcast: 2 },
      look: { cinematic: 3, natural: 1 }
    }
  },
  {
    id: "vision3-500t", grkitId: "vision3-500t-supra-v1", name: "Vision3 500T", kind: "color",
    tones: ["#191e1d", "#525623", "#b5947a", "#5d7ea2", "#c9cbc0"],
    desc: {
      pl: "Tungstenowy film kinowy: nocne miasto w turkusach i ciepłych światłach, bogate cienie.",
      en: "Tungsten cinema stock: the night city in teals and warm lights, rich shadows."
    },
    bestFor: {
      pl: "noc w mieście, neony, latarnie, niebieska godzina",
      en: "the city at night, neon, streetlights, blue hour"
    },
    fit: {
      subject: { street: 3, architecture: 2, portrait: 1 },
      light: { night: 3, blue: 3 },
      look: { cinematic: 3, cool: 1, dramatic: 1 }
    }
  },
  {
    id: "vista-200", grkitId: "vista-200-v1", name: "Vista 200", kind: "color",
    tones: ["#1a1918", "#4f6e35", "#c29986", "#3c729d", "#c9c7c8"],
    desc: {
      pl: "Agfa Vista: mocne czerwienie, soczyste kolory i lekko retro charakter tanich filmów z lat 2000.",
      en: "Agfa Vista: strong reds, juicy colour and the slightly retro feel of 2000s budget film."
    },
    bestFor: {
      pl: "codzienność i ulica w szary dzień, gdy kolor ma „wyskoczyć”",
      en: "everyday and street on grey days when colour should pop"
    },
    fit: {
      subject: { everyday: 2, street: 2, nature: 1 },
      light: { overcast: 2, moody: 2, sun: 1 },
      look: { vivid: 3, warm: 1 }
    }
  },
  // Filmlooki dodane w GRKit v1.7.3 (spektrafilm).
  {
    id: "portra-160", grkitId: "portra-160-endura-v1", name: "Portra 160", kind: "color",
    tones: ["#23282a", "#575b2b", "#b7937c", "#5281a7", "#c2c6c8"],
    desc: {
      pl: "Najspokojniejsza Portra: drobne ziarno, jasne cienie i pastelowa, gładka skóra nawet w ostrym świetle.",
      en: "The calmest Portra: fine grain, open shadows and pastel, smooth skin even in bright light."
    },
    bestFor: {
      pl: "portret i ludzie w jasny, słoneczny dzień, plener w południe",
      en: "portraits and people on bright sunny days, outdoor shoots at midday"
    },
    fit: {
      subject: { portrait: 3, everyday: 2 },
      light: { sun: 3, overcast: 1, golden: 1 },
      look: { soft: 3, natural: 2 }
    }
  },
  {
    id: "portra-800-box", grkitId: "portra-800-endura-v1", name: "Portra 800", kind: "color",
    tones: ["#252828", "#4e5c2f", "#b8927b", "#567fa2", "#c2c3c3"],
    desc: {
      pl: "Portra 800 wywołana normalnie: najmiększa i najmniej nasycona z rodziny, naturalna skóra przy słabym świetle.",
      en: "Portra 800 at box speed: the softest and least saturated of the family, natural skin in low light."
    },
    bestFor: {
      pl: "ludzie o zmierzchu, we wnętrzu i w szary wieczór",
      en: "people at dusk, indoors and on grey evenings"
    },
    fit: {
      subject: { portrait: 3, everyday: 2, street: 1 },
      light: { blue: 3, indoor: 2, moody: 1 },
      look: { natural: 3, soft: 2 }
    }
  },
  {
    id: "portra-800-push1", grkitId: "portra-800-push1-v1", name: "Portra 800 +1", kind: "color",
    tones: ["#1c2020", "#455b21", "#c29372", "#487eac", "#c8c9ca"],
    desc: {
      pl: "Portra 800 przeciągnięta o 1 EV: więcej kontrastu i soczystszy kolor niż normalnie, łagodniej niż +2.",
      en: "Portra 800 pushed one stop: more contrast and juicier colour than box speed, gentler than +2."
    },
    bestFor: {
      pl: "koncerty, imprezy i kolorowe wnętrza wieczorem",
      en: "concerts, parties and colourful interiors in the evening"
    },
    fit: {
      subject: { everyday: 3, street: 2, portrait: 1 },
      light: { indoor: 3, night: 2 },
      look: { vivid: 3, warm: 2 }
    }
  },
  {
    id: "vision3-50d", grkitId: "vision3-50d-2383-v1", name: "Vision3 50D", kind: "color",
    tones: ["#182322", "#4b5b28", "#b8937b", "#577a9a", "#c6c1b8"],
    desc: {
      pl: "Najdrobniejszy dzienny film kinowy Kodaka z kopią 2383: głębokie czernie, czysty kolor, kadr jak z kina drogi.",
      en: "Kodak's finest-grained daylight cinema stock on a 2383 print: deep blacks, clean colour, a road-movie frame."
    },
    bestFor: {
      pl: "krajobraz i przyroda w pełnym słońcu, szerokie plany",
      en: "landscapes and nature in full sun, wide shots"
    },
    fit: {
      subject: { landscape: 3, nature: 2, architecture: 1 },
      light: { sun: 3, golden: 2 },
      look: { cinematic: 3, natural: 1 }
    }
  },
  {
    id: "vision3-200t", grkitId: "vision3-200t-2393-v1", name: "Vision3 200T", kind: "color",
    tones: ["#161f1b", "#535415", "#ad8d73", "#597699", "#c1bfb8"],
    desc: {
      pl: "Tungstenowy film kinowy z kopią Premier 2393: miększy niż 500T, ciepłe lampy i spokojne, filmowe cienie.",
      en: "Tungsten cinema stock on a Premier 2393 print: softer than 500T, warm lamps and calm, filmic shadows."
    },
    bestFor: {
      pl: "ludzie we wnętrzu przy lampach i świecach, wieczorne sceny",
      en: "people indoors under lamps and candles, evening scenes"
    },
    fit: {
      subject: { portrait: 3, everyday: 2 },
      light: { indoor: 3, blue: 2, night: 1 },
      look: { cinematic: 3, warm: 1 }
    }
  },
  {
    id: "verita-200d", grkitId: "verita-200d-2383-v1", name: "Verita 200D", kind: "color",
    tones: ["#172122", "#4c5a21", "#b39079", "#587b9b", "#c1bcb6"],
    desc: {
      pl: "Dzienny film kinowy Kodaka z kopią 2383: łagodnie przygaszone światła i powściągliwy kolor, kino bez przesady.",
      en: "Kodak daylight cinema stock on a 2383 print: gently held-back highlights and restrained colour, cinema without excess."
    },
    bestFor: {
      pl: "codzienność i ludzie w pochmurny dzień lub o złotej godzinie",
      en: "everyday life and people on cloudy days or at golden hour"
    },
    fit: {
      subject: { everyday: 3, portrait: 2, nature: 1 },
      light: { overcast: 3, golden: 2 },
      look: { cinematic: 3, soft: 1 }
    }
  },

  // ── Czerń i biel ─────────────────────────────────────────────────────────
  {
    id: "delta-100", grkitId: "delta-100-v1", name: "Delta 100", kind: "bw",
    tones: ["#2a2a2a", "#696969", "#a3a3a3", "#929292", "#cfcfcf"],
    desc: {
      pl: "Nowoczesny, drobnoziarnisty cz-b: gładkie tony, kontrolowany kontrast, mnóstwo detalu.",
      en: "Modern, fine-grained black and white: smooth tones, controlled contrast, lots of detail."
    },
    bestFor: {
      pl: "architektura i detal w dobrym świetle, czysta geometria",
      en: "architecture and detail in good light, clean geometry"
    },
    fit: {
      subject: { architecture: 3, nature: 2, portrait: 1 },
      light: { sun: 2, overcast: 2, indoor: 1 },
      look: { clean: 3, natural: 2 }
    }
  },
  {
    id: "double-x-5222", grkitId: "double-x-5222-mono-v1", name: "Double-X 5222", kind: "bw",
    tones: ["#111111", "#1e1e1e", "#959595", "#8b8b8b", "#f0f0f0"],
    desc: {
      pl: "Kinowy cz-b Kodaka: głębokie czernie, połysk świateł i klimat klasycznego kina noir.",
      en: "Kodak's cinema black and white: deep blacks, glowing highlights and classic film-noir mood."
    },
    bestFor: {
      pl: "noc, deszcz, ulica w sztucznym świetle",
      en: "night, rain, streets under artificial light"
    },
    fit: {
      subject: { street: 3, portrait: 1, architecture: 1 },
      light: { night: 3, blue: 2, moody: 2 },
      look: { cinematic: 3, dramatic: 2 }
    }
  },
  {
    id: "hp5-plus-400", grkitId: "hp5-plus-400-mono-v1", name: "HP5 Plus 400", kind: "bw",
    tones: ["#1a1a1a", "#4c4c4c", "#a0a0a0", "#888888", "#e0e0e0"],
    desc: {
      pl: "Uniwersalny, wybaczający cz-b reportażysty: średni kontrast i naturalne tony w każdym świetle.",
      en: "The forgiving all-round reportage black and white: medium contrast, natural tones in any light."
    },
    bestFor: {
      pl: "reportaż, ludzie i codzienność we wnętrzu lub w szary dzień",
      en: "reportage, people and everyday life indoors or on grey days"
    },
    fit: {
      subject: { everyday: 3, street: 2, portrait: 2 },
      light: { indoor: 3, overcast: 2, moody: 1 },
      look: { classic: 3, natural: 2 }
    }
  },
  {
    id: "neopan-acros", grkitId: "neopan-acros-100-v1", name: "Neopan Acros", kind: "bw",
    tones: ["#202020", "#575757", "#898989", "#686868", "#b3b3b3"],
    desc: {
      pl: "Bardzo czysty Fuji o długiej skali tonalnej. Pięknie oddaje mgłę, wodę i subtelne szarości.",
      en: "A very clean Fuji with a long tonal scale. Renders fog, water and subtle greys beautifully."
    },
    bestFor: {
      pl: "krajobraz i przyroda w mgle lub pod chmurami, długie naświetlenia",
      en: "landscapes and nature in fog or under clouds, long exposures"
    },
    fit: {
      subject: { landscape: 3, nature: 3, architecture: 1 },
      light: { moody: 3, overcast: 2, blue: 1 },
      look: { clean: 3, soft: 1 }
    }
  },
  {
    id: "tri-x-400-red", grkitId: "red-filter-mono-v1", name: "Tri-X 400 Red", kind: "bw",
    tones: ["#262626", "#464646", "#9b9b9b", "#535353", "#b5b5b5"],
    desc: {
      pl: "Tri-X z czerwonym filtrem: ciemnieje błękitne niebo, chmury świecą, a skóra się wygładza.",
      en: "Tri-X with a red filter: blue skies go dark, clouds glow and skin smooths out."
    },
    bestFor: {
      pl: "krajobraz i architektura pod błękitnym niebem z chmurami",
      en: "landscapes and architecture under blue skies with clouds"
    },
    fit: {
      subject: { landscape: 3, architecture: 2, portrait: 1 },
      light: { sun: 3, golden: 2 },
      look: { dramatic: 3 }
    }
  },
  {
    id: "t-max-400", grkitId: "t-max-400-v1", name: "T-Max 400", kind: "bw",
    tones: ["#1d1d1d", "#606060", "#989898", "#828282", "#c9c9c9"],
    desc: {
      pl: "Ostry, nowoczesny cz-b o wysokiej czułości: czysty detal nawet przy słabym świetle.",
      en: "Sharp, modern high-speed black and white: clean detail even in low light."
    },
    bestFor: {
      pl: "miasto o zmierzchu, wnętrza, architektura przy słabym świetle",
      en: "the city at dusk, interiors, architecture in low light"
    },
    fit: {
      subject: { architecture: 2, street: 2, everyday: 1 },
      light: { blue: 3, night: 2, indoor: 2 },
      look: { clean: 2, classic: 1 }
    }
  },
  {
    id: "tri-x-400", grkitId: "trix-400-mono-v1", name: "Tri-X 400", kind: "bw",
    tones: ["#262626", "#414141", "#7b7b7b", "#717171", "#b5b5b5"],
    desc: {
      pl: "Klasyka fotografii ulicznej: wyrazisty kontrast, mocne czernie, surowy reportażowy charakter.",
      en: "The street-photography classic: punchy contrast, strong blacks, raw documentary character."
    },
    bestFor: {
      pl: "ulica i reportaż w ostrym słońcu, mocne cienie",
      en: "street and documentary in hard sun, strong shadows"
    },
    fit: {
      subject: { street: 3, portrait: 1, everyday: 1 },
      light: { sun: 3, golden: 1 },
      look: { classic: 3, dramatic: 2 }
    }
  },
  {
    id: "xp2-super", grkitId: "xp2-super-v1", name: "XP2 Super", kind: "bw",
    tones: ["#1d1d1d", "#484848", "#8a8a8a", "#7f7f7f", "#bdbdbd"],
    desc: {
      pl: "Chromogeniczny cz-b: bardzo miękkie przejścia, jasne cienie i delikatna, gładka skóra.",
      en: "Chromogenic black and white: very soft transitions, open shadows and delicate, smooth skin."
    },
    bestFor: {
      pl: "portret i ludzie w miękkim świetle, nastrojowe, delikatne kadry",
      en: "portraits and people in soft light, gentle, moody frames"
    },
    fit: {
      subject: { portrait: 3, everyday: 1 },
      light: { overcast: 2, golden: 2, moody: 1 },
      look: { soft: 3 }
    }
  }
];

const COLOR_FILM_COUNT = FILMS.filter((film) => film.kind === "color").length;
const BW_FILM_COUNT = FILMS.length - COLOR_FILM_COUNT;

// Pytania. Każde odpowiada na inną rzecz, więc odpowiedzi się nie dublują:
//   kind    – medium (kolor / cz-b),
//   subject – CO fotografujesz,
//   light   – W JAKIM świetle (pogoda i pora dnia są tu połączone),
//   look    – JAKI efekt chcesz uzyskać (opcje zależą od wyboru kolor / cz-b).
const QUESTIONS = [
  {
    key: "kind",
    title: { pl: "Kolor czy czerń i biel?", en: "Colour or black and white?" },
    hint: {
      pl: "Zdecyduj o medium — dalsze pytania o efekt dopasują się do wyboru.",
      en: "Pick the medium — the question about the look will adapt to it."
    },
    options: [
      { value: "color", icon: "🌈", label: { pl: "Kolor", en: "Colour" }, note: { pl: `${COLOR_FILM_COUNT} filmlooków kolorowych`, en: `${COLOR_FILM_COUNT} colour looks` } },
      { value: "bw", icon: "◐", label: { pl: "Czerń i biel", en: "Black and white" }, note: { pl: `${BW_FILM_COUNT} filmlooków cz-b`, en: `${BW_FILM_COUNT} monochrome looks` } },
      { value: "any", icon: "✳", label: { pl: "Bez preferencji", en: "No preference" }, note: { pl: `Wszystkie ${FILMS.length}`, en: `All ${FILMS.length}` } }
    ]
  },
  {
    key: "subject",
    title: { pl: "Co jest głównym tematem kadru?", en: "What is the main subject?" },
    hint: {
      pl: "Temat decyduje, czy priorytetem jest skóra, zieleń, niebo czy geometria.",
      en: "The subject decides whether skin, greens, sky or geometry come first."
    },
    options: [
      { value: "portrait", icon: "🧑", label: { pl: "Portret", en: "Portrait" }, note: { pl: "człowiek z bliska, liczy się skóra", en: "a person up close, skin matters" } },
      { value: "street", icon: "🚶", label: { pl: "Ulica i reportaż", en: "Street & documentary" }, note: { pl: "ludzie w ruchu, chwila", en: "people in motion, the moment" } },
      { value: "everyday", icon: "🧳", label: { pl: "Codzienność i podróże", en: "Everyday & travel" }, note: { pl: "rodzina, wakacje, spotkania", en: "family, holidays, get-togethers" } },
      { value: "landscape", icon: "⛰️", label: { pl: "Krajobraz", en: "Landscape" }, note: { pl: "szeroki plan, niebo, horyzont", en: "wide view, sky, horizon" } },
      { value: "nature", icon: "🌿", label: { pl: "Przyroda i detal", en: "Nature & detail" }, note: { pl: "rośliny, kwiaty, faktury", en: "plants, flowers, textures" } },
      { value: "architecture", icon: "🏛️", label: { pl: "Architektura", en: "Architecture" }, note: { pl: "bryły, linie, geometria", en: "forms, lines, geometry" } }
    ]
  },
  {
    key: "light",
    title: { pl: "Jakie masz światło?", en: "What is the light like?" },
    hint: {
      pl: "Jedno pytanie łączy porę dnia, pogodę i charakter światła.",
      en: "One question covering time of day, weather and quality of light."
    },
    options: [
      { value: "sun", icon: "☀️", label: { pl: "Pełne słońce", en: "Full sun" }, note: { pl: "twarde światło, mocne cienie", en: "hard light, strong shadows" } },
      { value: "golden", icon: "🌅", label: { pl: "Złota godzina", en: "Golden hour" }, note: { pl: "nisko, ciepło, pod światło", en: "low, warm, backlit" } },
      { value: "overcast", icon: "☁️", label: { pl: "Pochmurno lub cień", en: "Overcast or shade" }, note: { pl: "miękkie, rozproszone", en: "soft, diffused" } },
      { value: "moody", icon: "🌫️", label: { pl: "Mgła, deszcz, szaruga", en: "Fog, rain, gloom" }, note: { pl: "niski kontrast, mokro", en: "low contrast, wet" } },
      { value: "blue", icon: "🌆", label: { pl: "Zmierzch", en: "Dusk" }, note: { pl: "niebieska godzina, mało światła", en: "blue hour, little light" } },
      { value: "night", icon: "🌃", label: { pl: "Noc w mieście", en: "Night in the city" }, note: { pl: "latarnie, neony, witryny", en: "streetlights, neon, shop windows" } },
      { value: "indoor", icon: "💡", label: { pl: "Wnętrze", en: "Indoors" }, note: { pl: "okno, lampy, flesz", en: "window, lamps, flash" }, hideIf: { subject: ["landscape"] } }
    ]
  },
  {
    key: "look",
    title: { pl: "Jaki efekt chcesz uzyskać?", en: "What look are you after?" },
    hint: {
      pl: "Charakter obrazu — to tu wybierasz własny styl.",
      en: "The character of the image — this is where your own style comes in."
    },
    options: [
      { value: "natural", icon: "🎞️", kinds: ["color", "any"], label: { pl: "Naturalny", en: "Natural" }, note: { pl: "wierne kolory i skóra", en: "true colour and skin" } },
      { value: "warm", icon: "🍂", kinds: ["color", "any"], label: { pl: "Ciepły, nostalgiczny", en: "Warm & nostalgic" }, note: { pl: "jak wakacyjne odbitki", en: "like holiday prints" } },
      { value: "vivid", icon: "🎨", kinds: ["color", "any"], label: { pl: "Soczysty", en: "Vivid" }, note: { pl: "nasycone barwy", en: "saturated colour" } },
      { value: "cool", icon: "🧊", kinds: ["color"], label: { pl: "Chłodny i świeży", en: "Cool & fresh" }, note: { pl: "błękity, zielenie", en: "blues and greens" } },
      { value: "soft", icon: "🫧", kinds: ["color", "bw", "any"], label: { pl: "Miękki i jasny", en: "Soft & airy" }, note: { pl: "delikatny kontrast, pastele", en: "gentle contrast, pastels" } },
      { value: "classic", icon: "📰", kinds: ["bw"], label: { pl: "Klasyczny reportaż", en: "Classic reportage" }, note: { pl: "średni kontrast, uniwersalny", en: "medium contrast, versatile" } },
      { value: "clean", icon: "📐", kinds: ["bw"], label: { pl: "Czysty i precyzyjny", en: "Clean & precise" }, note: { pl: "pełna skala szarości, detal", en: "full grey scale, detail" } },
      { value: "cinematic", icon: "🎬", kinds: ["color", "bw", "any"], label: { pl: "Kinowy", en: "Cinematic" }, note: { pl: "jak kadr z filmu", en: "like a movie still" } },
      { value: "dramatic", icon: "🌑", kinds: ["bw", "any"], label: { pl: "Dramatyczny", en: "Dramatic" }, note: { pl: "mocny kontrast, ciemne niebo", en: "hard contrast, dark skies" } }
    ]
  }
];

const WEIGHTS = { subject: 3, light: 3, look: 4 };

// Opcje pytania widoczne przy danych odpowiedziach (np. efekty zależne od kolor / cz-b).
function visibleOptions(question, answers) {
  return question.options.filter((option) => {
    if (option.kinds && !option.kinds.includes(answers.kind || "any")) return false;
    if (option.hideIf) {
      for (const [key, values] of Object.entries(option.hideIf)) {
        if (values.includes(answers[key])) return false;
      }
    }
    return true;
  });
}

function eligibleFilms(answers) {
  if (answers.kind === "color" || answers.kind === "bw") {
    return FILMS.filter((film) => film.kind === answers.kind);
  }
  return FILMS;
}

// Dopasowanie 0–3; brak osi albo odpowiedzi w `fit` = 0 (nie rzuca błędu).
function fitValue(film, key, answer) {
  const axis = film.fit[key];
  return (axis && axis[answer]) || 0;
}

function scoreFilm(film, answers) {
  return scoreBreakdown(film, answers).reduce((sum, part) => sum + part.points, 0);
}

// Suma wszystkich dopasowań — mniejsza = film bardziej wyspecjalizowany.
// Przy remisie wygrywa specjalista, żeby filmy uniwersalne nie dominowały wyników.
function filmBreadth(film) {
  return Object.values(film.fit)
    .flatMap((axis) => Object.values(axis))
    .reduce((sum, value) => sum + value, 0);
}

// Wkład każdej odpowiedzi w wynik filmu: [{ key, value, points }], malejąco, bez zer.
// scoreFilm() sumuje te punkty, więc wyjaśnienie zawsze zgadza się z wynikiem.
function scoreBreakdown(film, answers) {
  const parts = [];
  for (const [key, weight] of Object.entries(WEIGHTS)) {
    const value = answers[key];
    const points = value ? weight * fitValue(film, key, value) : 0;
    if (points > 0) parts.push({ key, value, points });
  }
  return parts.sort((a, b) => b.points - a.points);
}

// Sceny: gotowe zestawy odpowiedzi dla rankFilms (silnik się nie zmienia).
// Odpowiedzi muszą być poprawnymi opcjami QUESTIONS — pilnuje tego tools/balance.html.
const SCENES = [
  {
    id: "forest-fog", icon: "🌲",
    title: { pl: "Norweski las we mgle", en: "Norwegian forest in fog" },
    desc: { pl: "Wilgotna zieleń, miękkie światło, cisza.", en: "Damp greens, soft light, silence." },
    answers: { kind: "color", subject: "nature", light: "moody", look: "soft" }
  },
  {
    id: "beach-sun", icon: "🏖️",
    title: { pl: "Plaża na południu Europy w pełnym słońcu", en: "Southern European beach in full sun" },
    desc: { pl: "Turkusowa woda, twarde światło, wakacyjne kolory.", en: "Turquoise water, hard light, holiday colours." },
    answers: { kind: "color", subject: "everyday", light: "sun", look: "vivid" }
  },
  {
    id: "neon-rain", icon: "🌧️",
    title: { pl: "Neonowe miasto nocą po deszczu", en: "Neon city at night after rain" },
    desc: { pl: "Mokry asfalt, odbicia neonów, kadr jak z filmu.", en: "Wet asphalt, neon reflections, a frame like a movie." },
    answers: { kind: "color", subject: "street", light: "night", look: "cinematic" }
  },
  {
    id: "window-portrait", icon: "🪟",
    title: { pl: "Portret przy oknie", en: "Portrait by the window" },
    desc: { pl: "Miękkie światło dnia i wierna skóra.", en: "Soft daylight and faithful skin." },
    answers: { kind: "color", subject: "portrait", light: "indoor", look: "natural" }
  },
  {
    id: "tokyo-blue", icon: "🗼",
    title: { pl: "Tokio o niebieskiej godzinie", en: "Tokyo at blue hour" },
    desc: { pl: "Granatowe niebo, zapalające się okna i latarnie.", en: "Deep blue sky, windows and streetlights coming on." },
    answers: { kind: "color", subject: "architecture", light: "blue", look: "cinematic" }
  },
  {
    id: "alps-golden", icon: "🏔️",
    title: { pl: "Alpy o złotej godzinie", en: "The Alps at golden hour" },
    desc: { pl: "Ciepłe światło na szczytach, głębia kadru.", en: "Warm light on the peaks, depth in the frame." },
    answers: { kind: "color", subject: "landscape", light: "golden", look: "natural" }
  },
  {
    id: "cafe-midday", icon: "☕",
    title: { pl: "Kawiarnia w środku dnia", en: "A café at midday" },
    desc: { pl: "Ciepłe wnętrze, ludzie przy stolikach, światło z witryny.", en: "A warm interior, people at tables, light from the window." },
    answers: { kind: "color", subject: "everyday", light: "indoor", look: "warm" }
  },
  {
    id: "concrete-grey", icon: "🏢",
    title: { pl: "Betonowa architektura w szary dzień", en: "Concrete architecture on a grey day" },
    desc: { pl: "Surowe bryły, równe światło, chłodna paleta.", en: "Raw forms, even light, a cool palette." },
    answers: { kind: "color", subject: "architecture", light: "overcast", look: "cool" }
  },
  {
    id: "autumn-park", icon: "🍂",
    title: { pl: "Jesienny park w ciepłym świetle", en: "Autumn park in warm light" },
    desc: { pl: "Liście w złocie i rudościach, nisko świecące słońce.", en: "Leaves in gold and rust, low sun." },
    answers: { kind: "color", subject: "nature", light: "golden", look: "vivid" }
  },
  {
    id: "garden-wedding", icon: "💐",
    title: { pl: "Ślub w ogrodzie w pochmurny dzień", en: "Garden wedding on a cloudy day" },
    desc: { pl: "Pastelowa zieleń, rozproszone światło, jasne suknie.", en: "Pastel greens, diffused light, bright dresses." },
    answers: { kind: "color", subject: "portrait", light: "overcast", look: "soft" }
  },
  {
    id: "bw-street-sun", icon: "📰",
    title: { pl: "Uliczny reportaż w twardym słońcu, cz-b", en: "Street reportage in hard sun, B&W" },
    desc: { pl: "Mocne cienie, kontrast, ludzie w ruchu.", en: "Strong shadows, contrast, people in motion." },
    answers: { kind: "bw", subject: "street", light: "sun", look: "classic" }
  },
  {
    id: "bw-fog-landscape", icon: "🌫️",
    title: { pl: "Mglisty krajobraz, cz-b", en: "Misty landscape, B&W" },
    desc: { pl: "Subtelne szarości, woda i wzgórza w oddali.", en: "Subtle greys, water and hills in the distance." },
    answers: { kind: "bw", subject: "landscape", light: "moody", look: "clean" }
  },
  {
    id: "bw-night-noir", icon: "🎬",
    title: { pl: "Nocna ulica w stylu noir, cz-b", en: "Noir night street, B&W" },
    desc: { pl: "Głębokie czernie, latarnie, deszczowy klimat.", en: "Deep blacks, streetlights, a rainy mood." },
    answers: { kind: "bw", subject: "street", light: "night", look: "cinematic" }
  },
  {
    id: "bw-soft-portrait", icon: "🧑‍🎨",
    title: { pl: "Delikatny portret w cieniu, cz-b", en: "Gentle portrait in the shade, B&W" },
    desc: { pl: "Miękkie przejścia tonalne i gładka skóra.", en: "Soft tonal transitions and smooth skin." },
    answers: { kind: "bw", subject: "portrait", light: "overcast", look: "soft" }
  },
  {
    id: "concert-club", icon: "🎸",
    title: { pl: "Koncert w małym klubie", en: "A gig in a small club" },
    desc: { pl: "Kolorowe reflektory, tłum, energia.", en: "Coloured stage lights, a crowd, energy." },
    answers: { kind: "color", subject: "everyday", light: "indoor", look: "vivid" }
  },
  {
    id: "candle-dinner", icon: "🕯️",
    title: { pl: "Kolacja przy świecach", en: "Dinner by candlelight" },
    desc: { pl: "Ciepłe lampy, twarze w półmroku, kadr jak z filmu.", en: "Warm lamps, faces in half-light, a movie-like frame." },
    answers: { kind: "color", subject: "portrait", light: "indoor", look: "cinematic" }
  },
  {
    id: "desert-road", icon: "🏜️",
    title: { pl: "Road trip przez pustynię", en: "Desert road trip" },
    desc: { pl: "Pusta droga, ostre słońce, szeroki kadr.", en: "An empty road, hard sun, a wide frame." },
    answers: { kind: "color", subject: "landscape", light: "sun", look: "cinematic" }
  },
  {
    id: "noon-picnic", icon: "🧺",
    title: { pl: "Piknik w południe", en: "A picnic at noon" },
    desc: { pl: "Jasne słońce, ludzie na kocu, pastelowa skóra.", en: "Bright sun, people on a blanket, pastel skin." },
    answers: { kind: "color", subject: "portrait", light: "sun", look: "soft" }
  },
  {
    id: "dusk-terrace", icon: "🌇",
    title: { pl: "Przyjaciele na tarasie o zmierzchu", en: "Friends on a terrace at dusk" },
    desc: { pl: "Gasnące niebo, mało światła, naturalna skóra.", en: "A fading sky, little light, natural skin." },
    answers: { kind: "color", subject: "portrait", light: "blue", look: "natural" }
  },
  {
    id: "cloudy-walk", icon: "🚶",
    title: { pl: "Rodzinny spacer w pochmurny dzień", en: "A family walk on a cloudy day" },
    desc: { pl: "Miękkie światło, zwykła chwila w kinowym kadrze.", en: "Soft light, an ordinary moment in a cinematic frame." },
    answers: { kind: "color", subject: "everyday", light: "overcast", look: "cinematic" }
  }
];

function rankFilms(answers) {
  return eligibleFilms(answers)
    .map((film, index) => ({ film, index, score: scoreFilm(film, answers), breadth: filmBreadth(film) }))
    .sort((a, b) => b.score - a.score || a.breadth - b.breadth || a.index - b.index);
}
