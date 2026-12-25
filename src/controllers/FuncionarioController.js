import * as funcionarioService from "../services/FuncionarioService.js"
import { InputFuncionario } from "../models/InputFuncionario.js";

export function criarFuncionario(req, res) {
    const inputFuncionario = new InputFuncionario(req.body.nome,
    req.body.email,
    req.body.departamento,
    req.body.salario);

    const funcionario = funcionarioService.criarFuncionario(inputFuncionario);

    return res.status(201).json(funcionario);
}

export function buscarFuncionarioPorId(req, res) {
    const id = Number(req.params.id)
    const funcionario = funcionarioService.buscarFuncionario(id);

    if (!funcionario) {
        return res.status(404).json({
            mensagem: "Funcionário não encontrado"
        });
    }

    return res.status(200).json(funcionario);
}

export function listarFuncionarios(req, res) {
    const funcionarios = funcionarioService.listarFuncionarios();
    return res.status(200).json(funcionarios);
}

export function editarFuncionario(req, res) {
    const id = Number(req.params.id)
    const inputFuncionario = new InputFuncionario(req.body.nome,
    req.body.email,
    req.body.departamento,
    req.body.salario);

    const funcionario = funcionarioService.editarFuncionario(id, inputFuncionario);

    if (!funcionario) {
        return res.status(404).json({
            mensagem: "Funcionário não encontrado"
        });
    }

    return res.status(200).json(funcionario);
}

export function desativar(req, res) {
    const id = Number(req.params.id);
    const funcionario = funcionarioService.desativarFuncionario(id);

    return res.status(200).json(funcionario);
}

export function ativar(req, res) {
    const id = Number(req.params.id)
    const funcionario = funcionarioService.ativarFuncionario(id);

    return res.status(200).json(funcionario);
}

export function deletar(req, res) {
    const id = Number(req.params.id)
    const deletado = funcionarioService.deleteFuncionario(id);

    if (!deletado) {
        return res.status(404).json({
            mensagem: "Funcionário não encontrado"
        });
    }

    return res.status(204).send();
}