import { useEffect, useState } from "react";

const slides = [
  {
    title: "Welcome to HR Portal",
    desc: "Manage your employees and workplace easily.",
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902"
  },
  {
    title: "Manage Your Team",
    desc: "Connect, collaborate and grow together.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c"
  },
  {
    title: "Smart Task Management",
    desc: "Track employee tasks and productivity.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978"
  }
];

function Carousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="carousel">
      <img src={slides[current].image} alt="HR workplace" />

      <div className="carousel-content">
        <h1>{slides[current].title}</h1>
        <p>{slides[current].desc}</p>
      </div>

      <div className="dots">
        {slides.map((slide, index) => (
          <button
            key={index}
            className={current === index ? "dot active-dot" : "dot"}
            onClick={() => setCurrent(index)}
            aria-label={`Show slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

export default Carousel;