import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import SearchBar from "./components/SearchBar";
import ProjectList from "./components/ProjectList";
import AddProjectForm from "./components/AddProjectForm";
import projectsData from "./data/projects";

function App() {
  const [projects, setProjects] = useState(projectsData);
  const [search, setSearch] = useState("");

  const addProject = (newProject) => {
    setProjects([
      ...projects,
      {
        id: projects.length + 1,
        ...newProject,
      },
    ]);
  };

  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <Header />
      <Hero />

      <div className="container">
        <SearchBar search={search} setSearch={setSearch} />

        <AddProjectForm addProject={addProject} />

        <ProjectList projects={filteredProjects} />
      </div>
    </div>
  );
}

export default App;