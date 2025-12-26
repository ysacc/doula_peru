import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SplitSection from "./components/SplitSection";
import ImageCarousel from "./components/ImageCarousel";
import EditorialBlock from "./components/EditorialBlock";
import Packages from "./components/Packages";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";


export default function Page() {
  return (
    <>
      <Navbar />

      <Hero
        title="You are not alone in this journey"
        subtitle="Acompañamiento continuo en embarazo, parto y posparto. Presencia serena, información clara y apoyo humano."
        primaryCta={{ label: "Reservar", href: "#contacto" }}
        secondaryCta={{ label: "Explorar", href: "#sobre" }}
        backgroundImage="/hero.PNG"
      />

      <main>
        <SplitSection
          id="sobre"
          eyebrow="Support"
          title="Emotional grounding when uncertainty takes hold"
          body="Una doula escucha sin juicio y sostiene espacio para tus dudas, miedos y expectativas. Aporta claridad cuando todo se siente confuso y presencia cuando más se necesita."
          bullets={[
            "Presencia continua durante tu proceso",
            "Información que puedes entender y aplicar",
            "Respeto por tu cuerpo y tus decisiones",
          ]}
          ctas={[
            { label: "Descubrir", href: "#servicios", variant: "primary" },
            { label: "Saber más", href: "#filosofia", variant: "link" },
          ]}
          image="/support.PNG"
        />

        <SplitSection
          eyebrow="Pregnancy"
          title="Preparation begins long before labor"
          body="Sesiones enfocadas en preparación emocional, planificación del nacimiento y comprensión de lo que viene. Construimos herramientas prácticas y confianza para el camino."
          ctas={[
            { label: "Aprender", href: "#recursos", variant: "primary" },
            { label: "Ver recursos", href: "#recursos", variant: "link" },
          ]}
          image="/prenatal.PNG"
          reverse
        />

        <section style={{ padding: "64px 0" }}>
          <div style={{ maxWidth: 1120, margin: "0 auto", padding: "0 20px" }}>
            <h2 style={{ fontSize: 34, fontWeight: 600, marginBottom: 12 }}>
              Gallery
            </h2>
            <p style={{ color: "#555", maxWidth: 760, lineHeight: 1.6 }}>
              Carrusel editorial de imágenes (scroll horizontal), como el referente.
            </p>
          </div>

          <ImageCarousel
            images={[
              "/gallery/01.PNG",
              "/gallery/02.PNG",
              "/gallery/03.PNG",
              "/gallery/04.PNG",
              "/gallery/05.PNG",
              "/gallery/06.PNG",
            ]}
          />
        </section>

        <EditorialBlock
          id="filosofia"
          icon="✺"
          eyebrow="Philosophy"
          title="Trust, ethics, and human closeness matter"
          body="Creemos que las mujeres merecen ser escuchadas, respetadas y acompañadas en momentos transformadores. Nuestro rol no es clínico: es presencia informada y humana."
          ctas={[
            { label: "Ver servicios", href: "#servicios", variant: "primary" },
            { label: "Preguntas", href: "#faq", variant: "link" },
          ]}
        />

        <SplitSection
          id="servicios"
          eyebrow="Birth"
          title="Support during birth, with calm and continuity"
          body="Acompañamiento continuo (según políticas del centro de salud) con técnicas no farmacológicas de confort, contención emocional y soporte a la pareja/familia."
          bullets={[
            "Respiración, posiciones y masaje",
            "Comunicación clara con el entorno",
            "Contención emocional y enfoque",
          ]}
          image="/birth.PNG"
        />

        <SplitSection
          eyebrow="Postpartum"
          title="Care that continues after the birth"
          body="El posparto es una transición real. Acompañamos con contención emocional, orientación práctica y apoyo para la adaptación en casa."
          bullets={[
            "Rutinas de descanso y autocuidado",
            "Orientación básica en lactancia (no clínica)",
            "Ajustes en los primeros días",
          ]}
          image="/postpartum.PNG"
          reverse
        />

        <Packages />

        <section id="faq" style={{ padding: "96px 0" }}>
          <div style={{ maxWidth: 1120, margin: "0 auto", padding: "0 20px" }}>
            <h2 style={{ fontSize: 38, fontWeight: 600 }}>Questions</h2>
            <p style={{ marginTop: 10, color: "#555", maxWidth: 760, lineHeight: 1.6 }}>
              Lo esencial sobre el acompañamiento de doula y cómo complementa la atención médica.
            </p>
          </div>
          <FAQ />
        </section>

        <section id="contacto" style={{ padding: "96px 0" }}>
          <div style={{ maxWidth: 1120, margin: "0 auto", padding: "0 20px" }}>
            <h2 style={{ fontSize: 38, fontWeight: 600 }}>Get in touch</h2>
            <p style={{ marginTop: 10, color: "#555", maxWidth: 760, lineHeight: 1.6 }}>
              Escríbenos para agendar una consulta inicial. Responderemos con claridad y sin presión.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
