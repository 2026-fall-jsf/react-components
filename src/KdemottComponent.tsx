// import { useState } from "react";
// // import pokemonData from "./pokemonData";

// type Pokemon = {
//   id: number;
//   name: string;
//   types: string[];
//   region: string;
// };

// const formatName = (name: string) =>
//   name.replace(/-/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());

// export default function KdemottComponent() {
//   const [selectedId, setSelectedId] = useState("");
//   const pokemon = pokemonData as Pokemon[];
//   const selectedPokemon = pokemon.find((item) => String(item.id) === selectedId);

//   return (
//     <section>
//       <h2 id="pokemon-heading">
//         Choose Your Favorite Pokémon
//       </h2>
//       <label htmlFor="pokemon-select">
//         Pokémon
//       </label>
//       <select
//         id="pokemon-select"
//         value={selectedId}
//         onChange={(event) => setSelectedId(event.target.value)}
//       >
//         <option value="">Select a Pokémon</option>
//         {pokemon.map((item) => (
//           <option key={item.id} value={item.id}>
//             #{String(item.id).padStart(3, "0")} {formatName(item.name)}
//           </option>
//         ))}
//       </select>

//       {selectedPokemon && (
//         <article>
//           <h3>
//             #{String(selectedPokemon.id).padStart(3, "0")} {formatName(selectedPokemon.name)}
//           </h3>
//           <p>
//             <strong>Type:</strong> {selectedPokemon.types.map(formatName).join(", ")}
//           </p>
//           <p>
//             <strong>Region:</strong> {selectedPokemon.region}
//           </p>
//         </article>
//       )}
//     </section>
//   );
// }