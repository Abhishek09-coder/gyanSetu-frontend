import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const CourseList = () => {
  const [courses, setCourses] = useState([]);
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_URL}/api/courses/published`)
      .then(res => res.json())
      .then(data => setCourses(data));
  }, []);

  const enroll = async (courseId) => {
    const res = await fetch(
      `${process.env.REACT_APP_API_URL}/api/courses/${courseId}/enroll`,
      {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` }
      }
    );

    if (res.ok) navigate(`/courses/${courseId}`);
    else alert("Already enrolled or error");
  };

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-semibold mb-6">
        Explore Courses
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {courses.map(course => (
          <div
            key={course._id}
            className="bg-white p-6 rounded-lg shadow"
          >
            <h3 className="font-bold text-lg">
              {course.title}
            </h3>
            <p className="text-gray-600 mt-2">
              {course.description}
            </p>

            <button
              onClick={() => enroll(course._id)}
              className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded"
            >
              Enroll
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CourseList;
