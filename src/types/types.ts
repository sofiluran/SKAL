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
  currency?: string;
  image: ImageSourcePropType | null;
  isFavorite: boolean;
};