import { SplashScreen } from "@/core/components";
import { prefetchCharacters } from "@/store/queries/characters/get-characters-server";
import HomePage from "@/views/home";
import { HydrationBoundary } from "@tanstack/react-query";
import { Suspense } from "react";

export default async function Home() {
  const dehydratedState = await prefetchCharacters();
  return (
    <HydrationBoundary state={dehydratedState}>
      <Suspense fallback={<SplashScreen />}>
        <HomePage />
      </Suspense>
    </HydrationBoundary>
  );
}
