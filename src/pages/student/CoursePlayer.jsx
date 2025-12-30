import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

const CoursePlayer = () => {
  const { courseId } = useParams();
  const { token } = useContext(AuthContext);

  const [sections, setSections] = useState([]);
  const [currentLecture, setCurrentLecture] = useState(null);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);

  // Fetch course content + progress
  useEffect(() => {
    const fetchData = async () => {
      try {
        const contentRes = await fetch(
          `${process.env.REACT_APP_API_URL}/api/courses/${courseId}/content`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const contentData = await contentRes.json();
        setSections(contentData);

        if (contentData.length > 0 && contentData[0].lectures.length > 0) {
          setCurrentLecture(contentData[0].lectures[0]);
        }

        const progressRes = await fetch(
          `${process.env.REACT_APP_API_URL}/api/progress/${courseId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const progressData = await progressRes.json();
        setProgress(progressData.completionPercentage || 0);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };

    fetchData();
  }, [courseId, token]);

  // Mark lecture complete
  const markComplete = async () => {
    if (!currentLecture) return;

    await fetch(`${process.env.REACT_APP_API_URL}/api/progress/complete`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        courseId,
        lectureId: currentLecture._id,
      }),
    });

    const res = await fetch(
      `${process.env.REACT_APP_API_URL}/api/progress/${courseId}`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    const data = await res.json();
    setProgress(data.completionPercentage || 0);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600 font-medium">Loading course...</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* SIDEBAR */}
      <div className="w-1/4 bg-white p-6 shadow overflow-y-auto">
        <h3 className="text-lg font-bold mb-4">Course Content</h3>

        {sections.map((section) => (
          <div key={section._id} className="mb-6">
            <h4 className="font-semibold mb-2">{section.title}</h4>

            {section.lectures.map((lecture) => (
              <button
                key={lecture._id}
                onClick={() => setCurrentLecture(lecture)}
                className={`block w-full text-left px-2 py-1 rounded text-sm mb-1 ${
                  currentLecture?._id === lecture._id
                    ? "bg-indigo-100 text-indigo-600 font-medium"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                ▶ {lecture.title}
              </button>
            ))}
          </div>
        ))}
      </div>

      {/* PLAYER */}
      <div className="flex-1 p-8">
        {/* Progress */}
        <div className="mb-4">
          <div className="w-full bg-gray-200 h-2 rounded">
            <div
              className="bg-indigo-600 h-2 rounded"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-sm mt-1 text-gray-600">
            {progress}% completed
          </p>
        </div>

        {currentLecture && (
          <>
            <h2 className="text-2xl font-bold mb-4">
              {currentLecture.title}
            </h2>

            {/* VIDEO PLAYER */}
            {currentLecture.videoUrl.includes("youtube") ? (
              <iframe
                key={currentLecture._id}
                width="100%"
                height="450"
                src={currentLecture.videoUrl.replace(
                  "watch?v=",
                  "embed/"
                )}
                title="YouTube video"
                allowFullScreen
                className="rounded shadow mb-4"
              />
            ) : (
              <video
                key={currentLecture._id}
                src={currentLecture.videoUrl}
                controls
                className="w-full rounded shadow mb-4"
              />
            )}

            <button
              onClick={markComplete}
              className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
            >
              Mark as Complete
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default CoursePlayer;
