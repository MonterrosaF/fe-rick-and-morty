import axios from "axios";

export const rickAndMortyAPI = () => {
  return axios.create({
    baseURL: process.env.NEXT_PUBLIC_BASE_URL,
  });
};
