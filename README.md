# 🛒 Loja Virtual React

1. `npm install`
2. `npm run dev`
3. http://localhost:5173

## 📚 RESPOSTAS TEÓRICAS

**1. O que são props no React?**  
Props (propriedades) são dados que um componente pai envia para um componente filho através de atributos. Funcionam como parâmetros de função, permitindo que o componente filho receba e exiba informações dinâmicas, como nome, preço e descrição do produto.

**2. Qual a vantagem de usar componentes?**  
- **Reutilização**: Mesmo código usado várias vezes  
- **Organização**: Código dividido em partes menores e lógicas
- **Manutenção**: Mais fácil encontrar e corrigir problemas
- **Colaboração**: Cada pessoa trabalha em componentes diferentes

**3. O que é um componente reutilizável?**  
É um componente que pode ser utilizado múltiplas vezes na aplicação, recebendo diferentes valores através de props. No projeto, o `Card.jsx` é reutilizável porque mostra camiseta, calça, tênis e mochila com os mesmos props, mas dados diferentes.

**4. Qual a função do componente pai (App)?**  
O `App.jsx` é o componente raiz que contém os dados dos produtos em um array e passa estes dados (via props) para o componente `List.jsx`. Ele funciona como o "controlador principal" que organiza a hierarquia e fluxo de dados da aplicação.
---
**Aluno:** Matheus Souza Libardi 
