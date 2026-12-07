import CadastroAlunos from "./CadastroAlunos.ts";

let turma = new CadastroAlunos();

// Adicionando alunos
turma.adicionar("Carlos");
turma.adicionar("Ana");
turma.adicionar("Bruno");

// Exibindo a chamada
console.log("LISTA DE ALUNOS:");
console.log(turma.retornarChamada());

// Buscando aluno pelo número de chamada
console.log("Aluno da chamada 2:");
console.log(turma.getnome(2));

// Buscando número de chamada pelo nome
console.log("Número de chamada do Carlos:");
console.log(turma.getNumero("Carlos"));