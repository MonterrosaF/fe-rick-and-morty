import { CharacterModel, PaginatedCharacters } from "@/models/character.model";
import { rickAndMortyAPI } from "./api-instance";
import { rickAndMortyDirectory } from "./directories/rick-and-morty.directory";

export type GetCharactersParams = {
  page: string;
};

export const getCharacters = async ({ page }: GetCharactersParams) => {
  const response = await rickAndMortyAPI().get<PaginatedCharacters>(
    rickAndMortyDirectory.getCharacters(page)
  );
  return response.data;
};

export const getCharacterById = async ({ id }: { id: string }) => {
  const response = await rickAndMortyAPI().get<CharacterModel>(
    rickAndMortyDirectory.getCharacterById(id)
  );
  return response.data;
};
