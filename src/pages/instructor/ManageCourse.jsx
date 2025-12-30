import { useParams } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import API_BASE from "../../utils/api";

const ManageCourse = () => {
  const { courseId } = useParams();
  const { token } = useContext(AuthContext);

  // ✅ SAFE INITIAL STATE
  const [course, setCourse] = useState({
    title: "",
    isPublished: false,
    sections: [],
  });

  const [loading, setLoading] = useState(true);
  const [newSectionTitle, setNewSectionTitle] = useState("");
  const [lectureInputs, setLectureInputs] = useState({});
  // lectureInputs = { sectionId: { title, videoUrl } }

  // ---------------- FETCH COURSE ----------------
  const fetchCourse = async () => {
    try {
      const res = await fetch(`${API_BASE}/api/courses/${courseId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      // ✅ DEFENSIVE NORMALIZATION
      setCourse({
        ...data,
        sections: data.sections || [],
      });

      setLoading(false);
    } catch (err) {
      console.error("Failed to fetch course", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourse();
  }, []);

  // ---------------- ADD SECTION ----------------
  const addSection = async () => {
    if (!newSectionTitle.trim()) return;

    await fetch(`${API_BASE}/api/courses/${courseId}/section`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ title: newSectionTitle }),
    });

    setNewSectionTitle("");
    fetchCourse();
  };

  // ---------------- ADD LECTURE ----------------
  const addLecture = async (sectionId) => {
    const lecture = lectureInputs[sectionId];
    if (!lecture?.title || !lecture?.videoUrl) return;

    await fetch(
      `${API_BASE}/api/courses/${courseId}/section/${sectionId}/lecture`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: lecture.title,
          videoUrl: lecture.videoUrl,
        }),
      }
    );

    setLectureInputs({
      ...lectureInputs,
      [sectionId]: { title: "", videoUrl: "" },
    });

    fetchCourse();
  };

  // ---------------- PUBLISH COURSE ----------------
  const publishCourse = async () => {
    await fetch(`${API_BASE}/api/courses/${courseId}/publish`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    fetchCourse();
  };

  // ---------------- UI STATES ----------------
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600 font-medium">Loading course...</p>
      </div>
    );
  }

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">
          Manage Course: {course.title}
        </h2>

        {!course.isPublished && (
          <button
            onClick={publishCourse}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Publish Course
          </button>
        )}
      </div>

      {/* ADD SECTION */}
      <div className="bg-white p-6 rounded shadow mb-8">
        <h3 className="font-semibold mb-4">Add New Section</h3>

        <div className="flex gap-3">
          <input
            value={newSectionTitle}
            onChange={(e) => setNewSectionTitle(e.target.value)}
            placeholder="Section title"
            className="border p-2 rounded flex-1"
          />

          <button
            onClick={addSection}
            className="bg-indigo-600 text-white px-4 py-2 rounded"
          >
            Add
          </button>
        </div>
      </div>

      {/* SECTIONS */}
      {(course.sections || []).length === 0 && (
        <p className="text-gray-500">
          No sections added yet.
        </p>
      )}

      {(course.sections || []).map((section) => (
        <div
          key={section._id}
          className="bg-white p-6 rounded shadow mb-6"
        >
          <h3 className="text-lg font-semibold mb-4">
            {section.title}
          </h3>

          {/* ADD LECTURE */}
          <div className="mb-4">
            <input
              placeholder="Lecture title"
              className="border p-2 rounded w-full mb-2"
              value={lectureInputs[section._id]?.title || ""}
              onChange={(e) =>
                setLectureInputs({
                  ...lectureInputs,
                  [section._id]: {
                    ...lectureInputs[section._id],
                    title: e.target.value,
                  },
                })
              }
            />

            <input
              placeholder="Video URL (MP4 or YouTube)"
              className="border p-2 rounded w-full mb-2"
              value={lectureInputs[section._id]?.videoUrl || ""}
              onChange={(e) =>
                setLectureInputs({
                  ...lectureInputs,
                  [section._id]: {
                    ...lectureInputs[section._id],
                    videoUrl: e.target.value,
                  },
                })
              }
            />

            <button
              onClick={() => addLecture(section._id)}
              className="bg-indigo-600 text-white px-3 py-1 rounded"
            >
              Add Lecture
            </button>
          </div>

          {/* LECTURE LIST */}
          {(section.lectures || []).length === 0 ? (
            <p className="text-sm text-gray-500">
              No lectures yet.
            </p>
          ) : (
            <ul className="list-disc ml-5 text-sm text-gray-700">
              {(section.lectures || []).map((lec) => (
                <li key={lec._id}>{lec.title}</li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
};

export default ManageCourse;
