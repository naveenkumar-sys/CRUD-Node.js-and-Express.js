import express from "express";
import { deleteRecipe, getAllRecipe } from "../controllers/recipeDetails.js";
import { getRecipeById } from "../controllers/recipeDetails.js";
import { createRecipe } from "../controllers/recipeDetails.js";
import { updateRecipe } from "../controllers/recipeDetails.js";


const router= express.Router();

//getting all data from controller
router.get("/allRecipes",getAllRecipe)

//getting specific id
router.get("/:id",getRecipeById)

//create new recipe
router.post("/createRecipe",createRecipe)

//update the recipe
router.put("/update/:id",updateRecipe)

//deleting recipe
router.delete("/delete/:id",deleteRecipe)

export default router;