"use client";

/* eslint-disable @next/next/no-img-element */
import { useGetCharacterById } from "@/store/queries/characters/get-characters-client";
import { useParams } from "next/navigation";
import NoData from "./components/no-data";

const CharacterPage = () => {
  const { id } = useParams() as { id: string };
  const { data } = useGetCharacterById({ id });

  if (!data) return <NoData />;
  return (
    <main className="w-full h-screen flex flex-col justify-center items-center max-w-5xl mx-auto p-4">
      <h1 className="text-4xl font-bold text-center my-8">{data.name}</h1>
      <section className="w-full grid grid-cols-3 gap-4">
        <aside className="col-span-1">
          <img
            src={data.image}
            alt={data.name}
            className="w-full h-auto object-cover rounded-lg"
          />
        </aside>
        <aside className="col-span-2">
          <h2 className="text-2xl font-semibold mb-4">Details</h2>
          <p className="text-gray-700">Location: {data.location.name}</p>
          <p className="text-gray-700">Species: {data.species}</p>
          <p className="text-gray-700">Status: {data.status}</p>
          <p className="text-gray-700">Gender: {data.gender}</p>
          <p className="text-gray-700">Name: {data.origin.name}</p>
          <p className="text-gray-700">Episodes: {data.episode.length}</p>
        </aside>
      </section>
    </main>
  );
};

export default CharacterPage;
