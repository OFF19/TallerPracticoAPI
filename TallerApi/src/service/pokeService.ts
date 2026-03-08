
/* Servicios para conectar API con Main */

import { LlamarAPI } from "../api/pokeApi";
import type { PokemonInterface } from "../interfaces/pokeInterfaces.ts"; 


export async function ObtenerPokemon(nombre_o_id: string) {
    
    const datos: PokemonInterface = await LlamarAPI(nombre_o_id); //LLamar a la API
    const tipos = datos.types.map((t) => t.type.name); //map mapea el arreglo para traer varios tipos de pokemon
    return { //Retorna todos los datos 
        id: datos.id,
        name: datos.name,
        types: tipos,
        sprites: datos.sprites.front_default //acceder con "." para seleccionar elementos
    };
}