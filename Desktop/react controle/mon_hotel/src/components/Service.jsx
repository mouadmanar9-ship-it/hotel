function Service({ nom, image }) {
  return (
    <div className="service">
      <img src={image} alt={nom} />
      <p>{nom}</p>
    </div>
  );
}

export default Service;