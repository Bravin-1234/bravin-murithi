function Button({ text, link, target, type }) {
  return (
    <a
      href={link}
      target={target}
      rel={target === "_blank" ? "noopener noreferrer" : ""}
      className={`btn ${type || ""}`}
    >
      {text}
    </a>
  );
}

export default Button;