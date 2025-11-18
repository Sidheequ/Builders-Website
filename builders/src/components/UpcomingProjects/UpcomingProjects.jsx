import React, { useState } from 'react';
import './UpcomingProjects.css';

const UPCOMING_PROJECTS = [
  {
    id: 1,
    name: 'BAKU PROPERTY TOWER',
    location: 'Azerbaijan',
    startYear: 2024,
    expectedFinishYear: 2026,
    description: 'A modern glass skyscraper featuring innovative architectural design with vibrant facade reflections and sustainable building practices.',
    image: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 2,
    name: 'NETWORKS',
    location: 'Belgium',
    startYear: 2024,
    expectedFinishYear: 2025,
    description: 'Contemporary building with dark metallic facade featuring prominent vertical lines and modern urban design elements.',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 3,
    name: 'ICÔNE',
    location: 'Luxembourg',
    startYear: 2024,
    expectedFinishYear: 2027,
    description: 'Multi-story building with light-colored facade, large windows, and open-air terraces with integrated greenery.',
    image: 'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 4,
    name: 'URBAN HORIZON',
    location: 'Dubai',
    startYear: 2025,
    expectedFinishYear: 2028,
    description: 'Iconic skyscraper featuring cutting-edge design and sustainable technologies in the heart of the city.',
    image: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 5,
    name: 'GREEN TOWER',
    location: 'Singapore',
    startYear: 2024,
    expectedFinishYear: 2026,
    description: 'Eco-friendly high-rise with vertical gardens and energy-efficient systems.',
    image: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 6,
    name: 'METRO PLAZA',
    location: 'London',
    startYear: 2025,
    expectedFinishYear: 2027,
    description: 'Modern mixed-use development combining residential and commercial spaces with innovative design.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1000&auto=format&fit=crop'
  }
];

const UpcomingProjects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const openModal = (project) => {
    setSelectedProject(project);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedProject(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <div className="upcoming-projects">
      {/* Header Section */}
      <div className="upcoming-header">
        <div className="cityscape-overlay"></div>
        <div className="header-content">
          <div className="header-box">
            <h1 className="header-title">Ongoing Projects</h1>
            <p className="header-description">
              With 1000+ projects deployed across 4 continents, we are progressing towards our vision of becoming one of the best façade companies in the world.
            </p>
          </div>
          <button className="references-btn">View All &gt;</button>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="projects-grid-container">
        <div className="projects-grid">
          {UPCOMING_PROJECTS.map((project) => (
            <div
              key={project.id}
              className="project-card"
              onClick={() => openModal(project)}
            >
              <div className="project-image">
                <img src={project.image} alt={project.name} />
                <div className="project-overlay">
                  <h3 className="project-name">{project.name}</h3>
                  <p className="project-location">
                    {project.location} {project.startYear}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal for Project Details */}
      {selectedProject && (
        <div className="project-modal" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>×</button>
            <div className="modal-image">
              <img src={selectedProject.image} alt={selectedProject.name} />
            </div>
            <div className="modal-details">
              <h2 className="modal-title">{selectedProject.name}</h2>
              <div className="modal-info-grid">
                <div className="info-item">
                  <span className="info-label">Location:</span>
                  <span className="info-value">{selectedProject.location}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Start Year:</span>
                  <span className="info-value">{selectedProject.startYear}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Expected Finish:</span>
                  <span className="info-value">{selectedProject.expectedFinishYear}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Duration:</span>
                  <span className="info-value">
                    {selectedProject.expectedFinishYear - selectedProject.startYear} years
                  </span>
                </div>
              </div>
              <div className="modal-description">
                <h3>Description</h3>
                <p>{selectedProject.description}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UpcomingProjects;

