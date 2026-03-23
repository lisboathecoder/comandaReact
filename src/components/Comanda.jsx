import styles from "./Comanda.module.css";

function Comanda({ pedidos }) {
  const valorTotal = pedidos.reduce((acc, item) => {
    return acc + item.precoUnitario * item.quantidade;
  }, 0);

  return (
    <div className={styles.recibo}>
      <div className={styles.cabecalho}>
        <h2>🧾 Resumo do Pedido</h2>
        <p>Mesa 23 - Atendente: Gustavo</p>
      </div>

      <ul className={styles.lista}>
        {pedidos.map((item) => {
          const subTotal = item.precoUnitario * item.quantidade;
          return (
            <li key={item.id} className={styles.itemLista}>
              <div className={styles.nomeQuantidade}>
                <span>{item.quantidade}x</span>
                <span>{item.nome}</span>
              </div>
              <span>R$ {subTotal.toFixed(2)}</span>
            </li>
          );
        })}
      </ul>

      <hr className={styles.linhaDivisoria} />

      <div className={styles.totalDiv}>
        <h3 className={styles.taxa}>Taxa de serviço: 10%</h3>
        <span>Total:</span>
        <span className={styles.valorTotal}>
          {" "}
          {(valorTotal * 1.1).toFixed(2)}{" "}
        </span>
      </div>
    </div>
  );
}

export default Comanda;
