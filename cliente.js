const URL = "http://localhost:3000/funcionarios";

const id = 5;

async function listarFuncionarios() {
    const resposta = await fetch(URL);
    const funcionarios = await resposta.json();

    console.log(funcionarios)
}

// listarFuncionarios();

async function buscarPorId(id) {
    const resposta = await fetch(`${URL}/${id}`);
    const funcionario = await resposta.json();

    if(!resposta.ok) {
        throw new Error(funcionario.mensagem);
    }

    console.log(funcionario)
}

try {
    const funcionario = await buscarPorId(5);
    console.log(funcionario);
} catch (erro) {
    console.error(erro.message);
}


async function criarFuncionario(funcionario) {
    const resposta = await fetch(URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(funcionario)
    });

    const dados = await resposta.json();

    if(!resposta.ok) {
        throw new Error(dados.mensagem);
    }

    return dados;
}

const novoFuncionario = {
    nome: "Ricardo",
    email: "ricador@email.com",
    departamento: "TI",
    salario: 5000
};

const criado = await criarFuncionario(novoFuncionario);

console.log(criado);

async function desativarFuncionario(id) {
    const resposta = await fetch(`${URL}/${id}/desativar`, {
        method: "PATCH"
    });

    const dados = await resposta.json();

    if(!resposta.ok) {
        throw new Error(dados.mensagem);
    }

    return dados;
}

const desativado = await desativarFuncionario(5);

async function editarFuncionario(id, funcionario) {
    const resposta = await fetch(`${URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(funcionario)
    });

    const dados = await resposta.json();

    if(!resposta.ok) {
        throw new Error(dados.mensagem);
    }

    return dados;
}


const attFuncionario = {
    nome: "Ricardo",
    email: "ricador@email.com",
    departamento: "TI",
    salario: 5000
};

editarFuncionario(5, attFuncionario);