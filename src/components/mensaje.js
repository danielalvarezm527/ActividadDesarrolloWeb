
const Mensaje = ({ texto, lado }) => {
  return <div className={`mensaje ${lado}`}>{texto}</div>;
};

export default Mensaje;
