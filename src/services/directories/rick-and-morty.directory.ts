export const rickAndMortyDirectory = {
  getCharacters: (page: string) => `/character?page=${page}`,
  getCharacterById: (id: string) => `/character/${id}`,
};
