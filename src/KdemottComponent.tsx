import Card from "react-bootstrap/Card";
import { Button, Form } from "react-bootstrap";
import { useState } from "react";

type Pokemon = {
  nationalPokedexNumber: number,
  name: string,
  types: [
    typeOne: string,
    typeTwo?: string,
  ],
  region: string,
  evolvesFrom?: string,
  evolvesInto?: string,
  firstPartnerPokemon?: string,
  earlyRouteBird?: string,
  earlyRouteMammal?: string,
  earlyRouteBug?: string,
  fossil?: string,
  legendary?: string,
  mythical?: string,
  ultraBeast?: string,
  electricRodent?: string,
  babyPokemon?: string,
};

export const KdemottComponent = () => {
  return (
    <Card>
      <Card.Body>
        <Card.Title>
          Choose a Pok&eacute;mon
        </Card.Title>
        <Form>
          <select>
            {/* <option value={{ }}>Some option</option> */}
          </select>
          <Button></Button>
        </Form>
      </Card.Body>
    </Card>
  );

const pokemonInfo: Pokemon[] = [
  {
    nationalPokedexNumber: 1,
    name: "Bulbasaur",
    types: [
      "Grass",
      "Poison"
    ],
    region: "Kanto",
    evolvesInto: "Ivysaur",
    // firstPartnerPokemon: "First Partner Pokémon",
  },
  {
    nationalPokedexNumber: 2,
    name: "Ivysaur",
    types: [
      "Grass",
      "Poison"
    ],
    region: "Kanto",
    evolvesFrom: "Bulbasaur",
    evolvesInto: "Venusaur",
    // firstPartnerPokemon: "Evolves from First Partner Pokémon",
  },
  {
    nationalPokedexNumber: 3,
    name: "Venusaur",
    types: [
      "Grass",
      "Poison"
    ],
    region: "Kanto",
    evolvesFrom: "Ivysaur",
    // firstPartnerPokemon: "Evolves from First Partner Pokémon",
  },
  {
    nationalPokedexNumber: 4,
    name: "Charmander",
    types: ["Fire"],
    region: "Kanto",
    evolvesInto: "Charmeleon",
    // firstPartnerPokemon: "First Partner Pokémon",
  },
  {
    nationalPokedexNumber: 5,
    name: "Charmeleon",
    types: ["Fire"],
    region: "Kanto",
    evolvesFrom: "Charmander",
    evolvesInto: "Charizard",
    // firstPartnerPokemon: "Evolves from First Partner Pokémon",
  },
  {
    nationalPokedexNumber: 6,
    name: "Charizard",
    types: [
      "Fire",
      "Flying"
    ],
    region: "Kanto",
    evolvesFrom: "Charmeleon",
    // firstPartnerPokemon: "Evolves from First Partner Pokémon",
  },
  {
    nationalPokedexNumber: 7,
    name: "Squirtle",
    types: ["Water"],
    region: "Kanto",
    evolvesInto: "Wartortle",
    // firstPartnerPokemon: "First Partner Pokémon",
  },
  {
    nationalPokedexNumber: 8,
    name: "Wartortle",
    types: ["Water"],
    region: "Kanto",
    evolvesFrom: "Squirtle",
    evolvesInto: "Blastoise",
    // firstPartnerPokemon: "Evolves from First Partner Pokémon",
  },
  {
    nationalPokedexNumber: 9,
    name: "Blastoise",
    types: ["Water"],
    region: "Kanto",
    evolvesFrom: "Wartortle",
    // firstPartnerPokemon: "Evolves from First Partner Pokémon",
  },
  // {
  //   nationalPokedexNumber: 10,
  //   name: "Caterpie",
  //   types: ["Bug"],
  //   region: "Kanto",
  //   evolvesInto: "Metapod",
  //   earlyRouteBug: "Early Route Bug",
  // },
  // {
  //   nationalPokedexNumber: 11,
  //   name: "Metapod",
  //   types: ["Bug"],
  //   region: "Kanto",
  //   evolvesFrom: "Caterpie",
  //   evolvesInto: "Butterfree",
  //   earlyRouteBug: "Early Route Bug",
  // },
  // {
  //   nationalPokedexNumber: 12,
  //   name: "Butterfree",
  //   types: [
  //     "Bug",
  //     "Flying"
  //   ],
  //   region: "Kanto",
  //   evolvesFrom: "Metapod",
  //   earlyRouteBug: "Early Route Bug",
  // },
  // {
  //   nationalPokedexNumber: 13,
  //   name: "Weedle",
  //   types: [
  //     "Bug",
  //     "Poison"
  //   ],
  //   region: "Kanto",
  //   evolvesInto: "Kakuna",
  //   earlyRouteBug: "Early Route Bug",
  // },
  // {
  //   nationalPokedexNumber: 14,
  //   name: "Kakuna", types: [
  //     "Bug",
  //     "Poison"
  //   ],
  //   region: "Kanto",
  //   evolvesFrom: "Weedle",
  //   evolvesInto: "Beedrill",
  //   earlyRouteBug: "Early Route Bug",
  // },
  // {
  //   nationalPokedexNumber: 15,
  //   name: "Beedrill",
  //   types: [
  //     "Bug",
  //     "Poison"
  //   ],
  //   region: "Kanto",
  //   evolvesFrom: "Kakuna",
  //   earlyRouteBug: "Early Route Bug",
  // },
  // {
  //   nationalPokedexNumber: 16,
  //   name: "Pidgey",
  //   types: [
  //     "Normal",
  //     "Flying"
  //   ],
  //   region: "Kanto",
  //   evolvesInto: "Pidgeotto",
  //   earlyRouteBird: "Early Route Bird",
  // },
  // {
  //   nationalPokedexNumber: 17,
  //   name: "Pidgeotto",
  //   types: [
  //     "Normal",
  //     "Flying"
  //   ],
  //   region: "Kanto",
  //   evolvesFrom: "Pidgey",
  //   evolvesInto: "Pidgeot",
  //   earlyRouteBird: "Early Route Bird",
  // },
  // {
  //   nationalPokedexNumber: 18,
  //   name: "Pidgeot",
  //   types: [
  //     "Normal",
  //     "Flying"
  //   ],
  //   region: "Kanto",
  //   evolvesFrom: "Pidgeotto",
  //   earlyRouteBird: "Early Route Bird",
  // },
  // {
  //   nationalPokedexNumber: 19,
  //   name: "Rattata",
  //   types: ["Normal"],
  //   region: "Kanto",
  //   evolvesInto: "Raticate",
  //   earlyRouteMammal: "Early Route Mammal",
  // },
  // {
  //   nationalPokedexNumber: 20,
  //   name: "Raticate", types: ["Normal"],
  //   region: "Kanto",
  //   evolvesFrom: "Rattata",
  //   earlyRouteMammal: "Early Route Mammal",
  // },
  {
    nationalPokedexNumber: 172,
    name: "Pichu",
    types: ["Electric"],
    region: "Johto",
    evolvesInto: "Pikachu",
    // babyPokemon: "Baby Pokémon",
    // electricRodent: "Electric Rodent",
  },
  {
    nationalPokedexNumber: 25,
    name: "Pikachu",
    types: ["Electric"],
    region: "Kanto",
    evolvesFrom: "Pichu",
    evolvesInto: "Raichu",
    // firstPartnerPokemon: "First Partner Pokémon",
    // electricRodent: "Electric Rodent",
  },
  {
    nationalPokedexNumber: 26,
    name: "Raichu",
    types: ["Electric"],
    region: "Kanto",
    evolvesFrom: "Pikachu",
    // electricRodent: "Electric Rodent",
  },
  // {
  //   nationalPokedexNumber: 173,
  //   name: "Cleffa",
  //   types: [
  //     "Fairy"
  //   ],
  //   // types: [
  //   //   "Normal"
  //   // ],
  //   region: "Johto",
  //   evolvesInto: "Clefairy",
  //   babyPokemon: "Baby Pokémon",

  // },
  // {
  //   nationalPokedexNumber: 35,
  //   name: "Clefairy",
  //   types: [
  //     "Fairy"
  //   ],
  //   // types: [
  //   //   "Normal"
  //   // ],
  //   region: "Kanto",
  //   evolvesFrom: "Cleffa",
  //   evolvesInto: "Clefable",
  // },
  // {
  //   nationalPokedexNumber: 36,
  //   name: "Clefable",
  //   types: [
  //     "Fairy"
  //   ],
  //   // types: [
  //   //   "Normal"
  //   // ],
  //   region: "Kanto",
  //   evolvesFrom: "Clefairy",
  // },
  // {
  //   nationalPokedexNumber: 174,
  //   name: "Igglybuff",
  //   types: [
  //     "Normal",
  //     "Fairy"
  //   ],
  //   // types: [
  //   //   "Normal"
  //   // ],
  //   region: "Johto",
  //   evolvesInto: "Jigglypuff",
  //   babyPokemon: "Baby Pokémon",

  // },
  // {
  //   nationalPokedexNumber: 39,
  //   name: "Jigglypuff",
  //   types: [
  //     "Normal",
  //     "Fairy"
  //   ],
  //   // types: [
  //   //   "Normal"
  //   // ],
  //   region: "Kanto",
  //   evolvesFrom: "Igglybuff",
  //   evolvesInto: "Wigglytuff",
  // },
  // {
  //   nationalPokedexNumber: 40,
  //   name: "Wigglytuff",
  //   types: [
  //     "Normal",
  //     "Fairy"
  //   ],
  //   // types: [
  //   //   "Normal"
  //   // ],
  //   region: "Kanto",
  //   evolvesFrom: "Jigglypuff",
  // },
  // {
  //   nationalPokedexNumber: 41,
  //   name: "Zubat",
  //   types: [
  //     "Poison",
  //     "Flying"
  //   ],
  //   region: "Kanto",
  //   evolvesInto: "Golbat",
  // },
  // {
  //   nationalPokedexNumber: 42,
  //   name: "Golbat",
  //   types: [
  //     "Poison",
  //     "Flying"
  //   ],
  //   region: "Kanto",
  //   evolvesFrom: "Zubat",
  //   evolvesInto: "Crobat",
  // },
  // {
  //   nationalPokedexNumber: 169,
  //   name: "Crobat",
  //   types: [
  //     "Poison",
  //     "Flying"
  //   ],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 43,
  //   name: "Oddish",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Kanto",
  // },
  // {
  //   nationalPokedexNumber: 44,
  //   name: "Gloom",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Kanto",
  // },
  // {
  //   nationalPokedexNumber: 45,
  //   name: "Vileplume",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Kanto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Bellossom",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Poliwag",
  //   types: ["Water"],
  //   region: "Kanto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Poliwhirl",
  //   types: ["Water"],
  //   region: "Kanto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Poliwrath",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Kanto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Politoed",
  //   types: ["Water",],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Slowpoke",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Kanto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Slowbro",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Kanto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Slowking",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Magnemite",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Kanto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Magneton",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Kanto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Magnezone",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Onix",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Kanto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Steelix",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Tyrogue",
  //   types: ["Fighting"],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Hitmonlee",
  //   types: ["Fighting"],
  //   region: "Kanto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Hitmonchan",
  //   types: ["Fighting"],
  //   region: "Kanto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Hitmontop",
  //   types: ["Fighting"],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Lickitung",
  //   types: ["Normal"],
  //   region: "Kanto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Lickilicky",
  //   types: ["Normal"],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Rhyhorn",
  //   types: [
  //     "",
  //   ],
  //   region: "Kanto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Rhydon",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Kanto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Rhyperior",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Happiny",
  //   types: ["Normal"],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Chansey",
  //   types: ["Normal"],
  //   region: "Kanto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Blissey",
  //   types: ["Normal"],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Tangela",
  //   types: ["Grass"],
  //   region: "Kanto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Tangrowth",
  //   types: ["Grass"],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Horsea",
  //   types: ["Water"],
  //   region: "Kanto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Seadra",
  //   types: ["Water"],
  //   region: "Kanto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Kingdra",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Mime Jr.",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Mr. Mime",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Kanto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Scyther",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Kanto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Scizor",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Smoochum",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Jynx",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Kanto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Elekid",
  //   types: ["Electric"],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Electabuzz",
  //   types: ["Electric"],
  //   region: "Kanto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Electivire",
  //   types: ["Electric"],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Magby",
  //   types: ["Fire"],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Magmar",
  //   types: ["Fire"],
  //   region: "Kanto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Magmortar",
  //   types: ["Fire"],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Eevee",
  //   types: ["Normal"],
  //   region: "Kanto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Vaporeon",
  //   types: ["Water"],
  //   region: "Kanto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Jolteon",
  //   types: ["Electric"],
  //   region: "Kanto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Flareon",
  //   types: ["Fire"],
  //   region: "Kanto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Espeon",
  //   types: ["Psychic"],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Umbreon",
  //   types: ["Dark"],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Leafeon",
  //   types: ["Grass"],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Glaceon",
  //   types: ["Ice"],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Sylveon",
  //   types: ["Fairy"],
  //   region: "Kalos",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Porygon",
  //   types: ["Normal"],
  //   region: "Kanto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Porygon2",
  //   types: ["Normal"],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Porygon-Z",
  //   types: ["Normal"],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Omanyte",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Kanto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Omastar",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Kanto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Kabuto",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Kanto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Kabutops",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Kanto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Aerodactyl",
  //   types: [
  //     "",
  //   ],
  //   region: "Kanto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Munchlax",
  //   types: ["Normal"],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 143,
  //   name: "Snorlax",
  //   types: ["Normal"],
  //   region: "Kanto",
  // },
  // {
  //   nationalPokedexNumber: 144,
  //   name: "Articuno",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Kanto",
  // },
  // {
  //   nationalPokedexNumber: 145,
  //   name: "Zapdos",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Kanto",
  // },
  // {
  //   nationalPokedexNumber: 146,
  //   name: "Moltres",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Kanto",
  // },
  // {
  //   nationalPokedexNumber: 147,
  //   name: "Dratini",
  //   types: ["Dragon"],
  //   region: "Kanto",
  // },
  // {
  //   nationalPokedexNumber: 148,
  //   name: "Dragonair",
  //   types: ["Dragon"],
  //   region: "Kanto",
  // },
  // {
  //   nationalPokedexNumber: 149,
  //   name: "Dragonite",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Kanto",
  // },
  // {
  //   nationalPokedexNumber: 150,
  //   name: "Mewtwo",
  //   types: ["Psychic"],
  //   region: "Kanto",
  // },
  // {
  //   nationalPokedexNumber: 151,
  //   name: "Mew",
  //   types: ["Psychic"],
  //   region: "Kanto",
  //   mythical: "Mythical",
  // },
  {
    nationalPokedexNumber: 152,
    name: "Chikorita",
    types: ["Grass"],
    region: "Johto",
    evolvesInto: "Bayleef",
  },
  {
    nationalPokedexNumber: 153,
    name: "Bayleef",
    types: ["Grass"],
    region: "Johto",
    evolvesFrom: "Chikorita",
    evolvesInto: "Meganium",
  },
  {
    nationalPokedexNumber: 154,
    name: "Meganium",
    types: ["Grass"],
    region: "Johto",
    evolvesFrom: "Bayleef",
  },
  {
    nationalPokedexNumber: 155,
    name: "Cyndaquil",
    types: ["Fire"],
    region: "Johto",
    evolvesInto: "Quilava",
  },
  {
    nationalPokedexNumber: 156,
    name: "Quilava",
    types: ["Fire"],
    region: "Johto",
    evolvesFrom: "Cyndaquil",
    evolvesInto: "Typhlosion",
  },
  {
    nationalPokedexNumber: 157,
    name: "Typhlosion",
    types: ["Fire"],
    region: "Johto",
    evolvesFrom: "Quilava",
  },
  {
    nationalPokedexNumber: 158,
    name: "Totodile",
    types: ["Water"],
    region: "Johto",
    evolvesInto: "Croconaw",
  },
  {
    nationalPokedexNumber: 159,
    name: "Croconaw",
    types: ["Water"],
    region: "Johto",
    evolvesFrom: "Totodile",
    evolvesInto: "Feraligatr",
  },
  {
    nationalPokedexNumber: 160,
    name: "Feraligatr",
    types: ["Water"],
    region: "Johto",
    evolvesFrom: "Croconaw",
  },
  // {
  //   nationalPokedexNumber: 161,
  //   name: "Sentret",
  //   types: ["Normal"],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 162,
  //   name: "Furret",
  //   types: ["Normal"],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Hoothoot",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Noctowl",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Ledyba",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Ledian",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Spinarak",
  //   types: [
  //     "",
  //   ],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Ariados",
  //   types: [
  //     "",
  //   ],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Togepi",
  //   types: [
  //     "",
  //   ],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Togetic",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Togekiss",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Azurill",
  //   types: [
  //     "",
  //   ],
  //   region: "Hoenn",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Marill",
  //   types: [
  //     "",
  //   ],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Azumarill",
  //   types: [
  //     "",
  //   ],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Bonsly",
  //   types: ["Rock"],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Sudowoodo",
  //   types: ["Rock"],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Aipom",
  //   types: ["Normal"],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Ambipom",
  //   types: ["Normal"],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Yanma",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Yanmega",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Murkrow",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Honchkrow",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Misdreavus",
  //   types: ["Ghost"],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Mismagius",
  //   types: ["Ghost"],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Wynaut",
  //   types: ["Psychic"],
  //   region: "Hoenn",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Wobbuffet",
  //   types: ["Psychic"],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Gligar",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Gliscor",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Sneasel",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Weavile",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Swinub",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Piloswine",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Mamoswine",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Mantyke",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Mantine",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 243,
  //   name: "Raikou",
  //   types: ["Electric"],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 244,
  //   name: "Entei",
  //   types: ["Fire"],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 245,
  //   name: "Suicune",
  //   types: ["Water"],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 246,
  //   name: "Larvitar",
  //   types: ["Rock"],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 247,
  //   name: "Pupitar",
  //   types: [
  //     "",
  //   ],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 248,
  //   name: "Tyranitar",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 249,
  //   name: "Lugia",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 250,
  //   name: "Ho-Oh",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Johto",
  // },
  // {
  //   nationalPokedexNumber: 251,
  //   name: "Celebi",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Johto",
  // },
  {
    nationalPokedexNumber: 252,
    name: "Treecko",
    types: ["Grass"],
    region: "Hoenn",
    evolvesInto: "Grovyle",
  },
  {
    nationalPokedexNumber: 253,
    name: "Grovyle",
    types: ["Grass"],
    region: "Hoenn",
    evolvesFrom: "Treecko",
    evolvesInto: "Sceptile",
  },
  {
    nationalPokedexNumber: 254,
    name: "Sceptile",
    types: ["Grass"],
    region: "Hoenn",
    evolvesFrom: "Grovyle",
  },
  {
    nationalPokedexNumber: 255,
    name: "Torchic",
    types: ["Fire"],
    region: "Hoenn",
    evolvesInto: "Combusken",
  },
  {
    nationalPokedexNumber: 256,
    name: "Combusken",
    types: [
      "Fire",
      "Fighting"
    ],
    region: "Hoenn",
    evolvesFrom: "Torchic",
    evolvesInto: "Blaziken",
  },
  {
    nationalPokedexNumber: 257,
    name: "Blaziken",
    types: [
      "Fire",
      "Fighting"
    ],
    region: "Hoenn",
    evolvesFrom: "Combusken",
  },
  {
    nationalPokedexNumber: 258,
    name: "Mudkip",
    types: ["Water"],
    region: "Hoenn",
    evolvesInto: "Marshtomp",
  },
  {
    nationalPokedexNumber: 259,
    name: "Marshtomp",
    types: [
      "Water",
      "Ground"
    ],
    region: "Hoenn",
    evolvesFrom: "Mudkip",
    evolvesInto: "Swampert",
  },
  {
    nationalPokedexNumber: 260,
    name: "Swampert",
    types: [
      "Water",
      "Ground"
    ],
    region: "Hoenn",
    evolvesFrom: "Marshtomp",
  },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Zigzagoon",
  //   types: ["Normal"],
  //   region: "Hoenn",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Linoone",
  //   types: ["Normal"],
  //   region: "Hoenn",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Wurmple",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Hoenn",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Silcoon",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Hoenn",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Beautifly",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Hoenn",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Cascoon",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Hoenn",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Dustox",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Hoenn",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Taillow",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Hoenn",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Swellow",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Hoenn",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Ralts",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Hoenn",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Kirlia",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Hoenn",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Gardevoir",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Hoenn",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Gallade",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Nosepass",
  //   types: [
  //     "",
  //   ],
  //   region: "Hoenn",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Probopass",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Plusle",
  //   types: ["Electric"],
  //   region: "Hoenn",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Minun",
  //   types: ["Electric"],
  //   region: "Hoenn",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Budew",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Roselia",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Hoenn",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Roserade",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Lileep",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Hoenn",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Cradily",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Hoenn",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Anorith",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Hoenn",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Armaldo",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Hoenn",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Duskull",
  //   types: ["Ghost"],
  //   region: "Hoenn",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Dusclops",
  //   types: ["Ghost"],
  //   region: "Hoenn",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Dusknoir",
  //   types: ["Ghost"],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Chingling",
  //   types: [
  //     "",
  //   ],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Chimecho",
  //   types: [
  //     "",
  //   ],
  //   region: "Hoenn",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Snorunt",
  //   types: ["Ice"],
  //   region: "Hoenn",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Glalie",
  //   types: [
  //     "",
  //   ],
  //   region: "Hoenn",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Froslass",
  //   types: [
  //     "",
  //   ],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Bagon",
  //   types: ["Dragon"],
  //   region: "Hoenn",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Shelgon",
  //   types: ["Dragon"],
  //   region: "Hoenn",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Salamence",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Hoenn",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Beldum",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Hoenn",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Metang",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Hoenn",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Metagross",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Hoenn",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Regirock",
  //   types: ["Rock"],
  //   region: "Hoenn",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Regice",
  //   types: ["Ice"],
  //   region: "Hoenn",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Registeel",
  //   types: ["Steel"],
  //   region: "Hoenn",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Latias",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Hoenn",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Latios",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Hoenn",
  // },
  // {
  //   nationalPokedexNumber: 382,
  //   name: "Kyogre",
  //   types: ["Water"],
  //   region: "Hoenn",
  // },
  // {
  //   nationalPokedexNumber: 383,
  //   name: "Groudon",
  //   types: ["Ground"],
  //   region: "Hoenn",
  // },
  // {
  //   nationalPokedexNumber: 384,
  //   name: "Rayquaza",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Hoenn",
  // },
  // {
  //   nationalPokedexNumber: 385,
  //   name: "Jirachi",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Hoenn",
  // },
  // {
  //   nationalPokedexNumber: 386,
  //   name: "Deoxys",
  //   types: ["Psychic"],
  //   region: "Hoenn",
  // },
  {
    nationalPokedexNumber: 387,
    name: "Turtwig",
    types: ["Grass"],
    region: "Sinnoh",
    evolvesInto: "Grotle",
  },
  {
    nationalPokedexNumber: 388,
    name: "Grotle",
    types: ["Grass"],
    region: "Sinnoh",
    evolvesFrom: "Turtwig",
    evolvesInto: "Torterra",
  },
  {
    nationalPokedexNumber: 389,
    name: "Torterra",
    types: [
      "Grass",
      "Ground"
    ],
    region: "Sinnoh",
    evolvesFrom: "Grotle",
  },
  {
    nationalPokedexNumber: 390,
    name: "Chimchar",
    types: ["Fire"],
    region: "Sinnoh",
    evolvesInto: "Monferno",
  },
  {
    nationalPokedexNumber: 391,
    name: "Monferno",
    types: [
      "Fire",
      "Fighting"
    ],
    region: "Sinnoh",
    evolvesFrom: "Chimchar",
    evolvesInto: "Infernape",
  },
  {
    nationalPokedexNumber: 392,
    name: "Infernape",
    types: [
      "Fire",
      "Fighting"
    ],
    region: "Sinnoh",
    evolvesFrom: "Monferno",
  },
  {
    nationalPokedexNumber: 393,
    name: "Piplup",
    types: ["Water"],
    region: "Sinnoh",
    evolvesInto: "Prinplup",
  },
  {
    nationalPokedexNumber: 394,
    name: "Prinplup",
    types: ["Water"],
    region: "Sinnoh",
    evolvesFrom: "Piplup",
    evolvesInto: "Empoleon",
  },
  {
    nationalPokedexNumber: 395,
    name: "Empoleon",
    types: [
      "Water",
      "Steel"
    ],
    region: "Sinnoh",
    evolvesFrom: "Prinplup",
  },
  // {
  //   nationalPokedexNumber: 396,
  //   name: "Starly",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 397,
  //   name: "Staravia",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 398,
  //   name: "Staraptor",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 399,
  //   name: "Bidoof",
  //   types: ["Normal"],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 400,
  //   name: "Bibarel",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 401,
  //   name: "Kricketot",
  //   types: ["Bug"],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 402,
  //   name: "Kricketune",
  //   types: ["Bug"],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Cranidos",
  //   types: [
  //     "",
  //   ],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Rampardos",
  //   types: [
  //     "",
  //   ],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Shieldon",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Bastiodon",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Pachirisu",
  //   types: ["Electric"],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Gible",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Gabite",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Garchomp",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Uxie",
  //   types: ["Psychic"],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Mesprit",
  //   types: ["Psychic"],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Azelf",
  //   types: ["Psychic"],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 483,
  //   name: "Dialga",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 484,
  //   name: "Palkia",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 485,
  //   name: "Heatran",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 486,
  //   name: "Regigigas",
  //   types: ["Normal"],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 487,
  //   name: "Giratina",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 488,
  //   name: "Cresselia",
  //   types: ["Psychic"],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 489,
  //   name: "Phione",
  //   types: ["Water"],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 490,
  //   name: "Manaphy",
  //   types: ["Water"],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 491,
  //   name: "Darkrai",
  //   types: ["Dark"],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 492,
  //   name: "Shaymin",
  //   types: [
  //     "",
  //   ],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 493,
  //   name: "Arceus",
  //   types: ["Normal"],
  //   region: "Sinnoh",
  // },
  // {
  //   nationalPokedexNumber: 494,
  //   name: "Victini",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Unova",
  // },
  {
    nationalPokedexNumber: 495,
    name: "Snivy",
    types: ["Grass"],
    region: "Unova",
    evolvesInto: "Servine",
  },
  {
    nationalPokedexNumber: 496,
    name: "Servine",
    types: ["Grass"],
    region: "Unova",
    evolvesFrom: "Snivy",
    evolvesInto: "Serperior",
  },
  {
    nationalPokedexNumber: 497,
    name: "Serperior",
    types: ["Grass"],
    region: "Unova",
    evolvesFrom: "Servine",
  },
  {
    nationalPokedexNumber: 498,
    name: "Tepig",
    types: ["Fire"],
    region: "Unova",
    evolvesInto: "Pignite"
  },
  {
    nationalPokedexNumber: 499,
    name: "Pignite",
    types: [
      "Fire",
      "Fighting"
    ],
    region: "Unova",
    evolvesFrom: "Tepig",
    evolvesInto: "Emboar",
  },
  {
    nationalPokedexNumber: 500,
    name: "Emboar",
    types: [
      "Fire",
      "Fighting"
    ],
    region: "Unova",
    evolvesFrom: "Pignite",
  },
  {
    nationalPokedexNumber: 501,
    name: "Oshawott",
    types: ["Water"],
    region: "Unova",
    evolvesInto: "Dewott",
  },
  {
    nationalPokedexNumber: 502,
    name: "Dewott",
    types: ["Water"],
    region: "Unova",
    evolvesFrom: "Oshawott",
    evolvesInto: "Samurott",
  },
  {
    nationalPokedexNumber: 503,
    name: "Samurott",
    types: ["Water"],
    region: "Unova",
    evolvesFrom: "Dewott",
  },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Patrat",
  //   types: ["Normal"],
  //   region: "Unova",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Watchog",
  //   types: ["Normal"],
  //   region: "Unova",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Pidove",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Unova",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Tranquill",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Unova",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Unfezant",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Unova",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Sewaddle",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Unova",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Swadloon",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Unova",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Leavanny",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Unova",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Venipede",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Unova",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Whirlipede",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Unova",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Scolipede",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Unova",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Tirtouga",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Unova",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Carracosta",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Unova",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Archen",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Unova",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Archeops",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Unova",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Emolga",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Unova",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Axew",
  //   types: ["Dragon"],
  //   region: "Unova",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Fraxure",
  //   types: ["Normal"],
  //   region: "Unova",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Haxorus",
  //   types: ["Dragon"],
  //   region: "Unova",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Deino",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Unova",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Zweilous",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Unova",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Hydreigon",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Unova",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Cobalion",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Unova",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Terrakion",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Unova",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Virizion",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Unova",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Tornadus",
  //   types: ["Flying"],
  //   region: "Unova",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Thundurus",
  //   types: [
  //     "",
  //   ],
  //   region: "Unova",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Reshiram",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Unova",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Zekrom",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Unova",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Landorus",
  //   types: [
  //     "",
  //   ],
  //   region: "Unova",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Kyurem",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Unova",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Keldeo",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Unova",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Meloetta",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Unova",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Genesect",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Unova",
  // },
  {
    nationalPokedexNumber: 650,
    name: "Chespin",
    types: ["Grass"],
    region: "Kalos",
    evolvesInto: "Quilladin",
  },
  {
    nationalPokedexNumber: 651,
    name: "Quilladin",
    types: ["Grass"],
    region: "Kalos",
    evolvesFrom: "Chespin",
    evolvesInto: "Chesnaught",
  },
  {
    nationalPokedexNumber: 652,
    name: "Chesnaught",
    types: [
      "Grass",
      "Fighting"
    ],
    region: "Kalos",
    evolvesFrom: "Quilladin",
  },
  {
    nationalPokedexNumber: 653,
    name: "Fennekin",
    types: ["Fire"],
    region: "Kalos",
    evolvesInto: "Braixen",
  },
  {
    nationalPokedexNumber: 654,
    name: "Braixen",
    types: ["Fire"],
    region: "Kalos",
    evolvesFrom: "Fennekin",
    evolvesInto: "Delphox",
  },
  {
    nationalPokedexNumber: 655,
    name: "Delphox",
    types: [
      "Fire",
      "Psychic"
    ],
    region: "Kalos",
    evolvesFrom: "Braixen",
  },
  {
    nationalPokedexNumber: 656,
    name: "Froakie",
    types: ["Water"],
    region: "Kalos",
    evolvesInto: "Frogadier",
  },
  {
    nationalPokedexNumber: 657,
    name: "Frogadier",
    types: ["Water"],
    region: "Kalos",
    evolvesFrom: "Froakie",
    evolvesInto: "Greninja",
  },
  {
    nationalPokedexNumber: 658,
    name: "Greninja",
    types: [
      "Water",
      "Dark"
    ],
    region: "Kalos",
    evolvesFrom: "Frogadier",
  },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Bunnelby",
  //   types: ["Normal"],
  //   region: "Kalos",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Diggersby",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Kalos",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Fletchling",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Kalos",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Fletchinder",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Kalos",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Talonflame",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Kalos",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Scatterbug",
  //   types: ["Bug"],
  //   region: "Kalos",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Spewpa",
  //   types: ["Bug"],
  //   region: "Kalos",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Vivillon",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Kalos",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Tyrunt",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Kalos",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Tyrantrum",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Kalos",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Amaura",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Kalos",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Aurorus",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Kalos",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Dedenne",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Kalos",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Goomy",
  //   types: ["Dragon"],
  //   region: "Kalos",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Sliggoo",
  //   types: ["Dragon"],
  //   region: "Kalos",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Goodra",
  //   types: ["Dragon"],
  //   region: "Kalos",
  // },
  // {
  //   nationalPokedexNumber: 714,
  //   name: "Noibat",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Kalos",
  // },
  // {
  //   nationalPokedexNumber: 715,
  //   name: "Noivern",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Kalos",
  // },
  // {
  //   nationalPokedexNumber: 716,
  //   name: "Xerneas",
  //   types: ["Fairy"],
  //   region: "Kalos",
  // },
  // {
  //   nationalPokedexNumber: 717,
  //   name: "Yveltal",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Kalos",
  // },
  // {
  //   nationalPokedexNumber: 718,
  //   name: "Zygarde",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Kalos",
  // },
  // {
  //   nationalPokedexNumber: 719,
  //   name: "Diancie",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Kalos",
  // },
  // {
  //   nationalPokedexNumber: 720,
  //   name: "Hoopa",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Kalos",
  // },
  // {
  //   nationalPokedexNumber: 721,
  //   name: "Volcanion",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Kalos",
  // },
  {
    nationalPokedexNumber: 722,
    name: "Rowlet",
    types: [
      "Grass",
      "Flying"
    ],
    region: "Alola",
    evolvesInto: "Dartrix",
  },
  {
    nationalPokedexNumber: 723,
    name: "Dartrix",
    types: [
      "Grass",
      "Flying"
    ],
    region: "Alola",
    evolvesFrom: "Rowlet",
    evolvesInto: "Decidueye",
  },
  {
    nationalPokedexNumber: 724,
    name: "Decidueye",
    types: [
      "Grass",
      "Ghost"
    ],
    region: "Alola",
    evolvesFrom: "Dartrix",
  },
  {
    nationalPokedexNumber: 725,
    name: "Litten",
    types: ["Fire"],
    region: "Alola",
    evolvesInto: "Torracat",
  },
  {
    nationalPokedexNumber: 726,
    name: "Torracat",
    types: ["Fire"],
    region: "Alola",
    evolvesFrom: "Litten",
    evolvesInto: "Incineroar",
  },
  {
    nationalPokedexNumber: 727,
    name: "Incineroar",
    types: [
      "Fire",
      "Dark"
    ],
    region: "Alola",
    evolvesFrom: "Torracat",
  },
  {
    nationalPokedexNumber: 728,
    name: "Popplio",
    types: ["Water"],
    region: "Alola",
    evolvesInto: "Brionne",
  },
  {
    nationalPokedexNumber: 729,
    name: "Brionne",
    types: ["Water"],
    region: "Alola",
    evolvesFrom: "Popplio",
    evolvesInto: "Primarina",
  },
  {
    nationalPokedexNumber: 730,
    name: "Primarina",
    types: [
      "Water",
      "Fairy"
    ],
    region: "Alola",
    evolvesFrom: "Brionne",
  },
  // {
  //   nationalPokedexNumber: 731,
  //   name: "Pikipek",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Alola",
  // },
  // {
  //   nationalPokedexNumber: 732,
  //   name: "Trumbeak",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Alola",
  // },
  // {
  //   nationalPokedexNumber: 733,
  //   name: "Toucannon",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Alola",
  // },
  // {
  //   nationalPokedexNumber: 734,
  //   name: "Yungoos",
  //   types: ["Normal"],
  //   region: "Alola",
  // },
  // {
  //   nationalPokedexNumber: 735,
  //   name: "Gumshoos",
  //   types: ["Normal"],
  //   region: "Alola",
  // },
  // {
  //   nationalPokedexNumber: 736,
  //   name: "Grubbin",
  //   types: [
  //     "",
  //   ],
  //   region: "Alola",
  // },
  // {
  //   nationalPokedexNumber: 737,
  //   name: "Charjabug",
  //   types: [
  //     "",
  //   ],
  //   region: "Alola",
  // },
  // {
  //   nationalPokedexNumber: 738,
  //   name: "Vikavolt",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Alola",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Type: Null",
  //   types: [
  //     "Normal",
  //   ],
  //   region: "Alola",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Silvally",
  //   types: [
  //     "Normal",
  //   ],
  //   region: "Alola",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Togedemaru",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Alola",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Jangmo-o",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Alola",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Hakamo-o",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Alola",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Kommo-o",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Alola",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Tapu Koko",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Alola",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Tapu Lele",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Alola",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Tapu Bulu",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Alola",
  // },
  // {
  //   nationalPokedexNumber: 0,
  //   name: "Tapu Fini",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Alola",
  // },
  // {
  //   nationalPokedexNumber: 789,
  //   name: "Cosmog",
  //   types: [
  //     "",
  //   ],
  //   region: "Alola",
  // },
  // {
  //   nationalPokedexNumber: 790,
  //   name: "Cosmoem",
  //   types: [
  //     "",
  //   ],
  //   region: "Alola",
  // },
  // {
  //   nationalPokedexNumber: 791,
  //   name: "Solgaleo",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Alola",
  // },
  // {
  //   nationalPokedexNumber: 792,
  //   name: "Lunala",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Alola",
  // },
  // {
  //   nationalPokedexNumber: 793,
  //   name: "Nihilego",
  //   types: [
  //     "",
  //   ],
  //   region: "Alola",
  // },
  // {
  //   nationalPokedexNumber: 794,
  //   name: "Buzzwole",
  //   types: [
  //     "",
  //   ],
  //   region: "Alola",
  // },
  // {
  //   nationalPokedexNumber: 795,
  //   name: "Pheromosa",
  //   types: [
  //     "",
  //   ],
  //   region: "Alola",
  // },
  // {
  //   nationalPokedexNumber: 796,
  //   name: "Xurkitree",
  //   types: [
  //     "",
  //   ],
  //   region: "Alola",
  // },
  // {
  //   nationalPokedexNumber: 797,
  //   name: "Celesteela",
  //   types: [
  //     "",
  //   ],
  //   region: "Alola",
  // },
  // {
  //   nationalPokedexNumber: 798,
  //   name: "Kartana",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Alola",
  // },
  // {
  //   nationalPokedexNumber: 799,
  //   name: "Guzzlord",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Alola",
  // },
  // {
  //   nationalPokedexNumber: 800,
  //   name: "Necrozma",
  //   types: [
  //     "",
  //   ],
  //   region: "Alola",
  // },
  // {
  //   nationalPokedexNumber: 801,
  //   name: "Magearna",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Alola",
  // },
  // {
  //   nationalPokedexNumber: 802,
  //   name: "Marshadow",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Alola",
  // },
  // {
  //   nationalPokedexNumber: 803,
  //   name: "Poipole",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Alola",
  // },
  // {
  //   nationalPokedexNumber: 804,
  //   name: "Naganadel",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Alola",
  // },
  // {
  //   nationalPokedexNumber: 805,
  //   name: "Stakataka",
  //   types: [
  //     "",
  //   ],
  //   region: "Alola",
  // },
  // {
  //   nationalPokedexNumber: 806,
  //   name: "Blacephalon",
  //   types: [
  //     "",
  //     ""
  //   ],
  //   region: "Alola",
  // },
  // {
  //   nationalPokedexNumber: 807,
  //   name: "Zeraora",
  //   types: ["Electric"],
  //   region: "Alola",
  // }
];

  const pokemonInfoOutput = useState(
    pokemonInfo.map(
      x => (
        {
          ...x,
          checked: false,
        }
      )
    )
  );

  useState(pokemonInfoOutput)
};