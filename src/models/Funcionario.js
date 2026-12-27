export class Funcionario {
   #id;
   #nome;
   #email;
   #departamento;
   #salario;
   #ativo;

   constructor(id, nome, email, departamento, salario, ativo) {
    this.#id = id;
    this.#nome = nome;
    this.#email = email;
    this.#departamento = departamento;
    this.#salario = salario;
    this.#ativo = ativo;
   }

   get id() { return this.#id; }

   get nome() { return this.#nome; }
   set nome(value) { this.#nome = value; }

   get email() { return this.#email; }
   set email(value) { this.#email = value; }

   get departamento() { return this.#departamento; }
   set departamento(value) { this.#departamento = value; }

   get salario() { return this.#salario; }
   set salario(value) { this.#salario = value; }

   get ativo() { return this.#ativo; }
   
   ativar() {
      this.#ativo = true;
   }

   desativar() {
      this.#ativo = false;
   }

   toJSON() {
      return {
      id: this.#id,
      nome: this.#nome,
      email: this.#email,
      departamento: this.#departamento,
      salario: this.#salario,
      ativo: this.#ativo
      };
   }
}