
import { unique, groupBy, sumBy } from "./arrayUtils.js";



console.log("=== unique ===");

// Exemplo 1
console.log(unique([1, 2, 2, 3, 3, 4]));


// Exemplo 2
console.log(unique(["a", "b", "a", "c"]));


console.log("\n=== groupBy ===");

const produtos = [
  { nome: "Notebook", tipo: "Eletrônico" },
  { nome: "Celular", tipo: "Eletrônico" },
  { nome: "Camiseta", tipo: "Vestuário" }
];

// Exemplo 1
console.log(groupBy(produtos, "tipo"));

// Exemplo 2
const pessoas = [
  { nome: "Ana", cidade: "SP" },
  { nome: "Carlos", cidade: "RJ" },
  { nome: "João", cidade: "SP" }
];

console.log(groupBy(pessoas, "cidade"));

console.log("\n=== sumBy ===");

const vendas = [
  { valor: 10 },
  { valor: 20 },
  { valor: 5 }
];

// Exemplo 1
console.log(sumBy(vendas, "valor"));
// Esperado: 35

// Exemplo 2
const despesas = [
  { preco: 100 },
  { preco: 50 }
];

console.log(sumBy(despesas, "preco"));
// Esperado: 150
