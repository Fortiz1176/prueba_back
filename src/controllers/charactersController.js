import axios from "axios";
import { Favorites } from "../database/modules/favorites.js";

const apiURL = "https://rickandmortyapi.com/api/character";
/*Consumir API consulta de personajes */

export const fetchCharacters = async (Npage) => {
  try {
    let characters = await axios.get(`${apiURL}?page=${Npage})`);
    characters = characters.data?.results;
    return characters;
  } catch (error) {
    console.log("Error en petición a API");
    return false;
  }
};

export const fetchFavoriteCharacters = async () => {
  try {
    const response = {
      message: "Personajes Favoritos Obtenidos",
      status: 200,
      characters: {},
    };
    //Consulta a la tabla favoritos donde todos son favs
    let favorites = await Favorites.findAll({
      where: { State: 1 },
      attributes: ["idApi"],
    });
    const idFavorites = favorites.map(fav => fav.idApi); //arreglo de ids [1, 2, 3]
    console.log("ids: ", idFavorites);
    if (idFavorites.length === 0) {
      response.message = "No cuentas con personajes favoritos";
      return response;
    }

    let Characters = await axios.get(`${apiURL}/${idFavorites}`);
    response.characters = Characters.data?.results;
    return response;
  } catch (error) {
    console.log("Error en peticion API favs", error);
    return false;
  }
};

/**
 * Actualizar estado de favorito
 */
export const stateFavorite = async(idApi) =>{
    try{
        const response = {message: "Personaje Favorito Registrado", status: 200};
        //para buscar por id de su api
        const registerFavorite = await Favorites.findOne({
            where: {idApi}
        });
        if(!registerFavorite){ // Registro de favorito
            const newCharacter = await Favorites.create({
                idApi
            });
            return response;
        }

        const flag = registerFavorite.State == 1 ? 0 : 1;
        response.message = flag == 1 ? "Personaje Favorito Registrado" : "Personaje Favorito Eliminado";

        const registerUpdate = await Favorites.update({
            State: flag,
        }, {where: {idApi}});

    return response;
    }catch(error){
        console.log("Error al registrar personaje favorito", error);
        return false;
    }}

