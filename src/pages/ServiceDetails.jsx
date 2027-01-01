import { motion } from "framer-motion";
import {
  Smartphone,
  Code2,
  Monitor,
  Globe,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";

const serviceDetails = {
  "Mobile App Development": {
    icon: <Smartphone size={45} />,
    description:
      "We develop modern mobile applications designed to make your business accessible anywhere.",
    features: [
      "Android Application Development",
      "iOS Application Development",
      "User-Friendly Interfaces",
      "Business Mobile Applications",
      "Application Maintenance",
    ],
  },

  "Software Development": {
    icon: <Code2 size={45} />,
    description:
      "We create custom software solutions based on your business requirements and workflows.",
    features: [
      "Custom Software Development",
      "Desktop Applications",
      "Business Process Automation",
      "Database Integration",
      "Software Maintenance",
    ],
  },

  "Custom Business Management Systems": {
    icon: <Monitor size={45} />,
    description:
      "Organize and manage your business operations through a centralized management system.",
    features: [
      "Order Management",
      "Customer Management",
      "Employee Management",
      "Payment Management",
      "Business Reports",
    ],
  },

  "POS & Inventory Systems": {
    icon: <Globe size={45} />,
    description:
      "Manage sales, stock and purchases with an integrated POS and inventory solution.",
    features: [
      "Point of Sale (POS)",
      "Inventory Management",
      "Stock Tracking",
      "Purchase Management",
      "Sales Reports",
    ],
  },
};

function ServiceDetails({ serviceName, onBack }) {
  const service = serviceDetails[serviceName];

  if (!service) {
    return <div>Service not found.</div>;
  }

  return (
    <div
      className="section-container"
      style={{ paddingTop: "140px", paddingBottom: "80px" }}
    >
      {/* <button className="secondary-button" onClick={onBack}>
        <ArrowLeft size={18} /> Back to Services
      </button> */}
      <button
        type="button"
        className="secondary-button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onBack();
        }}
      >
        <ArrowLeft size={18} /> Back to Services
      </button>

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ marginTop: "45px" }}
      >
        <div className="service-icon">{service.icon}</div>

        <h1 style={{ marginTop: "25px" }}>{serviceName}</h1>

        <p className="section-description">{service.description}</p>

        <h2 style={{ marginTop: "45px" }}>What We Offer</h2>

        <div style={{ marginTop: "25px", display: "grid", gap: "18px" }}>
          {service.features.map((feature) => (
            <div
              key={feature}
              style={{ display: "flex", gap: "12px", alignItems: "center" }}
            >
              <CheckCircle2 color="#a855f7" />
              <span>{feature}</span>
            </div>
          ))}
        </div>

        <a
          href={`https://wa.me/94767439157?text=${encodeURIComponent(
            `Hello LMAX Solutions, I am interested in ${serviceName}.`,
          )}`}
          target="_blank"
          rel="noreferrer"
          className="primary-button"
          style={{ marginTop: "40px", display: "inline-flex" }}
        >
          Discuss This Service
        </a>
      </motion.div>
    </div>
  );
}

export default ServiceDetails;
