import { CacheDurations } from "@/constants/cache-durations.constant";
import {
  getCharacterById,
  getCharacters,
  GetCharactersParams,
} from "@/services/characters.service";

export const baseGetCharactersQueryKey = "getCharacters";

export const getCharactersQuery = ({ page }: GetCharactersParams) => {
  return {
    staleTime: CacheDurations.ONE_HOUR_IN_MILIS,
    queryKey: [baseGetCharactersQueryKey, page],
    queryFn: async () => {
      return await getCharacters({ page });
    },
  };
};

export const baseGetCharacterByIdQueryKey = "getCharacterById";

export const getCharacterByIdQuery = ({ id }: { id: string }) => {
  return {
    staleTime: CacheDurations.ONE_HOUR_IN_MILIS,
    queryKey: [baseGetCharacterByIdQueryKey, id],
    queryFn: async () => {
      return await getCharacterById({ id });
    },
  };
};
