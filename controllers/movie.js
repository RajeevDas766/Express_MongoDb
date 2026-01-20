import { Movies } from "../Models/Movie.js";

// get movies
export const addMovie = async (req, res) => {
  let newMovie = await Movies.create(req.body);

  res.json({ message: "Movie added Successfully", newMovie });
};

// get movies
export const getMovies = async (req, res) => {
  let movies = await Movies.find();

  res.json({ message: "Fetching all movies", movies });
};

// get movies by id
export const moviesById = async (req, res) => {
  const id = req.params.id;

  const movie = await Movies.findById(id);

  if (!movie) {
    return res.status(404).json({ message: "Invalid Id" });
  }

  res.json({ message: "Movie fetched successfully", movie });
};

// update movies by id
export const updateMovie = async (req, res) => {
  const id = req.params.id;
  const updatedMovie = req.body;

  const movie = await Movies.findByIdAndUpdate(id, updatedMovie, { new: true });

  if (!movie) {
    return res.status(404).json({ message: "Invalid Id" });
  }

  res.json({ message: "Movie Updated Successfully", movie });
};

// delete movie by id
export const deleteMovie = async(req,res)=>{
    let id = req.params.id;

    let movie = await Movies.findByIdAndDelete(id);
    if(!movie) return res.json({ message: "Invalid Id"});

    res.json({ message: "Movie deleted successfully", movie});
}