import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const InstructorDashboard = () => {
  const { token } = useContext(AuthContext);
  const [courses, setCourses] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_URL}/api/dashboard/instructor`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => setCourses(data));
  }, []);

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">Instructor Dashboard</h2>

        <button
          onClick={() => navigate("/instructor/create")}
          className="bg-indigo-600 text-white px-4 py-2 rounded"
        >
          + Create Course
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {courses.map(course => (
          <div
            key={course.courseId}
            className="bg-white p-6 rounded-lg shadow"
          >
            <h3 className="font-bold text-lg">{course.title}</h3>

            <p className="text-sm text-gray-600 mt-2">
              Students: {course.students}
            </p>

            <p
              className={`mt-2 text-sm font-medium ${
                course.isPublished
                  ? "text-green-600"
                  : "text-yellow-600"
              }`}
            >
              {course.isPublished ? "Published" : "Draft"}
            </p>

            <button
              onClick={() => navigate(`/instructor/course/${course.courseId}`)}
              className="mt-4 text-indigo-600 font-medium"
            >
              Manage →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InstructorDashboard;
