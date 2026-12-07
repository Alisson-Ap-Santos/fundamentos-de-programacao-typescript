import MatrizAleatoria from "./MatrizAleatoria.ts";

const m = new MatrizAleatoria(4, 4);
console.log("Matriz:\n" + m.toString());
console.log("Binária:", m.binaria());
console.log("Diagonal principal:", m.diagonalPrincipal());
console.log("Diagonal secundária:", m.diagonalSecundaria());
console.log("Triângulo sup. principal:\n" + m.trianguloSuperiorPrincipal());
console.log("Soma com ela mesma:", m.somaCom([[1,1,1,1],[1,1,1,1],[1,1,1,1],[1,1,1,1]]));
console.log("Transposta:", m.transposta());
console.log("M * identidade:", m.multiplicaPor([[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1]]));
m.multiplicaPor(2);
console.log("Depois de x2:\n" + m.toString());
m.somaLinhaColuna();
console.log("Depois de somaLinhaColuna:\n" + m.toString());