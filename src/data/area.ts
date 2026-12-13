import { ImageSourcePropType } from "react-native";

export type Area = {
  id: string,
  name: string,
  image: ImageSourcePropType,
  route: string,
  preposition: string,
};

export const area: Area[] = [
  {
    id: "kungsholmen",
    name: "Kungsholmen",
    image: require("../../assets/images/kungsholmen.jpg"),
    route: "/kungsholmen",
    preposition: "på"
  },
  {
    id: "sodermalm",
    name: "Södermalm",
    image: require("../../assets/images/sodermalm.jpg"),
    route: "/sodermalm",
    preposition: "på"
  },
  {
    id: "gamlastan",
    name: "Gamla Stan",
    image: require("../../assets/images/gamlastan.jpg"),
    route: "/gamlastan",
    preposition: "i"
  },
  {
    id: "ostermalm",
    name: "Östermalm",
    image: require("../../assets/images/ostermalm.jpg"),
    route: "/ostermalm",
    preposition: "på"
  },
  {
    id: "vasastan",
    name: "Vasastan",
    image: require("../../assets/images/vasastan.jpg"),
    route: "/vasastan",
    preposition: "i"
  },
  {
    id: "liljeholmen",
    name: "Liljeholmen",
    image: require("../../assets/images/liljeholmen.jpg"),
    route: "/liljeholmen",
    preposition: "i"
  },
  {
    id: "aspudden",
    name: "Aspudden",
    image: require("../../assets/images/aspudden.jpg"),
    route: "/aspudden",
    preposition: "i"
  },
  {
    id: "midsommarkransen",
    name: "Midsommarkransen",
    image: require("../../assets/images/midsommarkransen.jpg"),
    route: "/midsommarkransen",
    preposition: "i"
  },
  {
    id: "grondal",
    name: "Gröndal",
    image: require("../../assets/images/grondal.jpg"),
    route: "/grondal",
    preposition: "i"
  },
  {
    id: "hammarbysjostad",
    name: "Hammarby Sjöstad",
    image: require("../../assets/images/hammarbysjostad.jpg"),
    route: "/hammarbysjostad",
    preposition: "i"
  },

];
