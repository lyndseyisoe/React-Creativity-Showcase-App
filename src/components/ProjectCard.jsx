function ProjectCard({ project }) {
  return (
    <div className="card">
      <img src={project.image} alt={project.title} />
      <div className="card-content">
        <h3>{project.title}</h3>
        <p>{project.category}</p>
        <p>{project.description}</p>
      </div>
    </div>
  );
}

export default ProjectCard;