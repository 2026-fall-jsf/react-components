import { useState } from "react";
import Card from "react-bootstrap/Card";
import { Button, Form } from "react-bootstrap";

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
  // firstPartnerPokemon?: string,
  // earlyRouteBird?: string,
  // earlyRouteMammal?: string,
  // earlyRouteBug?: string,
  // fossil?: string,
  // legendary?: string,
  // mythical?: string,
  // ultraBeast?: string,
  // electricRodent?: string,
  // babyPokemon?: string,
};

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
];

export const KdemottComponent = () => {

  const [pokemonInfoOutput, pokemon] = useState("");

  const [y, z] = useState("");

  const selectedPokemon = pokemonInfo.filter(
    (p) => p.name === pokemonInfoOutput
  )[0]

  return (
    <Card className="KdemottComponent">
      <Card.Body>
        <Card.Title>
          Choose a Pok&eacute;mon
        </Card.Title>
        <Form>
          <select
            value={y}
            onChange={(e) => z(e.target.value)}
          >
            <option value="">-- Choose a Pok&eacute;mon --</option>
            {
              pokemonInfo.map(
                x => (
                  <option 
                    key={x.name}
                    value={x.name}
                  >
                    {x.name}
                  </option>
                )
              )
            }
          </select>
          <Button onClick={() => pokemon(y)}>
            Choose
          </Button>
        </Form>
        { pokemonInfoOutput && ( 
          <div className="pokemonInfoOutput">
            <div>
                <img
                  src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${selectedPokemon.nationalPokedexNumber}.png`}
                  alt={selectedPokemon.name}
                />
            </div>
            <div className="textOutput">
              <p>#
                {
                  selectedPokemon.nationalPokedexNumber < 10
                    ? "00"
                    : ""
                }
                {
                  selectedPokemon.nationalPokedexNumber < 100 && selectedPokemon.nationalPokedexNumber >= 10
                    ? "0"
                    : ""
                }
                { selectedPokemon.nationalPokedexNumber }
              </p>
              <p>Name: { selectedPokemon.name }</p>
              <p>
                Type
                {
                  selectedPokemon.types.length > 1
                    ? "s: "
                    : ": "
                }
                { selectedPokemon.types.join("/") }
              </p>
              <p>Region: { selectedPokemon.region }</p>
              <p>
                {
                  selectedPokemon.evolvesFrom?.length
                    ? "Evolves from "
                    : ""
                }
                { selectedPokemon.evolvesFrom }
              </p>
              <p>
                {
                  selectedPokemon.evolvesInto?.length
                    ? "Evolves into "
                    : ""
                }
                { selectedPokemon.evolvesInto }
              </p>
            </div>
          </div>
        ) }
      </Card.Body>
    </Card >
  );
};