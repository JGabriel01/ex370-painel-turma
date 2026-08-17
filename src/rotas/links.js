const express = require("express");

const router = express.Router();

// ─── Tarefa B — Links úteis ───
// Armazenamento EM MEMÓRIA (não use banco de dados neste trabalho).
const links = [];
let proximoId = 1;

// GET /links — lista todos os links.
router.get("/", (req, res) => {
  return res.status(200).json(links);
});

// POST /links — cria um link { titulo, url }.
router.post("/", (req, res) => {
  const { titulo, url } = req.body;

  // 1. Validação: se faltar título ou URL, retorna status 400
  if (!titulo || !url) {
    return res.status(400).json({ erro: "Título e URL são obrigatórios." });
  }

  // 2. Criação do novo registro com id autoincrementado
  const novoLink = {
    id: proximoId++,
    titulo,
    url,
  };

  links.push(novoLink);

  // 3. Retorno com status 201 e o objeto criado
  return res.status(201).json(novoLink);
});

module.exports = router;