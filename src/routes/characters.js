import { Router } from "express";
import {
  fetchCharacters,
  fetchFavoriteCharacters,
  stateFavorite,
} from "../controllers/charactersController.js";

const router = Router();

/* 
Consultar todos los personajes
*/
router.get("/:page", async (req, res) => {
  try {
    const page = req.params.page;
    const characters = await fetchCharacters(parseInt(page));
    if (!characters) {
      return res.status(404).json({
        message: "Error al consultar API de personajes",
        characters: {},
      });
    }
    return res.status(200).json({
      message: "Personajes obtenidos.",
      characters,
    });
  } catch (error) {
    console.log("Error al consultar los personajes: ", error);
    return res.status(500).json({
      message: "Error al consultar personajes.",
    });
  }
});

/*Consultar favs */
router.get("/fetch/favorites", async (req, res) => {
  try {
    const characters = await fetchFavoriteCharacters();
    if (!characters) {
      return res.status(404).json({
        message: "Error al consultar API de personajes",
        characters: {},
      });
    }
    return res.status(200).json({
      message: "Personajes favs obtenidos.",
      characters,
    });
  } catch (error) {
    console.log("Error al consultar los personajes favs: ", error);
    return res.status(500).json({
      message: "Error al consultar personajes favs.",
    });
  }
});

/**
 * Añadir o Quitar Favoritos
 */
router.put("/", async (req, res) => {
  try {
    const idCharacter = req.body.id;

    const character = await stateFavorite(parseInt(idCharacter));
    if (!character) {
      return res.status(404).json({
        message: "Error al consultar API de personajes.",
        characters: {},
      });
    }
    return res.status(character.status).json({
      message: character.message,
    });
  } catch (error) {
    console.log("Error en registro de favoritos.", error);
    return res.status(500).json({
      message: "Error al registrar personaje favorito.",
    });
  }
});

export default router;
