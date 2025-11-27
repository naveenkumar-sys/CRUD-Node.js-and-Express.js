const recipe = [
  { id: 1, recipeName: "Noodles", duration: "2 minutes" },
  { id: 2, recipeName: "Pasta", duration: "10 minutes" },
  { id: 3, recipeName: "Briyani", duration: "2 hours" },
  { id: 4, recipeName: "Parota", duration: "1 hour" },
  { id: 5, recipeName: "Chicken", duration: "30 minutes" },
];

//get all products

export const getAllRecipe = (req, res) => {
  try {
    res
      .status(200)
      .json({ message: "Get all data from the recipe", data: recipe });
  } catch (error) {
    res.status(200).json({
      message: "Failed to fetch data, error in the getting all the recipes",
    });
  }
};

//get Recipe by id

export const getRecipeById = (req, res) => {
  try {
    const id = req.params.id;
    const findId = recipe.find((ele) => ele.id == id);
    res
      .status(200)
      .json({ message: "Get specific recipe from recipes", data: findId });
  } catch (error) {
    res.status(200).json({
      message:
        "Failed to fetch  specific data, error in the getting specific  id in the recipes",
    });
  }
};

//Create a new Recipe

export const createRecipe = (req, res) => {
  try {
    const { recipeName, duration } = req.body;
    const newRecipe = {
      id: recipe.length + 1,
      recipeName: recipeName,
      duration: duration,
    };
    recipe.push(newRecipe);
    res
      .status(200)
      .json({ message: "New recipe was created", data: newRecipe });
  } catch (error) {
    res.status(200).json({
      message:
        "Failed to create new recipe, error in the creating new recipe in the recipes",
    });
  }
};

//update any recipe in recipes
export const updateRecipe = (req, res) => {
  try {
    const id = req.params.id;
    const { recipeName, duration } = req.body;
    const index = recipe.findIndex((ele) => ele.id == id);
    if (index === -1) {
      return res.status(404).json({ message: "recipe Not Found" });
    }
    recipe[index].recipeName = recipeName;
    recipe[index].duration = duration;
    res
      .status(200)
      .json({ message: "The new recipe is updated", data: recipe[index] });
  } catch (error) {
    res.status(200).json({
      message: "Failed to update recipe , error in the update the recipe",
    });
  }
};

//delete the recipe in the recipes

export const deleteRecipe = (req, res) => {
  try {
    const id = req.params.id;
    const index = recipe.findIndex((ele) => ele.id == id);
    recipe.splice(index, 1);
    res
      .status(200)
      .json({ message: "The given recipe deleted from the recipes" });
  } catch (error) {
    res.status(200).json({
      message: "Failed to delete recipe , error in the deleting the recipe",
    });
  }
};
