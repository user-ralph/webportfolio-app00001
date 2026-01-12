import React, { useRef } from "react";
import "./MyServicesSection.css";
import { Code, Layout, Smartphone, Palette, Zap, PenTool, Plus } from "lucide-react";

const MyServicesSection = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  const openView = (index) => {
    console.log("open view modal for card", index);
  };

  const services = [
    { icon: <Code size={36} />, title: "Frontend Development", description: "Building dynamic, high-performance interfaces." },
    { icon: <Layout size={36} />, title: "Responsive Web Design", description: "Crafting layouts that adapt beautifully across devices." },
    { icon: <Palette size={36} />, title: "UI/UX Design", description: "Designing intuitive and engaging user experiences." },
    { icon: <PenTool size={36} />, title: "Custom Portfolio Websites", description: "Personalized portfolio sites to showcase your brand." },
    {
      icon: <Smartphone size={36} />,
      title: "Workflow Automation with AI",
      description:
        "Custom AI solutions and frontend dashboards to intelligently handle customer inquiries.",
    },
    { icon: <Zap size={36} />, title: "Blog & Content Hubs", description: "Content-focused sections for engagement and SEO." },
  ];

  return (
    <section className="services-section" ref={sectionRef} id="services">
      <h2 className="services-title">My Services</h2>
      {services.length === 0 && <p>No services found.</p>}
      <div className="services-grid">
        {services.map((service, idx) => (
          <article
            key={idx}
            className="service-card"
            ref={(el) => (cardsRef.current[idx] = el)}
          >
            <div className="service-card-inner">
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </div>
            <div className="service-actions">
              <button
                className="view-button"
                aria-label={`View ${service.title}`}
                title={`View ${service.title}`}
                onClick={() => openView(idx)}
              >
                <Plus size={24} />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default MyServicesSection;
