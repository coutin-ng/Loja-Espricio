const express = require("express");
const router = express.Router();
const {clienteController} = require("../controllers/clienteController");

// GET /produtos -> Lista todos os clientes
router.get("/clientes", clienteController.listarClientes);

// POST /produtos -> Cria um novo registro de cliente
router.post("/clientes", clienteController.criarCliente);

module.exports = {clienteRoutes: router}