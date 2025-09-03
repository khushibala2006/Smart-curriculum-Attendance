import { useState, useEffect } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

const Curriculum = () => {
  const [curriculums, setCurriculums] = useState([]);
  const [subject, setSubject] = useState("");
  const [topics, setTopics] = useState("");

  const role = localStorage.getItem("role");

  useEffect(() => { fetchCurriculum(); }, []);

  const fetchCurriculum = async () => {
    try { const res = await API.get("/curriculum"); setCurriculums(res.data); } 
    catch (err) { console.log(err); }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await API.post("/curriculum", { subject, topics: topics.split(",") });
      setSubject(""); setTopics(""); fetchCurriculum();
    } catch (err) { alert(err.response?.data?.message || "Failed to add curriculum"); }
  };

  return (
    <div>
      <Navbar />
      <div className="container">
        <h2>Curriculum</h2>
        {(role==="teacher"||role==="admin") &&
          <form onSubmit={handleAdd}>
            <input placeholder="Subject" value={subject} onChange={e => setSubject(e.target.value)} required />
            <input placeholder="Topics (comma separated)" value={topics} onChange={e => setTopics(e.target.value)} required />
            <button type="submit">Add Curriculum</button>
          </form>
        }
        <ul>
          {curriculums.map(c => (
            <li key={c._id}><strong>{c.subject}</strong>: {c.topics.join(", ")}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Curriculum;