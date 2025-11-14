
import express from "express";
import cors from "cors";
import connection from "./db.js";

const app = express();
app.use(cors());
app.use(express.json());


// Crear alumno (POST)
app.post("/api/alumnos", (req, res) => {
    const { nombre, edad, curso } = req.body;
    const sql = "INSERT INTO alumnos (nombre, edad, curso) VALUES (?, ?, ?)";

    connection.query(sql, [nombre, edad, curso], (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.json({
            mensaje: "Alumno agregado correctamente",
            id: result.insertId
        });
    });
});

// Listar alumnos (GET)
app.get("/api/alumnos", (req, res) => {
    connection.query("SELECT * FROM alumnos", (err, results) => {
        if (err) return res.status(500).json({ error: err });
        res.json(results);
    });
});

// Agregar /public
app.use(express.static("public"));
// Agregar /public
app.use(express.static("public"));
// Puerto del servidor
const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));

// Actualizar alumno (PUT)
app.put("/api/alumnos/:id", (req, res) => {
    const id = req.params.id;
    const { nombre, edad, curso } = req.body;

    const sql = `
        UPDATE alumnos 
        SET nombre = COALESCE(?, nombre),
            edad   = COALESCE(?, edad),
            curso  = COALESCE(?, curso)
        WHERE id = ?
    `;

    connection.query(sql, [nombre, edad, curso, id], (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ mensaje: "Alumno actualizado correctamente" });
    });
});

// Eliminar alumno (DELETE)
app.delete("/api/alumnos/:id", (req, res) => {
    const id = req.params.id;

    connection.query("DELETE FROM alumnos WHERE id = ?", [id], (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ mensaje: "Alumno eliminado correctamente" });
    });
});
