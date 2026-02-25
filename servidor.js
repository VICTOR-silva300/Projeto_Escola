const express = require("express");
const mysql = require("mysql2");
const port = 3000;

const app = express();
app.use(express.json());


const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "root", 
    database: "dbescola"
});

db.connect((error) => {
    if (error) {
        console.error("Erro ao conectar:", error);
    } else {
        console.log("Conectado ao MySQL!");
    }
});

app.get("/", (req, res) => {
    res.send("Servidor funcionando 🚀");
});




app.get("/alunos", (req, res) => {
    db.query("SELECT * FROM Tb_Aluno", (error, results) => {
        if (error) return res.status(500).json(error);
        res.json(results);
    });
});



app.post("/alunos", (req, res) => {
    const { aluno_nome } = req.body; 

    db.query(
        "INSERT INTO Tb_Aluno (aluno_nome) VALUES (?)", 
        [aluno_nome],
        (error, results) => {
            if (error) return res.status(500).json(error);
            res.json({ message: "Aluno criado!", aluno_id: results.insertId });
        }
    );
});


app.put("/alunos/:id", (req, res) => {
    const { id } = req.params;
    const { aluno_nome, turma_id } = req.body;
    db.query(
        "UPDATE Tb_Aluno SET aluno_nome = ?, turma_id = ? WHERE aluno_id = ?",
        [aluno_nome, turma_id || null, id],
        (err, results) => {
            if (error) return res.status(500).json(error);
            res.json({ message: "Aluno atualizado!" });
        }
    );
});


app.delete("/alunos/:id", (req, res) => {
    const { id } = req.params;
    db.query(
        "DELETE FROM Tb_Aluno WHERE aluno_id = ?",
        [id],
        (error, results) => {
            if (error) return res.status(500).json(error);
            res.json({ message: "Aluno deletado!" });
        }
    );
});








app.get("/turmas", (req, res) => {
    const sql = `
        SELECT Tb_Turma.turma_id, Tb_Turma.turma_nome, Tb_Turma.aluno_id, Tb_Aluno.aluno_nome
        FROM Tb_Turma
        LEFT JOIN Tb_Aluno ON Tb_Turma.aluno_id = Tb_Aluno.aluno_id
    `;
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});


app.post("/turmas", (req, res) => {
    const { turma_nome, aluno_id } = req.body;

    db.query(
        "INSERT INTO Tb_Turma (turma_nome, aluno_id) VALUES (?, ?)",
        [turma_nome, aluno_id || null], 
        (err, results) => {
            if (err) return res.status(500).json(err);
            res.json({ message: "Turma criada!", turma_id: results.insertId });
        }
    );
});


app.put("/turmas/:id", (req, res) => {
    const { id } = req.params;
    const { turma_nome } = req.body; 

    const sql = "UPDATE Tb_Turma SET turma_nome = ? WHERE turma_id = ?";
    db.query(sql, [turma_nome, id], (err, results) => {
        if (err) return res.status(500).json(err);
        res.json({ message: "Turma atualizada!" });
    });
});

app.delete("/turmas/:id", (req, res) => {
    const { id } = req.params;
    db.query(
        "DELETE FROM Tb_Turma WHERE turma_id = ?",
        [id],
        (error, results) => {
            if (error) return res.status(500).json(error);
            res.json({ message: "Turma deletada!" });
        }
    );
});



app.listen(port, () => {
    console.log(`Servidor rodando na porta http://localhost:${port}`);
});