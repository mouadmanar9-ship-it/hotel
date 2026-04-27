function Chambre({ nom, image, prix, description }) {
  return (
    <div className="chambre">
      <img src={image} alt={nom} />
      <h3>{nom}</h3>
      <p>{description}</p>
      <strong>{prix} / nuit</strong>
      <br />
      <button>Réserver</button>
    </div>
  );
}

export default Chambre;