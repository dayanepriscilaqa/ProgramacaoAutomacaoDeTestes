# PGATS - Trabalho Final - Programação para Automação de Testes

Este projeto é a entrega do trabalho final da disciplina **Programação para Automação de Testes - Turma 02/2025**.

##  Objetivo

Implementar as funções necessárias para passar todos os testes automatizados fornecidos, utilizando JavaScript moderno com boas práticas de modularização e código limpo.

---

##  Estrutura

```
pgats-programacao-js/
├── src/
│   └── funcoes.js            # Implementação das funções
├── testes/
│   └── trabalho.test.js      # Arquivo de testes (não modificado)
├── trabalho.js               # Exportador principal das funções
├── package.json              # Arquivo de dependências
└── README.md                 # Este arquivo
```

---

##  Como executar

### 1. Instalar dependências

```bash
npm install
```

### 2. Executar os testes

```bash
node --test testes/trabalho.test.js
```

> Requer Node.js versão 18 ou superior.

---

###  Funções testadas

- `geradorDeTagsDeIdentificacao(nome)`
- `verificarSePodeSerAdotado(idade, porte)`
- `calcularConsumoDeRacao(nome, idade, peso)`
- `decidirTipoDeAtividadePorPorte(porte)`
- `buscarDadoAsync()`

---

##  Autor

Dayane Priscila Matias Lopes
