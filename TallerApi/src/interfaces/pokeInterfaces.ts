export interface PokemonInterface{
    id: number,
    name: string,
    types: {
        type: {
            name: string //Campo del tipo
        }
    }[] //types es un arreglo
    sprites: {
        front_default: string //Aqui llama la url de la imagen asociada al pokemon
  }
}