import { useState, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

const AddLecture = ({ courseId, sectionId, refresh }) => {
  const { token } = useContext(AuthContext);
  const [title, setTitle] = useState("");
  const [videoUrl, setVideoUrl] = useState("");

  const addLecture = async () => {
    await fetch(
      `http://localhost:5000/api/courses/${courseId}/section/${sectionId}/lecture`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          title,
          videoUrl
        })
      }
    );

    setTitle("");
    setVideoUrl("");
    refresh();
  };

  return (
    <div className="mt-3">
      <input
        placeholder="Lecture Title"
        className="border p-2 rounded w-full mb-2"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        placeholder="Video URL (YouTube / MP4)"
        className="border p-2 rounded w-full mb-2"
        value={videoUrl}
        onChange={(e) => setVideoUrl(e.target.value)}
      />

      <button
        onClick={addLecture}
        className="bg-indigo-600 text-white px-3 py-1 rounded"
      >
        Add Lecture
      </button>
    </div>
  );
};

export default AddLecture;
