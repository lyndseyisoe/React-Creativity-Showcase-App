import { useState } from "react";

function AddProjectForm({ addProject }) {
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    image: "",
    description: "",
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    addProject(formData);

    setFormData({
      title: "",
      category: "",
      image: "",
      description: "",
    });
  }

  return (
    <form className="project-form" onSubmit={handleSubmit}>
      <input
        type="text"
        name="title"
        placeholder="Project Title"
        value={formData.title}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="category"
        placeholder="Category"
        value={formData.category}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="image"
        placeholder="Image URL"
        value={formData.image}
        onChange={handleChange}
        required
      />

      <textarea
        name="description"
        placeholder="Description"
        value={formData.description}
        onChange={handleChange}
        required
      />

      <button type="submit">Add Project</button>
    </form>
  );
}

export default AddProjectForm;