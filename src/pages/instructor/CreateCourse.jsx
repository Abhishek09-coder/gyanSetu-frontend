import { useState, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const CreateCourse = () => {
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const createCourse = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/api/courses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ title, description })
    });

    const data = await res.json();
    if (res.ok) {
      navigate(`/instructor/course/${data._id}`);
    }
  };

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <div className="max-w-xl bg-white p-6 rounded shadow">
        <h2 className="text-xl font-bold mb-4">
          Create New Course
        </h2>

        <form onSubmit={createCourse}>
          <input
            placeholder="Course Title"
            className="w-full border p-2 mb-4 rounded"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Course Description"
            className="w-full border p-2 mb-4 rounded"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <button className="bg-indigo-600 text-white px-4 py-2 rounded">
            Create Course
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateCourse;
