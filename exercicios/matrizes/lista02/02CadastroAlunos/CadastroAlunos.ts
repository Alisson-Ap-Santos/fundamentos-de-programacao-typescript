    export default class {
    alunos: string[];
    i: number = 0;

    constructor() {
        this.alunos = [];
    }

    adicionar(nome: string) {
        if(this.i < 10) {
            this.alunos[this.i] = nome;
            this.alunos.sort();
            this.i++;
        }
    }

    getnome(n: number) {
        if(n <= 10 && n > 0) {
        return this.alunos[n - 1];}
        return "Aluno não encontrado";
    }

    getNumero(n: string): number {
    for (let i = 0; i < this.alunos.length; i++) {
        if(n === this.alunos[i]) {
            return (i+1);
        }
    }
return -1
    }

    retornarChamada(){
        let chamada: string = "";
        for(let i = 0; i < this.alunos.length; i++) {
            chamada += (i + 1) + " - " + this.alunos[i] + "\n";
        }
        return chamada;
    }

    }