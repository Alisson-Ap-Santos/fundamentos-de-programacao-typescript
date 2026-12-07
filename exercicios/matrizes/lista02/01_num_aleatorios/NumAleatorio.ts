export default class NumAleatorio {
    numeros: number[];

    constructor(){
        this.numeros = new Array(15);
         for (let i = 0; i < 15; i++) {
         this.numeros[i] = Math.floor((Math.random() * 10));
    }
    }

    mostrarNumeros(){
        let resultado: string = "";
        for(let i = 0; i < 15; i++) {
            resultado += this.numeros[i] + ", ";
        }
        return resultado;
    }

    procurarNumero(n: number):  boolean{
        for(let i = 0; i < 15; i++) {
        if (this.numeros[i] == n){
            return true;
        }
    }
    return false;
 }

    qtdNumero(n: number): number {
        let contador: number = 0;
        for(let i = 0; i < 15; i++) {
            if(this.numeros[i] == n) {
                contador ++;
            }
        }
        return contador
    }

    somarNumeros(): number {
        let soma: number = 0;
    
        for(let i = 0; i < 15; i++) {
            soma += this.numeros[i];
        }
        return soma;
    }


    listarParesImpares(): string {
    let resultado: string = "";

    for (let i = 0; i < 15; i++) {
        if (this.numeros[i] % 2 == 0) {
            resultado += this.numeros[i] + " - Par\n";
        }
        else {
            resultado += this.numeros[i] + " - Ímpar\n";
        }
    }

    return resultado;
}
}