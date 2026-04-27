import Service from "./ServiceItem";

function Services() {
  const servicesData = [
    {
      nom: "Spa",
      image: "https://cdn-icons-png.flaticon.com/512/4473/4473506.png",
    },
    {
      nom: "Restaurant",
      image: "https://cdn-icons-png.flaticon.com/512/3075/3075977.png",
    },
    {
      nom: "Wi-Fi",
      image: "https://cdn-icons-png.flaticon.com/512/2099/2099167.png",
    },
    {
      nom: "Piscine",
      image: "https://cdn-icons-png.flaticon.com/512/119/119097.png",
    },
    {
      nom: "Parking",
      image: "https://cdn-icons-png.flaticon.com/512/709/709014.png",
    },
  ];

  return (
    <section id="services">
      <h2>Nos Services</h2>
      <div className="services">
        {servicesData.map((service, index) => (
          <Service
            key={index}
            nom={service.nom}
            image={service.image}
          />
        ))}
      </div>
    </section>
  );
}

export default Services;