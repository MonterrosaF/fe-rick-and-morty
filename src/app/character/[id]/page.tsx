import { prefetchCharacterById } from "@/store/queries/characters/get-characters-server";
import CharacterPage from "@/views/character";
import { HydrationBoundary } from "@tanstack/react-query";

export default async function Character({
  params,
}: {
  params: { id: string };
}) {
  const dehydratedState = await prefetchCharacterById({ id: params.id });
  return (
    <HydrationBoundary state={dehydratedState}>
      <CharacterPage />
    </HydrationBoundary>
  );
}
