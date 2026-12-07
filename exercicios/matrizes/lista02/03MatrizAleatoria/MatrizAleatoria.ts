export default class MatrizAleatoria {
  private matriz: number[][];
  private linhas: number;
  private colunas: number;

  // Ex. 1 e 2: cria a matriz l x c com inteiros de 0 a 99
  constructor(linhas: number, colunas: number) {
    this.linhas = linhas;
    this.colunas = colunas;
    this.matriz = [];
    for (let i = 0; i < linhas; i++) {
      this.matriz[i] = [];
      for (let j = 0; j < colunas; j++) {
        this.matriz[i][j] = Math.floor(Math.random() * 100);
      }
    }
  }

  // Ex. 3: matriz em texto
  toString(): string {
    let resultado = "";
    for (let i = 0; i < this.linhas; i++) {
      for (let j = 0; j < this.colunas; j++) {
        resultado += this.matriz[i][j] + " ";
      }
      resultado += "\n";
    }
    return resultado;
  }

  // Ex. 4: cada elemento vira (linha + coluna)
  somaLinhaColuna(): void {
    for (let i = 0; i < this.linhas; i++) {
      for (let j = 0; j < this.colunas; j++) {
        this.matriz[i][j] = i + j;
      }
    }
  }

  // Ex. 5 e 15: multiplicaPor com sobrecarga (número OU matriz)
  multiplicaPor(n: number): void;
  multiplicaPor(outra: number[][]): number[][];
  multiplicaPor(valor: number | number[][]): void | number[][] {
    if (typeof valor === "number") {
      // Ex. 5: altera a própria matriz
      for (let i = 0; i < this.linhas; i++) {
        for (let j = 0; j < this.colunas; j++) {
          this.matriz[i][j] *= valor;
        }
      }
      return;
    }

    // Ex. 15: M * N -> só dá certo se colunas de M == linhas de N
    const outra = valor;
    if (outra.length !== this.colunas) {
      throw new Error("Multiplicação impossível: colunas de M devem ser iguais às linhas de N.");
    }
    const colunasOutra = outra[0].length;
    const resultado: number[][] = [];
    for (let i = 0; i < this.linhas; i++) {
      resultado[i] = [];
      for (let j = 0; j < colunasOutra; j++) {
        let soma = 0;
        for (let k = 0; k < this.colunas; k++) {
          soma += this.matriz[i][k] * outra[k][j];
        }
        resultado[i][j] = soma;
      }
    }
    return resultado;
  }

  // Ex. 6: M + N (mesma ordem), devolve nova matriz
  somaCom(outra: number[][]): number[][] {
    if (outra.length !== this.linhas || outra[0].length !== this.colunas) {
      throw new Error("Soma impossível: as matrizes precisam ter a mesma ordem.");
    }
    const resultado: number[][] = [];
    for (let i = 0; i < this.linhas; i++) {
      resultado[i] = [];
      for (let j = 0; j < this.colunas; j++) {
        resultado[i][j] = this.matriz[i][j] + outra[i][j];
      }
    }
    return resultado;
  }

  // Ex. 7: 0 onde for par, 1 onde for ímpar
  binaria(): number[][] {
    const resultado: number[][] = [];
    for (let i = 0; i < this.linhas; i++) {
      resultado[i] = [];
      for (let j = 0; j < this.colunas; j++) {
        resultado[i][j] = this.matriz[i][j] % 2; // par -> 0, ímpar -> 1
      }
    }
    return resultado;
  }

  // Ex. 8: diagonal principal (i == j). Um laço só, sem percorrer a matriz toda.
  diagonalPrincipal(): number[] {
    const resultado: number[] = [];
    const n = Math.min(this.linhas, this.colunas);
    for (let i = 0; i < n; i++) {
      resultado.push(this.matriz[i][i]);
    }
    return resultado;
  }

  // Ex. 9: diagonal secundária (i + j == colunas - 1). Também um laço só.
  diagonalSecundaria(): number[] {
    const resultado: number[] = [];
    const n = Math.min(this.linhas, this.colunas);
    for (let i = 0; i < n; i++) {
      resultado.push(this.matriz[i][this.colunas - 1 - i]);
    }
    return resultado;
  }

  // Ex. 10 a 13: triângulos. Cada um recebe uma condição sobre (i, j).
  private triangulo(condicao: (i: number, j: number) => boolean): string {
    let resultado = "";
    for (let i = 0; i < this.linhas; i++) {
      let linha = "";
      for (let j = 0; j < this.colunas; j++) {
        if (condicao(i, j)) linha += this.matriz[i][j] + " ";
      }
      if (linha !== "") resultado += linha + "\n";
    }
    return resultado;
  }

  trianguloSuperiorPrincipal(): string {
    return this.triangulo((i, j) => j > i);
  }

  trianguloInferiorPrincipal(): string {
    return this.triangulo((i, j) => j < i);
  }

  trianguloSuperiorSecundaria(): string {
    return this.triangulo((i, j) => i + j < this.colunas - 1);
  }

  trianguloInferiorSecundaria(): string {
    return this.triangulo((i, j) => i + j > this.colunas - 1);
  }

  // Ex. 14: transposta (linhas viram colunas)
  transposta(): number[][] {
    const resultado: number[][] = [];
    for (let j = 0; j < this.colunas; j++) {
      resultado[j] = [];
      for (let i = 0; i < this.linhas; i++) {
        resultado[j][i] = this.matriz[i][j];
      }
    }
    return resultado;
  }
}