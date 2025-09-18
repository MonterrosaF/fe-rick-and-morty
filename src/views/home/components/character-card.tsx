/* eslint-disable @next/next/no-img-element */
import { CharacterModel } from "@/models/character.model";
import React from "react";

const CharacterCard = ({ name, image, species }: CharacterModel) => {
  return (
    <article className="w-[200px] h-[200px] rounded-lg relative">
      <img
        src={image}
        alt={name}
        className="w-full h-full object-cover rounded-lg"
      />
      <div className="absolute inset-0 bg-black opacity-0 rounded-lg hover:opacity-80 transition-opacity duration-300 flex flex-col justify-center items-center">
        <h1 className="font-bold text-white text-center">{name}</h1>
        <h2 className="font-semibold text-white">{species}</h2>
      </div>
    </article>
  );
};

export default CharacterCard;
