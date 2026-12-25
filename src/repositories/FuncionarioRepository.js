const funcionariosLista = [];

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