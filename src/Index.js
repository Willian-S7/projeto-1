import express from "express";
import funcionarioRoutes from "./Routes/FuncionarioRoutes.js";

const app = express();

app.use(express.json());

app.use("/funcionarios", funcionarioRoutes)

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000")
});