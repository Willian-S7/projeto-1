const URL = "http://localhost:3000/funcionarios";

async function listarFuncionarios() {
    const resposta = await fetch(URL);
    const funcionarios = await resposta.json();

    console.log(funcionarios)
}

listarFuncionarios();