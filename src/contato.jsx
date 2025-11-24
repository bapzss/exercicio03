function Contato({ contato }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "12px",
        marginBottom: "10px",
        maxWidth: "300px",
      }}
    >
      <h3>{contato.nome}</h3>
      <p><strong>Telefone:</strong> {contato.telefone}</p>
      <p><strong>Email:</strong> {contato.email}</p>
    </div>
  );
}

export default Contato;