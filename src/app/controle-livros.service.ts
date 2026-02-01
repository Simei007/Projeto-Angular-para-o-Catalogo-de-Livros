import { Injectable } from '@angular/core';
import { Livro } from './livro';

@Injectable({
  providedIn: 'root'
})
export class ControleLivrosService {

  livros: Array<Livro> = [
    {
      codigo: 1,
      codEditora: 1,
      titulo: 'Angular Básico',
      resumo: 'Introdução ao framework Angular.',
      autores: ['João Silva']
    },
    {
      codigo: 2,
      codEditora: 2,
      titulo: 'TypeScript na Prática',
      resumo: 'Guia prático para desenvolvimento com TypeScript.',
      autores: ['Maria Souza', 'Carlos Lima']
    },
    {
      codigo: 3,
      codEditora: 3,
      titulo: 'Programação Web Moderna',
      resumo: 'Conceitos modernos para desenvolvimento web.',
      autores: ['Ana Pereira']
    }
  ];

  obterLivros(): Array<Livro> {
    return this.livros;
  }

  incluir(livro: Livro): void {
    const maiorCodigo = this.livros.reduce(
      (maior, l) => l.codigo > maior ? l.codigo : maior,
      0
    );

    livro.codigo = maiorCodigo + 1;
    this.livros.push(livro);
  }

  excluir(codigo: number): void {
    const indice = this.livros.findIndex(
      l => l.codigo === codigo
    );

    if (indice >= 0) {
      this.livros.splice(indice, 1);
    }
  }
}
