import { ArrowLeft, CheckCircle2, Monitor } from "lucide-react";

function ProjectDetails({ projectName, onBack }) {
  //   const projectDetails = {
  //     "Business Management System": {
  //       description:
  //         "A complete business management solution designed to simplify daily business operations.",
  //       features: [
  //         "Customer Management",
  //         "Order Management",
  //         "Employee Management",
  //         "Payment Management",
  //         "Business Reports",
  //       ],
  //     },

  //     "Modern E-Commerce Website": {
  //       description:
  //         "A modern online shopping website designed to provide a smooth shopping experience.",
  //       features: [
  //         "Product Management",
  //         "Shopping Cart",
  //         "Order Management",
  //         "Responsive Design",
  //         "Customer-Friendly Interface",
  //       ],
  //     },

  //     "Mobile Application": {
  //       description:
  //         "A modern mobile application concept designed for business and everyday use.",
  //       features: [
  //         "User-Friendly Interface",
  //         "Modern Design",
  //         "Mobile-Friendly Experience",
  //         "Business Features",
  //         "Android & iOS Support",
  //       ],
  //     },
  //   };

  const projectDetails = {
    "Business Management System": {
      description:
        "A complete business management solution designed to simplify daily business operations.",

      problemSolved:
        "Helps businesses manage customers, orders, employees and payments in one place while reducing manual work.",

      technologies: ["Flutter", "Supabase", "PostgreSQL"],

      features: [
        "Customer Management",
        "Order Management",
        "Employee Management",
        "Payment Management",
        "Business Reports",
      ],
    },

    "Modern E-Commerce Website": {
      description:
        "A modern online shopping website designed to provide a smooth shopping experience.",

      problemSolved:
        "Helps businesses showcase products online and manage customer orders more efficiently.",

      technologies: ["React", "JavaScript", "CSS"],

      features: [
        "Product Management",
        "Shopping Cart",
        "Order Management",
        "Responsive Design",
        "Customer-Friendly Interface",
      ],
    },

    "Mobile Application": {
      description:
        "A modern mobile application concept designed for business and everyday use.",

      problemSolved:
        "Provides customers with convenient access to business services through mobile devices.",

      technologies: ["Flutter", "Dart", "Supabase"],

      features: [
        "User-Friendly Interface",
        "Modern Design",
        "Mobile-Friendly Experience",
        "Business Features",
        "Android & iOS Support",
      ],
    },
  };

  const details = projectDetails[projectName];

  return (
    <div className="project-details-page">
      <div className="service-details-content">
        <div className="section-label">OUR PROJECT</div>

        <h1>{projectName}</h1>

        <p>{details?.description || "Project information coming soon."}</p>

        <h2>Project Features</h2>

        <div className="service-features">
          {details?.features.map((feature, index) => (
            <div className="service-feature" key={index}>
              <CheckCircle2 size={20} />
              <span>{feature}</span>
            </div>
          ))}
        </div>

        {/* <div className="project-extra-info">
          <div className="project-info-box">
            <h2>Problem Solved</h2>
            <p>
              Designed to simplify business operations, save time and improve
              productivity.
            </p>
          </div>

          <div className="project-info-box">
            <h2>Technologies Used</h2>
            <p>
              Technology details will be updated when the actual project
              information is available.
            </p>
          </div>
        </div> */}

        <div className="project-extra-info">
          <div className="project-info-box">
            <h2>Problem Solved</h2>
            <p>{details?.problemSolved}</p>
          </div>

          <div className="project-info-box">
            <h2>Technologies Used</h2>
            <div className="technology-list">
              {details?.technologies?.map((technology, index) => (
                <span className="technology-tag" key={index}>
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* <button type="button" className="secondary-button" onClick={onBack}>
          <ArrowLeft size={18} />
          Back to Projects
        </button> */}

        <div className="project-action-buttons">
          <button
            type="button"
            className="primary-button"
            disabled
            title="Live Demo coming soon"
          >
            Live Demo Coming Soon
          </button>

          <a
            href={`https://wa.me/94767439157?text=${encodeURIComponent(
              `Hello LMAX Solutions, I would like to know more about ${projectName}.`,
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="secondary-button"
          >
            Contact About This Project
          </a>

          <button type="button" className="secondary-button" onClick={onBack}>
            <ArrowLeft size={18} />
            Back to Projects
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProjectDetails;
