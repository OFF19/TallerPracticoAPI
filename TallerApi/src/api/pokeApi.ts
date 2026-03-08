import type { PokemonInterface } from "../interfaces/pokeInterfaces.ts"; //Se debe agregar el type

const url = "https://pokeapi.co/api/v2/pokemon";


/*export async function PokemonName(nombre_o_id: string) {
    const RespuestaPokemon = await fetch(`${url}/${nombre_o_id}`);
    const datos: PokemonInterface = await RespuestaPokemon.json(); //LE da el tipo interface a los datos
    const tipos = datos.types.map((t) => t.type.name); //map mapea el arreglo para traer varios tipos de pokemon
    return { //Retorna todos los datos 
        id: datos.id,
        name: datos.name,
        types: tipos,
        sprites: datos.sprites.front_default //acceder con "." para seleccionar elementos
    };
}*/

// ayuda a separar responsabilidades
export async function LlamarAPI(nombre_o_id:string): Promise<PokemonInterface> { //Tipo de retorno

        const RespuestaPokemon = await fetch(`${url}/${nombre_o_id}`);

        if (!RespuestaPokemon.ok) { //Validacion de solicitud no exitosa
            throw new Error("Pokemon no encontrado");
        }

        return RespuestaPokemon.json(); 
}