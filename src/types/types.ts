import { ImageSourcePropType } from "react-native";

export type BarType = {
  id: string;
  name: string;
  area: string;
  address: string;
  coordinates: {
    latitude: number;
    longitude: number;
  };
  category: string;
  vibe: string[];
  description: string;
  prices: {
    beer: number;
    wine: number;
    cocktail: number;
  };
  image: ImageSourcePropType | null;
};

export type Area = {
  id: string,
  name: string,
  image: ImageSourcePropType,
  route: string,
  preposition: string,
};