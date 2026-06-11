const express = require("express");
const multer = require("multer");
const path = require("path");
const { v4: uuidv4 } = require("uuid");

const router = express.Router();

let peliculas = require("../data/peliculas");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../uploads"));
  },
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|gif|jfif|webp/;
    const ext = allowed.test(path.extname(file.originalname).toLowerCase());
    const mime = allowed.test(file.mimetype);
    if (ext && mime) return cb(null, true);
    cb(new Error("Solo se permiten imagenes"));
  }
});

// GET /api/peliculas  - listar todas (con filtro opcional por genero y titulo)
router.get("/", (req, res) => {
  const { genero, titulo } = req.query;
  let resultado = [...peliculas];

  if (genero && genero !== "todos") {
    resultado = resultado.filter(
      (p) => p.genero.toLowerCase() === genero.toLowerCase()
    );
  }

  if (titulo) {
    resultado = resultado.filter((p) =>
      p.titulo.toLowerCase().includes(titulo.toLowerCase())
    );
  }

  res.json({
    total: resultado.length,
    paginado: false,
    data: resultado
  });
});

// GET /api/peliculas/:id  - obtener una pelicula
router.get("/:id", (req, res) => {
  const pelicula = peliculas.find((p) => p._id === req.params.id);
  if (!pelicula) return res.status(404).json({ error: "Pelicula no encontrada" });
  res.json(pelicula);
});

// POST /api/peliculas  - crear nueva pelicula
router.post("/", upload.single("poster"), (req, res) => {
  const { titulo, director, anio, genero, puntuacion } = req.body;

  if (!titulo || !director || !anio || !genero) {
    return res.status(400).json({ error: "titulo, director, anio y genero son requeridos" });
  }

  const nuevaPelicula = {
    _id: uuidv4().replace(/-/g, "").substring(0, 24),
    titulo,
    director,
    anio: Number(anio),
    genero,
    puntuacion: puntuacion ? Number(puntuacion) : 0,
    poster: req.file ? `uploads/${req.file.filename}` : "uploads/default.jpg",
    __v: 0
  };

  peliculas.push(nuevaPelicula);

  res.status(201).json(nuevaPelicula);
});

// PUT /api/peliculas/:id  - modificar pelicula
router.put("/:id", upload.single("poster"), (req, res) => {
  const index = peliculas.findIndex((p) => p._id === req.params.id);
  if (index === -1) return res.status(404).json({ error: "Pelicula no encontrada" });

  const { titulo, director, anio, genero, puntuacion } = req.body;

  if (titulo) peliculas[index].titulo = titulo;
  if (director) peliculas[index].director = director;
  if (anio) peliculas[index].anio = Number(anio);
  if (genero) peliculas[index].genero = genero;
  if (puntuacion) peliculas[index].puntuacion = Number(puntuacion);
  if (req.file) peliculas[index].poster = `uploads/${req.file.filename}`;

  res.json(peliculas[index]);
});

// DELETE /api/peliculas/:id  - eliminar pelicula
router.delete("/:id", (req, res) => {
  const index = peliculas.findIndex((p) => p._id === req.params.id);
  if (index === -1) return res.status(404).json({ error: "Pelicula no encontrada" });

  const eliminada = peliculas.splice(index, 1)[0];
  res.json({ mensaje: "Pelicula eliminada", data: eliminada });
});

module.exports = router;
