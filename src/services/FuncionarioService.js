import { Funcionario } from "../models/Funcionario.js";
import { buscarPorEmail, buscarPorId, deletar, listar, salvar } from "../repositories/FuncionarioRepository.js";

let proximoId = 1;

export function criarFuncionario(inputFuncionario) {

    if (!inputFuncionario.nome?.trim()) {
        const erro = new Error("Nome inválido");
        erro.status = 400;
        throw erro;
    }

    if (!inputFuncionario.email?.trim()) {
        const erro = new Error("Nome inválido");
        erro.status = 400;
        throw erro;
    }

    if(!inputFuncionario.departamento?.trim()){
        const erro = new Error("Departamento inválido");
        erro.status = 400;
        throw erro;
    }

    
    if (buscarPorEmail(inputFuncionario.email)) {
        const erro = new Error("E-mail já cadastrado");
        erro.status = 409;
        throw erro;
    }
    if(!Number.isFinite(inputFuncionario.salario) || inputFuncionario.salario <= 0) {
        const erro = new Error("salario não pode ser negativo ou zero");
        erro.status = 400;
        throw erro;
    }
    
    const funcionario = new Funcionario(proximoId++, inputFuncionario.nome, inputFuncionario.email, inputFuncionario.departamento, inputFuncionario.salario, true);

    return salvar(funcionario);
}

export function editarFuncionario(id, inputFuncionario) {

    if (!inputFuncionario.nome?.trim()) {
        const erro = new Error("Nome inválido");
        erro.status = 400;
        throw erro;
    }

    if(buscarPorEmail(inputFuncionario.email)) {
        const erro = new Error("E-mail já cadastrado");
        erro.status = 409;
        throw erro;
    }

    const duplicidade = buscarPorEmail(inputFuncionario.email);

    if(duplicidade && duplicidade.id !== id) {
        const erro = new Error("E-mail já cadastrado");
        erro.status = 409;
        throw erro;
    }

    if(!Number.isFinite(inputFuncionario.salario) || inputFuncionario.salario <= 0) {
        const erro = new Error("salario não pode ser negativo ou zero");
        erro.status = 400;
        throw erro;
    }

    const funcionario = buscarPorId(id);
    
    if(!funcionario) {
        return undefined;
    }

    if (!inputFuncionario.email?.trim()) {
        const erro = new Error("E-mail inválido");
        erro.status = 400;
        throw erro;
    }

    if (!inputFuncionario.departamento?.trim()) {
        const erro = new Error("Departamento inválido");
        erro.status = 400;
        throw erro;
    }

    funcionario.nome = inputFuncionario.nome;
    funcionario.email = inputFuncionario.email;
    funcionario.departamento = inputFuncionario.departamento;
    funcionario.salario = inputFuncionario.salario;

    return funcionario;
};

export function buscarFuncionario(id) {
    
    return buscarPorId(id);
}

export function listarFuncionarios(){
    return listar();
}

export const desativarFuncionario = (id) => {
    const funcionario = buscarPorId(id);

    if (!funcionario) {
        const erro = new Error("Funcionário não encontrado");
        erro.status = 404;
        throw erro;
    }

    if(!funcionario.ativo){
        const erro = new Error("Funcionário inativo");
        erro.status = 409;
        throw erro;
    }

    funcionario.desativar();
    return funcionario;
}

export const ativarFuncionario = (id) => {
    const funcionario = buscarPorId(id);

    if (!funcionario) {
        const erro = new Error("Funcionário não encontrado");
        erro.status = 404;
        throw erro;
    }

    if(funcionario.ativo){
        const erro = new Error("Funcionário ja ativo");
        erro.status = 409;
        throw erro;
    }

    funcionario.ativar();
    return funcionario;
}

export  function deleteFuncionario(id) {
    return deletar(id);
}