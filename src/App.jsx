import List from './components/List';

function App() {
  const produtos = [
    { name: "Camiseta Básica", price: 29.90, description: "100% algodão confortável" },
    { name: "Calça Jeans", price: 89.90, description: "Jeans stretch slim fit" },
    { name: "Tênis Esportivo", price: 199.90, description: "Sola emborrachada" },
    { name: "Mochila", price: 79.90, description: "Impermeável 20L" }
  ];

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>🛒 Loja Virtual</h1>
      <List produtos={produtos} />
    </div>
  );
}

export default App;
