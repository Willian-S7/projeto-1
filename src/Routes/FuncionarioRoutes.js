import { Router } from "express";
import * as funcionarioController from "../controllers/FuncionarioController.js";
import { verificarId } from "../middlewares/VerificarId.js";

const router = Router();

router.post("/", funcionarioController.criarFuncionario);
router.get("/", funcionarioController.listarFuncionarios);
router.get("/:id", verificarId, funcionarioController.buscarFuncionarioPorId);
router.put("/:id", verificarId, funcionarioController.editarFuncionario);
router.patch("/:id/ativar", verificarId, funcionarioController.ativar);
router.patch("/:id/desativar", verificarId, funcionarioController.desativar);
router.delete("/:id", verificarId, funcionarioController.deletar);

export default router;