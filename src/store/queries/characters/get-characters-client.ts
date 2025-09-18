import { keepPreviousData, useQuery } from "@tanstack/react-query";
import {
  getCharacterByIdQuery,
  getCharactersQuery,
} from "./get-characters-query";
import { GetCharactersParams } from "@/services/characters.service";

export const useGetCharacters = ({ page }: GetCharactersParams) => {
  const { queryKey, staleTime, queryFn } = getCharactersQuery({ page });

  const { data, isLoading, isFetching } = useQuery({
    queryKey,
    queryFn,
    staleTime,
    placeholderData: keepPreviousData,
  });

  return { data, isLoading, isFetching };
};

export const useGetCharacterById = ({ id }: { id: string }) => {
  const { queryKey, staleTime, queryFn } = getCharacterByIdQuery({ id });

  const { data, isLoading, isFetching } = useQuery({
    queryKey,
    queryFn,
    staleTime,
    placeholderData: keepPreviousData,
  });

  return { data, isLoading, isFetching };
};
