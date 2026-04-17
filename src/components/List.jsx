import Card from './Card';

function List({ produtos }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
      {produtos.map((produto, index) => (
        <Card
          key={index}
          name={produto.name}
          price={produto.price}
          description={produto.description}
        />
      ))}
    </div>
  );
}

export default List;