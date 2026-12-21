import { heroApi } from "../api/hero.api";
import type { Hero } from "../types/hero.interface";
import type { OptionsSearch } from "../types/options-search.interface";

const BASE_URL = import.meta.env.VITE_API_URL;

export const searchHeroesAction = async (options: OptionsSearch = {}) => {
  if (
    !options.name &&
    !options.team &&
    !options.category &&
    !options.universe &&
    !options.status &&
    !options.strength
  ) {
    return [];
  }

  const { data: searchedHeroes } = await heroApi.get<Hero[]>(`/search/`, {
    params: options,
  });

  return searchedHeroes.map((hero) => ({
    ...hero,
    image: `${BASE_URL}/images/${hero.image}`,
  }));
};
