import Contato from "./contato.jsx";

function App() {
  const contatos = [
    { nome: "Matheus", telefone: "11 99999-0000", email: "matheus@email.com" },
    { nome: "Ana Souza", telefone: "21 91234-5678", email: "ana@email.com" },
    { nome: "Carlos Lima", telefone: "31 98888-2222", email: "carlos@email.com" }
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h1>Agenda de Contatos</h1>

      {contatos.map((c, index) => (
        <Contato key={index} contato={c} />
      ))}
    </div>
  );
}

export default App;