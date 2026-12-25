import { Funcionario } from "../models/Funcionario.js";
import { buscarPorEmail, buscarPorId, deletar, listar, salvar } from "../repositories/funcionarioRepository.js";

let proximoId = 1;

export function criarFuncionario(inputFuncionario) {

    if (!inputFuncionario.nome?.trim()) {
        throw new Error("Nome inválido");
    }

    if (!inputFuncionario.email?.trim()) {
        throw new Error("E-mail inválido");
    }

    if(!inputFuncionario.departamento?.trim()){
            throw new Error("Departamento inválido");
    }

    const duplicidade = buscarPorEmail(inputFuncionario.email);

    if (buscarPorEmail(inputFuncionario.email)) {
        throw new Error("E-mail já cadastrado");
    }

    if(duplicidade && duplicidade.id !== id) {
        throw new Error("email já cadastrado");
    }

    if(!Number.isFinite(inputFuncionario.salario) || inputFuncionario.salario <= 0) {
        throw new Error("salario não pode ser negativo ou zero");
    }
    
    const funcionario = new Funcionario(proximoId++, inputFuncionario.nome, inputFuncionario.email, inputFuncionario.departamento, inputFuncionario.salario, true);

    return salvar(funcionario);
}

export function editarFuncionario(id, inputFuncionario) {

    if (!inputFuncionario.nome?.trim()) {
        throw new Error("Nome inválido");
    }

    if(buscarPorEmail(inputFuncionario.email)) {
        throw new Error("email já cadastrado");
    }

    if(inputFuncionario.departamento?.trim()){
        throw new Error("Departamento inválido");
    }

    if(!Number.isFinite(inputFuncionario.salario) || inputFuncionario.salario <= 0) {
        throw new Error("salario não pode ser negativo ou zero");
    }

    const funcionario = buscarPorId(id);
    
    if(!funcionario) {
        return undefined;
    }

    if (!inputFuncionario.email?.trim()) {
        throw new Error("E-mail inválido");
    }

    if (!inputFuncionario.departamento?.trim()) {
        throw new Error("Departamento inválido");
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
        throw new Error("Funcionário não encontrado");
    }

    if(!funcionario.ativo){
        throw new Error("funcionario já inativo");
    }

    funcionario.desativarFuncionario();
    return funcionario;
}

export const ativarFuncionario = (id) => {
    const funcionario = buscarPorId(id);

    if (!funcionario) {
        throw new Error("Funcionário não encontrado");
    }

    if(funcionario.ativo){
        throw new Error("funcionario já ativo");
    }

    funcionario.ativarFuncionario();
    return funcionario;
}

export  function deleteFuncionario(id) {
    return deletar(id);
}