import React from "react";
import styles from "./App.module.css";
import Comanda from "./components/Comanda.jsx";
function App() {
  const ItensPedidos = [
    { id: 1, nome: "Hambúrguer Clássico", precoUnitario: 25.5, quantidade: 2 },
    { id: 2, nome: "Batata Frita (Média)", precoUnitario: 15.0, quantidade: 1 },
    { id: 3, nome: "Refrigerante em Lata", precoUnitario: 5.0, quantidade: 3 },
    { id: 4, nome: "Pudim de Leite", precoUnitario: 8.0, quantidade: 2 },
  ];
  return (
    <>
      <div className={styles.container}>
        <h1 className={styles.tituloPrincipal}>Lanchonete React 🤩</h1>
        <Comanda pedidos={ItensPedidos} />
      </div>
    </>
  );
}

export default App;
