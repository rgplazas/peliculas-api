const express = require("express");
const cors = require("cors");
const path = require("path");

const peliculasRouter = require("./routes/peliculas");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.get("/", (req, res) => {
  res.json({
    mensaje: "API Catalogo de Peliculas - Programacion III UTN",
    version: "1.0.0",
    endpoints: {
      "GET /api/peliculas": "Listar todas las peliculas (query: ?genero=Accion&titulo=Matrix)",
      "GET /api/peliculas/:id": "Obtener una pelicula por ID",
      "POST /api/peliculas": "Crear nueva pelicula (form-data: titulo, director, anio, genero, puntuacion, poster)",
      "PUT /api/peliculas/:id": "Modificar pelicula (form-data: titulo, director, anio, genero, puntuacion, poster)",
      "DELETE /api/peliculas/:id": "Eliminar pelicula"
    }
  });
});

app.use("/api/peliculas", peliculasRouter);

app.use((req, res) => {
  res.status(404).json({ error: "Ruta no encontrada" });
});

app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ error: err.message || "Error interno del servidor" });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
  console.log(`http://localhost:${PORT}`);
});
