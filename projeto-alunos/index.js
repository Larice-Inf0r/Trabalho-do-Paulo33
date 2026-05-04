require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { PrismaClient } = require("@prisma/client");

const app = express();
const prisma = new PrismaClient();

// 🔥 TESTE PRA SABER SE É ESSE ARQUIVO
console.log("ESTOU NO INDEX CERTO");

app.use(cors());
app.use(express.json());

// TESTE BASE
app.get("/", (req, res) => {
  res.send("API funcionando");
});

// 🔥 TESTE DE ROTA SIMPLES
app.get("/teste", (req, res) => {
  res.send("rota teste ok");
});

// =======================
// ANIMAIS
// =======================

// LISTAR
app.get("/animais", async (req, res) => {
  try {
    const animais = await prisma.animal.findMany();
    res.json(animais);
  } catch (erro) {
    console.error(erro);
    res.status(500).send("Erro no servidor");
  }
});

// BUSCAR
app.get("/animais/:id", async (req, res) => {
  const animal = await prisma.animal.findUnique({
    where: { id: Number(req.params.id) }
  });

  if (!animal) return res.status(404).send("Não encontrado");

  res.json(animal);
});

// CRIAR
app.post("/animais", async (req, res) => {
  const animal = await prisma.animal.create({
    data: req.body
  });

  res.json(animal);
});

// ATUALIZAR
app.put("/animais/:id", async (req, res) => {
  const animal = await prisma.animal.update({
    where: { id: Number(req.params.id) },
    data: req.body
  });

  res.json(animal);
});

// EXCLUIR
app.delete("/animais/:id", async (req, res) => {
  await prisma.animal.delete({
    where: { id: Number(req.params.id) }
  });

  res.send("Deletado");
});

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});