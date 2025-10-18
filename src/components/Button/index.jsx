import "./Button.css";
const Button = ({ onClick, valor }) => {
  return (
    <button className="botao" onClick={onClick}>
      {valor}
    </button>
  );
};
export default Button;
