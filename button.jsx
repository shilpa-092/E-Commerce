const Button = ({ label, onClick, variant = "primary" }) => (
  <button className={`btn btn-${variant}`} onClick={onClick} style={{ margin: "5px" }}>
    {label}
  </button>
);

export default Button;
