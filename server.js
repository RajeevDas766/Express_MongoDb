import express from "express";

import mongoose from "mongoose";

import {
  addMovie,
  deleteMovie,
  getMovies,
  moviesById,
  updateMovie,
} from "./controllers/movie.js";

const app = express();

app.use(express.json());

mongoose
  .connect(
    "mongodb+srv://rajeevdas766_db_user:WKxOF4gwSjMox4gk@cluster0.qg972xj.mongodb.net/",
    {
      dbName: "Movie_API",
    },
  )
  .then((msg) => console.log("MongoDb Connected Successfully...!"))
  .catch((err) => console.log(err.message));


// movie get
app.get("/movies", getMovies);

// get movie by id
app.get("/movies/:id", moviesById);

// movie add
app.post("/movies/add", addMovie);

// update movie by id
app.put("/movies/:id", updateMovie);

// delete movie by id
app.delete("/movies/:id", deleteMovie);

const port = 3000;

app.listen(port, () => 
    console.log(`Server is running on port ${port}`));