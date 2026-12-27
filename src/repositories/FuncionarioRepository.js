import { Funcionario } from "../models/Funcionario.js";

const funcionariosLista = [
    new Funcionario(1, "Willian", "willian@email.com", "TI", 4500, true),
    new Funcionario(2, "Carlos", "carlos@email.com", "Financeiro", 3200, true),
    new Funcionario(3, "Ana", "ana@email.com", "RH", 5100, false),
    new Funcionario(4, "Pedro", "pedro@email.com", "TI", 2800, true),
    new Funcionario(5, "Mariana", "mariana@email.com", "Marketing", 3900, true),
    new Funcionario(6, "Lucas", "lucas@email.com", "Financeiro", 6000, false),
    new Funcionario(7, "Juliana", "juliana@email.com", "RH", 4800, true),
    new Funcionario(8, "Rafael", "rafael@email.com", "TI", 7200, true),
    new Funcionario(9, "Fernanda", "fernanda@email.com", "Marketing", 3500, false),
    new Funcionario(10, "Bruno", "bruno@email.com", "Comercial", 4100, true)
];

export const salvar = (funcionario) => {
    funcionariosLista.push(funcionario);
    return funcionario;
};

export const buscarPorId = (id) => {
    const funcionario = funcionariosLista.find(funcionario => funcionario.id === id);
    return funcionario;
};

export const buscarPorEmail = (email) => {
    const funcionario = funcionariosLista.find(f => f.email === email);
    return funcionario;
}

export const buscarPorDepartamento = (departamento) => {
    const funcionarios = funcionariosLista.filter(f => f.departamento === departamento);
    return funcionarios;
} 

export const listar = () => {
    return funcionariosLista;
};

export const deletar = (id) => {
    const index = funcionariosLista.findIndex(f => f.id === id);

    if(index === -1) {
        return false;
    }

    funcionariosLista.splice(index, 1);
    return true;
};