"use client";

import { SplashScreen } from "@/core/components";
import Skeleton from "@/core/components/skeleton/skeleton";
import NoData from "./components/no-data";
import CharacterCard from "./components/character-card";
import { Pagination } from "@/core/components/pagination";
import HomeProvider, { useHomeContext } from "./context/home-context";

const HomePage = () => {
  const { isLoading } = useHomeContext();
  if (isLoading) return <SplashScreen />;

  return (
    <main className="max-w-5xl mx-auto p-4">
      <h1 className="text-4xl font-bold text-center my-8">Rick and Morty</h1>
      <input className="w-full" />
      <CharacterList />
    </main>
  );
};

const CharacterList = () => {
  const { data, isFetching, page, setPage } = useHomeContext();

  if (isFetching) return <CharacterListSkeleton />;

  if (!data?.results.length) return <NoData />;

  return (
    <section className="flex flex-wrap gap-4 p-4 justify-center">
      {data.results.map((character) => (
        <CharacterCard key={character.id} {...character} />
      ))}
      <Pagination
        currentPage={page}
        totalPages={String(data.info.pages)}
        onPageChange={setPage}
      />
    </section>
  );
};

const CharacterListSkeleton = () => {
  return (
    <div className="flex flex-wrap gap-4 p-4 justify-center">
      {[...Array(10)].map((_, index) => (
        <Skeleton key={index} className="h-[200px] w-[200px] rounded-lg" />
      ))}
    </div>
  );
};

export default function HomePageContainer() {
  return (
    <HomeProvider>
      <HomePage />
    </HomeProvider>
  );
}
