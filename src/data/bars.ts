import { BarType } from "@/types/types";

export const bars: BarType[] = [
  {
    id: "1",
    name: "Retro Bar & Restaurant",
    area: "Kungsholmen",
    address: "Sankt Eriksgatan 22",
    coordinates: {
      latitude: 59.3355,
      longitude: 18.0355
    },
    category: "Sportbar",
    vibe: ["social", "lively", "casual"],
    description: "En avslappnad bar med sport på skärmarna, god mat och after work.",
    prices: {
      beer: 65,
      wine: 89,
      cocktail: 135
    },

    image: null,
    isFavorite: false
  },
  {
    id: "2",
    name: "Ölstugan Tullen",
    area: "Kungsholmen",
    address: "Hantverkargatan 26",
    coordinates: {
      latitude: 59.3305,
      longitude: 18.0445
    },
    category: "Ölbar",
    vibe: ["casual", "social", "beer"],
    description: "Svensk ölhall med stort utbud av öl och klassisk husmanskost.",
    prices: {
      beer: 59,
      wine: 85,
      cocktail: 125
    },
    image: null,
    isFavorite: false
  },
  {
    id: "3",
    name: "Pharmarium",
    area: "Gamla Stan",
    address: "Stortorget 7",
    coordinates: {
      latitude: 59.3250,
      longitude: 18.0700
    },
    category: "Cocktailbar",
    vibe: ["creative", "intimate", "date-night"],
    description: "Kreativ cocktailbar med apoteksinspirerad inredning och spännande drinkar.",
    prices: {
      beer: 79,
      wine: 115,
      cocktail: 165
    },
    image: null,
    isFavorite: false
  },
  {
    id: "4",
    name: "Wirströms Pub",
    area: "Gamla Stan",
    address: "Stora Nygatan 13",
    coordinates: {
      latitude: 59.3235,
      longitude: 18.0715
    },
    category: "Irländsk pub",
    vibe: ["live-music", "sports", "social"],
    description: "Mysig irländsk pub med livemusik, quiz och sport.",
    prices: {
      beer: 75,
      wine: 99,
      cocktail: 139
    },
    image: null,
    isFavorite: false
  },
  {
    id: "5",
    name: "Stampen",
    area: "Gamla Stan",
    address: "Stora Gråmunkegränd 7",
    coordinates: {
      latitude: 59.3240,
      longitude: 18.0710
    },
    category: "Musikbar",
    vibe: ["jazz", "blues", "live-music"],
    description: "Legendarisk musikbar med jazz, blues och livemusik.",
    prices: {
      beer: 72,
      wine: 105,
      cocktail: 145
    },
    image: null,
    isFavorite: false
  },
  {
    id: "6",
    name: "Akkurat",
    area: "Södermalm",
    address: "Hornsgatan 18",
    coordinates: {
      latitude: 59.3190,
      longitude: 18.0670
    },
    category: "Ölbar",
    vibe: ["craft-beer", "whisky", "lively"],
    description: "Öl- och whiskybar med ett stort och varierat utbud av hantverksöl.",
    prices: {
      beer: 79,
      wine: 105,
      cocktail: 149
    },
    image: null,
    isFavorite: false
  },
  {
    id: "7",
    name: "Mikkeller Söder",
    area: "Södermalm",
    address: "Östgötagatan 33",
    coordinates: {
      latitude: 59.3105,
      longitude: 18.0750
    },
    category: "Hantverksölsbar",
    vibe: ["craft-beer", "casual", "pizza"],
    description: "Avslappnad ölbar med spännande hantverksöl och pizza.",
    prices: {
      beer: 85,
      wine: 99,
      cocktail: 155
    },
    image: null,
    isFavorite: false
  },
  {
    id: "8",
    name: "Hernö Gin Bar",
    area: "Södermalm",
    address: "Hornsgatan 1",
    coordinates: {
      latitude: 59.3200,
      longitude: 18.0640
    },
    category: "Cocktailbar",
    vibe: ["gin", "cocktails", "stylish"],
    description: "Cocktailbar med fokus på svensk gin och kreativa drinkar.",
    prices: {
      beer: 75,
      wine: 110,
      cocktail: 155
    },
    image: null,
    isFavorite: false
  },
  {
    id: "9",
    name: "Erlands",
    area: "Vasastan",
    address: "Gästrikegatan 1",
    coordinates: {
      latitude: 59.3415,
      longitude: 18.0440
    },
    category: "Cocktailbar",
    vibe: ["vintage", "jazz", "intimate"],
    description: "Intim cocktailbar med vintagekänsla, jazz och klassiska drinkar.",
    prices: {
      beer: 79,
      wine: 115,
      cocktail: 159
    },
    image: null,
    isFavorite: false
  },
  {
    id: "10",
    name: "Churchill Arms",
    area: "Vasastan",
    address: "Tulegatan 21",
    coordinates: {
      latitude: 59.3450,
      longitude: 18.0600
    },
    category: "Brittisk pub",
    vibe: ["pub", "beer", "cozy"],
    description: "Traditionell brittisk pub med öl, whisky och mysig atmosfär.",
    prices: {
      beer: 69,
      wine: 95,
      cocktail: 135
    },
    image: null,
    isFavorite: false
  }, 
  {
    id: "11",
    name: "Tyge & Sessil",
    area: "Östermalm",
    address: "Brahegatan 4",
    coordinates: {
      latitude: 59.3365,
      longitude: 18.0772
    },
    category: "Vinbar",
    vibe: ["natural-wine", "cozy", "social"],
    description: "Avslappnad vinbar med fokus på naturviner från mindre producenter runt om i världen.",
    prices: {
      beer: 75,
      wine: 150,
      cocktail: 160
    },
    image: null,
    isFavorite: false
  },
  {
    id: "12",
    name: "Lucy's Flower Shop",
    area: "Östermalm",
    address: "Birger Jarlsgatan 20",
    coordinates: {
      latitude: 59.3373,
      longitude: 18.0732
    },
    category: "Cocktailbar",
    vibe: ["intimate", "creative", "speakeasy"],
    description: "Intim cocktailbar med speakeasy-känsla och kreativa drinkar med spännande ingredienser.",
    prices: {
      beer: 85,
      wine: 125,
      cocktail: 190
    },
    image: null,
    isFavorite: false
  },
  {
    id: "13",
    name: "Stjärtilleriet",
    area: "Östermalm",
    address: "Artillerigatan 13",
    coordinates: {
      latitude: 59.3333,
      longitude: 18.0833
    },
    category: "Cocktailbar",
    vibe: ["playful", "creative", "social"],
    description: "Lekfull cocktailbar med experimentella drinkar, spännande smakkombinationer och DJ-kvällar.",
    prices: {
      beer: 79,
      wine: 120,
      cocktail: 175
    },
    image: null,
    isFavorite: false
  },
  {
    id: "14",
    name: "Sessanta",
    area: "Östermalm",
    address: "Karlavägen 60",
    coordinates: {
      latitude: 59.3374,
      longitude: 18.0907
    },
    category: "Vinbar",
    vibe: ["italian", "cozy", "social"],
    description: "Italiensk vinbar med fokus på italienska viner, pasta och smårätter i en avslappnad miljö.",
    prices: {
      beer: 75,
      wine: 145,
      cocktail: 160
    },
    image: null,
    isFavorite: false
  },
  {
    id: "15",
    name: "Tilt",
    area: "Östermalm",
    address: "Nybrogatan 16",
    coordinates: {
      latitude: 59.3355,
      longitude: 18.0789
    },
    category: "Cocktailbar",
    vibe: ["social", "playful", "casual"],
    description: "Social cocktailbar med drinkar, mat, biljard och shuffleboard. Passar bra för en kväll med vänner.",
    prices: {
      beer: 75,
      wine: 115,
      cocktail: 155
    },
    image: null,
    isFavorite: false
  },
  {
    id: "16",
    name: "Boulebar Liljeholmen",
    area: "Liljeholmen",
    address: "Liljeholmsvägen 14",
    coordinates: {
      latitude: 59.3106,
      longitude: 18.0223
    },
    category: "Bar & aktivitet",
    vibe: ["social", "playful", "casual"],
    description: "Franskinspirerad restaurang och bar där du kan spela boule och umgås med vänner.",
    prices: {
      beer: 79,
      wine: 115,
      cocktail: 145
    },
    image: null,
    isFavorite: false
  },
  {
    id: "17",
    name: "3Sixty Skybar",
    area: "Liljeholmen",
    address: "Sjövikskajen 48",
    coordinates: {
      latitude: 59.3092,
      longitude: 18.0257
    },
    category: "Skybar",
    vibe: ["stylish", "cocktails", "date-night"],
    description: "Skybar med panoramautsikt över Stockholm, cocktails och en elegant atmosfär.",
    prices: {
      beer: 85,
      wine: 135,
      cocktail: 175
    },
    image: null,
    isFavorite: false
  },
  {
    id: "18",
    name: "Fabelbar",
    area: "Aspudden",
    address: "Hägerstensvägen 132",
    coordinates: {
      latitude: 59.3055,
      longitude: 18.0014
    },
    category: "Vinbar",
    vibe: ["intimate", "cozy", "wine"],
    description: "Mysig kvartersbar med vin, cocktails och mindre rätter att dela på.",
    prices: {
      beer: 75,
      wine: 125,
      cocktail: 155
    },
    image: null,
    isFavorite: false
  },
  {
    id: "19",
    name: "Bar Libertin",
    area: "Aspudden",
    address: "Vapengatan 2",
    coordinates: {
      latitude: 59.3048,
      longitude: 18.0001
    },
    category: "Vinbar",
    vibe: ["intimate", "natural-wine", "foodie"],
    description: "Intim mat- och vinbar med små rätter, säsongsbetonade råvaror och utvalda viner.",
    prices: {
      beer: 79,
      wine: 135,
      cocktail: 160
    },
    image: null,
    isFavorite: false
  },
  {
    id: "20",
    name: "Tre Vänner",
    area: "Midsommarkransen",
    address: "Midsommarparken 2",
    coordinates: {
      latitude: 59.3014,
      longitude: 18.0137
    },
    category: "Pub",
    vibe: ["social", "casual", "cozy"],
    description: "Klassisk kvarterspub med brittisk pubkänsla, mat och en avslappnad atmosfär.",
    prices: {
      beer: 75,
      wine: 105,
      cocktail: 145
    },
    image: null,
    isFavorite: false
  },
  {
    id: "21",
    name: "The Swan",
    area: "Midsommarkransen",
    address: "Nioörtsvägen 36",
    coordinates: {
      latitude: 59.3020,
      longitude: 18.0130
    },
    category: "Sport- och karaokebar",
    vibe: ["social", "sports", "karaoke"],
    description: "Avslappnad lokalbar med sport, karaoke och en personlig kvarterskänsla.",
    prices: {
      beer: 65,
      wine: 95,
      cocktail: 125
    },
    image: null,
    isFavorite: false
  },
  {
    id: "22",
    name: "Gröna Dalen",
    area: "Gröndal",
    address: "Gröndalsvägen 40",
    coordinates: {
      latitude: 59.3150,
      longitude: 18.0111
    },
    category: "Restaurang & bar",
    vibe: ["social", "italian", "live-music"],
    description: "Italienskinspirerad kvarterskrog med vin, mat och återkommande livemusik.",
    prices: {
      beer: 69,
      wine: 110,
      cocktail: 145
    },
    image: null,
    isFavorite: false
  },
  {
    id: "23",
    name: "Nya Carnegiebryggeriet",
    area: "Hammarby Sjöstad",
    address: "Ljusslingan 15–17",
    coordinates: {
      latitude: 59.3045,
      longitude: 18.0967
    },
    category: "Bryggeri & bar",
    vibe: ["craft-beer", "social", "industrial"],
    description: "Modernt bryggeri med restaurang och bar vid vattnet. Fokus på egenproducerad öl.",
    prices: {
      beer: 85,
      wine: 115,
      cocktail: 155
    },
    image: null,
    isFavorite: false
  },
  {
    id: "24",
    name: "Copper Club",
    area: "Hammarby Sjöstad",
    address: "Heliosgången 18",
    coordinates: {
      latitude: 59.3032,
      longitude: 18.0953
    },
    category: "Cocktailbar",
    vibe: ["gin", "cocktails", "stylish"],
    description: "Cocktailbar och asiatisk bistro med stort fokus på gin och kreativa drinkar.",
    prices: {
      beer: 79,
      wine: 125,
      cocktail: 165
    },
    image: null,
    isFavorite: false
  },
]