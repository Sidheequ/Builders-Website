import React, { useState } from 'react';
import './Projects.css';

const COMPLETED_PROJECTS = [
  {
    id: 1,
    name: 'BAKU PROPERTY TOWER',
    location: 'Azerbaijan',
    startYear: 2013,
    finishYear: 2015,
    description: 'A modern glass skyscraper featuring innovative architectural design with vibrant facade reflections and sustainable building practices. This iconic tower stands as a testament to contemporary architecture.',
    image: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 2,
    name: 'NETWORKS',
    location: 'Belgium',
    startYear: 2018,
    finishYear: 2020,
    description: 'Contemporary building with dark metallic facade featuring prominent vertical lines and modern urban design elements. The building serves as a commercial hub in the heart of the city.',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 3,
    name: 'ICÔNE',
    location: 'Luxembourg',
    startYear: 2019,
    finishYear: 2021,
    description: 'Multi-story building with light-colored facade, large windows, and open-air terraces with integrated greenery. This project showcases sustainable design principles.',
    image: 'https://images.unsplash.com/photo-1511818966892-d7d671e672a2?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 4,
    name: 'URBAN HORIZON',
    location: 'Dubai',
    startYear: 2016,
    finishYear: 2019,
    description: 'Iconic skyscraper featuring cutting-edge design and sustainable technologies in the heart of the city. This landmark building redefines urban architecture.',
    image: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 5,
    name: 'GREEN TOWER',
    location: 'Singapore',
    startYear: 2020,
    finishYear: 2022,
    description: 'Eco-friendly high-rise with vertical gardens and energy-efficient systems. This project represents the future of sustainable urban development.',
    image: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: 6,
    name: 'METRO PLAZA',
    location: 'London',
    startYear: 2017,
    finishYear: 2020,
    description: 'Modern mixed-use development combining residential and commercial spaces with innovative design. This project transformed the urban landscape.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1000&auto=format&fit=crop'
  }
];

const Projects = () => {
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
    <div className="projects-page">
      {/* Header Section */}
      <div className="projects-header">
        <div className="cityscape-overlay"></div>
        <div className="header-content">
          <div className="header-box">
            <h1 className="header-title">Completed Projects</h1>
            <p className="header-description">
              With 1000+ projects deployed across 4 continents, we have successfully delivered exceptional architectural solutions worldwide, establishing ourselves as one of the leading façade companies globally.
            </p>
          </div>
          <button className="references-btn">View All &gt;</button>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="projects-grid-container">
        <div className="projects-grid">
          {COMPLETED_PROJECTS.map((project) => (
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
                    {project.location} {project.finishYear}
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
                  <span className="info-label">Finish Year:</span>
                  <span className="info-value">{selectedProject.finishYear}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Duration:</span>
                  <span className="info-value">
                    {selectedProject.finishYear - selectedProject.startYear} years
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

export default Projects;
