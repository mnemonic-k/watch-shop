import type { Watch } from "@/types/watch/product";

export const products: Watch[] = [
  {
    id: 1,
    coreInfo: {
      brand: "Rolex",
      collection: "Submariner",
      model: "126610LN",
      name: "Submariner Date",
      year: 2023,
      description:
        "The Rolex Submariner Date 126610LN is the quintessential diver's watch. Featuring a 41mm Oystersteel case and a black Cerachrom bezel, it is powered by the calibre 3235 movement. It's waterproof to 300 meters and remains a symbol of robustness and reliability.",
      imageUrl:
        "https://images.pexels.com/photos/364822/rolex-watch-time-luxury-364822.jpeg?auto=compress&cs=tinysrgb&w=1000",
    },
    commercialInfo: {
      price: 15000,
      currency: "USD",
      condition: "New",
      isLimitedEdition: false,
    },
    movement: {
      movementType: "Automatic",
      caliber: "3235",
      powerReserve: 70,
    },
    case: {
      caseMaterial: "StainlessSteel",
      caseDiameter: 41,
      caseThickness: 12,
      waterResistance: 300,
    },
  },
  {
    id: 2,
    coreInfo: {
      brand: "Patek Philippe",
      collection: "Nautilus",
      model: "5711/1A-010",
      name: "Nautilus",
      year: 2021,
      description:
        "With its rounded octagonal bezel and horizontally embossed dial, the Nautilus has been the epitome of the elegant sports watch since 1976. The 5711/1A-010 is one of the most sought-after timepieces in the world, featuring a blue gradient dial and a stainless steel bracelet.",
      imageUrl:
        "https://images.pexels.com/photos/17351225/pexels-photo-17351225.jpeg?auto=compress&cs=tinysrgb&w=1000",
    },
    commercialInfo: {
      price: 120000,
      currency: "USD",
      condition: "Pre-owned",
      isLimitedEdition: true,
    },
    movement: {
      movementType: "Automatic",
      caliber: "26-330 S C",
      powerReserve: 45,
    },
    case: {
      caseMaterial: "StainlessSteel",
      caseDiameter: 40,
      caseThickness: 8.3,
      waterResistance: 120,
    },
  },
  {
    id: 3,
    coreInfo: {
      brand: "Omega",
      collection: "Speedmaster",
      model: "310.30.42.50.01.001",
      name: "Moonwatch Professional",
      year: 2022,
      description:
        "The Speedmaster Moonwatch is one of the world’s most iconic timepieces. Having been a part of all six moon missions, the legendary chronograph is an impressive representation of the brand’s adventurous pioneering spirit.",
      imageUrl:
        "https://images.pexels.com/photos/13257109/pexels-photo-13257109.jpeg?auto=compress&cs=tinysrgb&w=1000",
    },
    commercialInfo: {
      price: 7000,
      currency: "USD",
      condition: "New",
      isLimitedEdition: false,
    },
    movement: {
      movementType: "Manual",
      caliber: "3861",
      powerReserve: 50,
    },
    case: {
      caseMaterial: "StainlessSteel",
      caseDiameter: 42,
      caseThickness: 13.2,
      waterResistance: 50,
    },
  },
  {
    id: 4,
    coreInfo: {
      brand: "Audemars Piguet",
      collection: "Royal Oak",
      model: "15500ST.OO.1220ST.01",
      name: "Royal Oak Selfwinding",
      year: 2020,
      description:
        "The Royal Oak is Audemars Piguet's flagship model, instantly recognizable by its octagonal bezel secured by eight hexagonal screws. This 41mm model in stainless steel features a black 'Grande Tapisserie' dial and is powered by the self-winding calibre 4302.",
      imageUrl:
        "https://images.pexels.com/photos/4431871/pexels-photo-4431871.jpeg?auto=compress&cs=tinysrgb&w=1000",
    },
    commercialInfo: {
      price: 45000,
      currency: "USD",
      condition: "Pre-owned",
      isLimitedEdition: false,
    },
    movement: {
      movementType: "Automatic",
      caliber: "4302",
      powerReserve: 70,
    },
    case: {
      caseMaterial: "StainlessSteel",
      caseDiameter: 41,
      caseThickness: 10.4,
      waterResistance: 50,
    },
  },
  {
    id: 5,
    coreInfo: {
      brand: "IWC",
      collection: "Portugieser",
      model: "IW371605",
      name: "Portugieser Chronograph",
      year: 2023,
      description:
        "The Portugieser Chronograph is one of IWC Schaffhausen’s most iconic models. With its compact diameter of 41 mm, it fits almost any wrist. The thin bezel gives the impression of wearing a much larger watch.",
      imageUrl:
        "https://images.pexels.com/photos/1162519/pexels-photo-1162519.jpeg?auto=compress&cs=tinysrgb&w=1000",
    },
    commercialInfo: {
      price: 8400,
      currency: "USD",
      condition: "New",
      isLimitedEdition: false,
    },
    movement: {
      movementType: "Automatic",
      caliber: "69355",
      powerReserve: 46,
    },
    case: {
      caseMaterial: "StainlessSteel",
      caseDiameter: 41,
      caseThickness: 13,
      waterResistance: 30,
    },
  },
  {
    id: 6,
    coreInfo: {
      brand: "Jaeger-LeCoultre",
      collection: "Reverso",
      model: "Q3978430",
      name: "Reverso Tribute Small Seconds",
      year: 2023,
      description:
        "First developed in 1931 to withstand the rigors of polo matches, the Reverso has become one of the most famous rectangular watches in history. This Tribute model features a stunning green sunray-brushed dial and the iconic swiveling case.",
      imageUrl:
        "https://images.pexels.com/photos/236915/pexels-photo-236915.jpeg?auto=compress&cs=tinysrgb&w=1000",
    },
    commercialInfo: {
      price: 10600,
      currency: "USD",
      condition: "New",
      isLimitedEdition: false,
    },
    movement: {
      movementType: "Manual",
      caliber: "822",
      powerReserve: 42,
    },
    case: {
      caseMaterial: "StainlessSteel",
      caseDiameter: 27.4,
      caseThickness: 8.5,
      waterResistance: 30,
    },
  },
  {
    id: 7,
    coreInfo: {
      brand: "A. Lange & Söhne",
      collection: "Lange 1",
      model: "191.032",
      name: "Lange 1 Pink Gold",
      year: 2022,
      description:
        "The face of A. Lange & Söhne since 1994, the Lange 1 represents the pinnacle of Saxon watchmaking. It features the signature outsize date and a decentralized dial arrangement for perfect legibility.",
      imageUrl:
        "https://images.pexels.com/photos/280250/pexels-photo-280250.jpeg?auto=compress&cs=tinysrgb&w=1000",
    },
    commercialInfo: {
      price: 43000,
      currency: "USD",
      condition: "New",
      isLimitedEdition: false,
    },
    movement: {
      movementType: "Manual",
      caliber: "L121.1",
      powerReserve: 72,
    },
    case: {
      caseMaterial: "Gold",
      caseDiameter: 38.5,
      caseThickness: 9.8,
      waterResistance: 30,
    },
  },
  {
    id: 8,
    coreInfo: {
      brand: "Breguet",
      collection: "Classique",
      model: "5177BR/15/9V6",
      name: "Classique 5177",
      year: 2022,
      description:
        "The Breguet Classique 5177 is the embodiment of the brand's neoclassical style. Featuring the signature fluted caseband, hand-guilloché dial, and blued steel Breguet hands, it is a timeless masterpiece of horology.",
      imageUrl:
        "https://images.pexels.com/photos/280250/pexels-photo-280250.jpeg?auto=compress&cs=tinysrgb&w=1000",
    },
    commercialInfo: {
      price: 24000,
      currency: "USD",
      condition: "New",
      isLimitedEdition: false,
    },
    movement: {
      movementType: "Automatic",
      caliber: "777Q",
      powerReserve: 55,
    },
    case: {
      caseMaterial: "Gold",
      caseDiameter: 38,
      caseThickness: 8.8,
      waterResistance: 30,
    },
  },
  {
    id: 9,
    coreInfo: {
      brand: "Vacheron Constantin",
      collection: "Overseas",
      model: "4500V/110A-B128",
      name: "Overseas Self-Winding",
      year: 2023,
      description:
        "The Vacheron Constantin Overseas is the ultimate elegant sports watch. With its Maltese cross-inspired bezel and integrated bracelet, it captures the spirit of travel and discovery with unparalleled finishing.",
      imageUrl:
        "https://images.pexels.com/photos/1034065/pexels-photo-1034065.jpeg?auto=compress&cs=tinysrgb&w=1000",
    },
    commercialInfo: {
      price: 25000,
      currency: "USD",
      condition: "New",
      isLimitedEdition: false,
    },
    movement: {
      movementType: "Automatic",
      caliber: "5100",
      powerReserve: 60,
    },
    case: {
      caseMaterial: "StainlessSteel",
      caseDiameter: 41,
      caseThickness: 11,
      waterResistance: 150,
    },
  },
  {
    id: 10,
    coreInfo: {
      brand: "Rolex",
      collection: "GMT-Master II",
      model: "126710BLRO",
      name: 'GMT-Master II "Pepsi"',
      year: 2023,
      description:
        "Designed to show the time in two different time zones simultaneously, the GMT-Master II 'Pepsi' is an icon of world travel. It features a bi-color blue and red Cerachrom bezel and is powered by the calibre 3285 movement.",
      imageUrl:
        "https://images.pexels.com/photos/47856/rolex-wrist-watch-clock-gmt-47856.jpeg?auto=compress&cs=tinysrgb&w=1000",
    },
    commercialInfo: {
      price: 22500,
      currency: "USD",
      condition: "New",
      isLimitedEdition: false,
    },
    movement: {
      movementType: "Automatic",
      caliber: "3285",
      powerReserve: 70,
    },
    case: {
      caseMaterial: "StainlessSteel",
      caseDiameter: 40,
      caseThickness: 12,
      waterResistance: 100,
    },
  },
];
