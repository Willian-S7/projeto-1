import { Router } from "express";
import * as funcionarioController from "../controllers/FuncionarioController.js";

const router = Router();

router.post("/", funcionarioController.criarFuncionario);
router.get("/", funcionarioController.listarFuncionarios);
router.get("/:id", funcionarioController.buscarFuncionarioPorId);
router.put("/:id", funcionarioController.editarFuncionario);
router.patch("/:id/ativar", funcionarioController.ativar);
router.patch("/:id/desativar", funcionarioController.desativar);
router.delete("/:id", funcionarioController.deletar);

export default router;