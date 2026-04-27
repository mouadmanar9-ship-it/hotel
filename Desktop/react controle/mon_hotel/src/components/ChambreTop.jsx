import Chambre from "./ChambreItem";

function Chambres() {
  const chambresData = [
    {
      nom: "Suite Deluxe",
      image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a",
      prix: "150€",
      description: "Vue sur la mer, lit king size, salle de bain luxueuse",
    },
    {
      nom: "Chambre Standard",
      image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
      prix: "90€",
      description: "Confort simple avec lit double et Wi-Fi",
    },
    {
      nom: "Suite Familiale",
      image: "https://images.unsplash.com/photo-1590490360182-c33d57733427",
      prix: "200€",
      description: "Parfaite pour les familles, grande espace",
    },
  ];

  return (
    <section id="chambres">
      <h2>Nos Chambres</h2>
      <div className="chambres">
        {chambresData.map((chambre, index) => (
          <Chambre
            key={index}
            nom={chambre.nom}
            image={chambre.image}
            prix={chambre.prix}
            description={chambre.description}
          />
        ))}
      </div>
    </section>
  );
}

export default Chambres;