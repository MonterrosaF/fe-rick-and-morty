import { dehydrate, QueryClient } from "@tanstack/react-query";
import {
  getCharacterByIdQuery,
  getCharactersQuery,
} from "./get-characters-query";

export const prefetchCharacters = async () => {
  const queryClient = new QueryClient();

  const { queryKey, staleTime, queryFn } = getCharactersQuery({ page: "1" });

  await queryClient.prefetchQuery({
    queryKey,
    queryFn,
    staleTime,
  });

  return dehydrate(queryClient);
};

export const prefetchCharacterById = async ({ id }: { id: string }) => {
  const queryClient = new QueryClient();

  const { queryKey, staleTime, queryFn } = getCharacterByIdQuery({ id });

  await queryClient.prefetchQuery({
    queryKey,
    queryFn,
    staleTime,
  });

  return dehydrate(queryClient);
};
