function Card({ name, price, description }) {
  return (
    <div style={{
      border: '2px solid #333',
      borderRadius: '8px',
      padding: '20px',
      width: '250px',
      boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
    }}>
      <h3 style={{ margin: '0 0 10px 0', color: '#333' }}>{name}</h3>
      <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#28a745', margin: '0 0 10px 0' }}>
        R$ {price.toFixed(2)}
      </p>
      <p style={{ margin: 0, color: '#666' }}>{description}</p>
    </div>
  );
}

export default Card;