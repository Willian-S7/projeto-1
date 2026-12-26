import express from "express";
import funcionarioRoutes from "./Routes/FuncionarioRoutes.js";
import { errorHandler } from "./middlewares/ErrorHandler.js";

const app = express();

app.use(express.json());

app.use("/funcionarios", funcionarioRoutes);

app.use(errorHandler);

const porta = Number(process.env.PORT ?? 3000);

app.listen(porta, () => {
    console.log(`Servidor rodando na porta ${porta}`)
});