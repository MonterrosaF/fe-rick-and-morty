import { PaginatedCharacters } from "@/models/character.model";
import { useGetCharacters } from "@/store/queries/characters/get-characters-client";
import { useRouter, useSearchParams } from "next/navigation";
import { createContext, useContext } from "react";
import { charactersSearchParams } from "../constants/characters-search-params.constant";

type THomeContext = {
  data: Optional<PaginatedCharacters>;
  isLoading: boolean;
  isFetching: boolean;

  page: string;
  setPage: (page: string) => void;
};

const HomeContext = createContext({} as THomeContext);

const HomeProvider = ({ children }: React.PropsWithChildren) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const pageValue = searchParams.get("page") || "1";

  const { data, isFetching, isLoading } = useGetCharacters({ page: pageValue });

  const appendQuery = (key: string, value: string) => {
    const params = new URLSearchParams(Array.from(searchParams.entries()));
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    return router.push(`?${params.toString()}`);
  };

  const setPage = (page: string) => {
    appendQuery(charactersSearchParams.page, page);
  };

  return (
    <HomeContext.Provider
      value={{ data, isFetching, isLoading, page: pageValue, setPage }}
    >
      {children}
    </HomeContext.Provider>
  );
};

export const useHomeContext = () => {
  const context = useContext(HomeContext);
  if (!context) {
    throw new Error("useHomeContext must be used within a HomeProvider");
  }
  return context;
};

export default HomeProvider;
