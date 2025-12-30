import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const StudentDashboard = () => {
  const { token } = useContext(AuthContext);
  const [courses, setCourses] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_URL}/api/dashboard/student`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => setCourses(data));
  }, []);

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-semibold mb-6">
        My Courses
      </h2>

      {courses.length === 0 && (
        <p className="text-gray-500">
          You have not enrolled in any course yet.
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {courses.map(course => (
          <div
            key={course.courseId}
            className="bg-white p-6 rounded shadow"
          >
            <h3 className="font-bold text-lg mb-3">
              {course.title}
            </h3>

            <div className="w-full bg-gray-200 h-2 rounded">
              <div
                className="bg-indigo-600 h-2 rounded"
                style={{ width: `${course.progress}%` }}
              />
            </div>

            <p className="text-sm mt-2 text-gray-600">
              {course.progress}% completed
            </p>

            <button
              onClick={() =>
                navigate(`/courses/${course.courseId}`)
              }
              className="mt-4 w-full bg-indigo-600 text-white py-2 rounded"
            >
              Continue Learning
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentDashboard;
