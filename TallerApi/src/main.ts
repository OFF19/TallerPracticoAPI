//import { LlamarAPI } from './api/pokeApi.ts'
import { ObtenerPokemon } from './service/pokeService.ts';
import './style.css'


const pokeIngresado = document.getElementById('IngresaPoke') as HTMLInputElement; //Obtiene y confirma que se le esta dando un elemento de entrada
const boton = document.getElementById('botonConsultar') as HTMLButtonElement;



function mostrarPokemon(pokemon: {
  id: number
  name: string
  types: string[]
  sprites: string
}) {

  const contenedor = document.getElementById("divResultado")! // "!"" para indicar que el elemento si existe
  //innerHTML para usar HTML en el main y le pasa los resultados al div
  contenedor.innerHTML = `
    <h2>${pokemon.name}</h2>
    <img src="${pokemon.sprites}">
    <p>ID: ${pokemon.id}</p>
    <p>Tipo: ${pokemon.types.join(", ")}</p>
  `
}


boton.addEventListener('click', async () => {

  try {
    const pokemon: string = pokeIngresado.value
    if(!pokemon){ //Si es diferente al tipo (string) de pokemon - que seria vacio
      throw new Error("Debe ingresar un pokemon")
    }
    const datos = await ObtenerPokemon(pokemon);
    console.log(datos);
    mostrarPokemon(datos);
  } catch (error) {
     const contenedor = document.getElementById("divResultado")!
    //Muestra el error tanto de si ingresa vacio o de si el pokemon no se encuentra en la api
    contenedor.innerHTML = `
      <p style="color:red;">${(error as Error).message}</p> 
    `
  }

})