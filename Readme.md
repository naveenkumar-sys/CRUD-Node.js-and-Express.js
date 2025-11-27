# Recipe API

A simple Express.js REST API for managing recipes with full CRUD (Create, Read, Update, Delete) operations.

## Features

- ✅ Get all recipes
- ✅ Get recipe by ID
- ✅ Create new recipe
- ✅ Update recipe
- ✅ Delete recipe

## Tech Stack

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **CORS** - Cross-Origin Resource Sharing
- **dotenv** - Environment variables
- **Nodemon** - Development server

## Installation

```bash
npm install
```

## Running the Project

**Development (with auto-reload):**
```bash
npm run dev
```

**Production:**
```bash
npm start
```

Server runs on `http://localhost:5000` (or custom PORT via .env)

## API Endpoints

**Base URL:** `http://localhost:5000/api/recipes`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/allRecipes` | Get all recipes |
| GET | `/:id` | Get recipe by ID |
| POST | `/createRecipe` | Create new recipe |
| PUT | `/update/:id` | Update recipe |
| DELETE | `/delete/:id` | Delete recipe |

### Get All Recipes
```
GET /api/recipes/allRecipes
```

### Get Recipe by ID
```
GET /api/recipes/:id
```

### Create Recipe
```
POST /api/recipes/createRecipe

Body:
{
  "recipeName": "Pizza",
  "duration": "30 minutes"
}
```

### Update Recipe
```
PUT /api/recipes/update/:id

Body:
{
  "recipeName": "Updated Name",
  "duration": "45 minutes"
}
```

### Delete Recipe
```
DELETE /api/recipes/delete/:id
```

## Sample Recipes

| ID | Name | Duration |
|----|------|----------|
| 1 | Noodles | 2 minutes |
| 2 | Pasta | 10 minutes |
| 3 | Briyani | 2 hours |
| 4 | Parota | 1 hour |
| 5 | Chicken | 30 minutes |

## Project Structure

```
.
├── server.js              # Main server
├── package.json           # Dependencies
├── Readme.md              # Documentation
├── Routers/
│   └── routers.js         # Routes
└── controllers/
    └── recipeDetails.js   # Business logic
```

## Notes

- Data is stored in memory (resets on server restart)
- All responses include message and data fields
- Error handling included for all endpoints

## License

ISC

## API Documentation Link
https://documenter.getpostman.com/view/50350220/2sB3dK1Ced.
