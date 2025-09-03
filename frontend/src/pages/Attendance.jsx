import { useState, useEffect } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

const Attendance = () => {
  const [records, setRecords] = useState([]);
  const [studentId, setStudentId] = useState("");
  const [subject, setSubject] = useState("");
  const [status, setStatus] = useState("present");

  const role = localStorage.getItem("role");

  useEffect(() => {
    fetchAttendance();
  }, []);

  const fetchAttendance = async () => {
    try {
      const res = await API.get("/attendance");
      setRecords(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleMark = async (e) => {
    e.preventDefault();
    try {
      await API.post("/attendance", { studentId, subject, status });
      setStudentId("");
      setSubject("");
      setStatus("present");
      fetchAttendance();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to mark attendance");
    }
  };

  return (
    <div className="container">
      <Navbar />
      <h2>Attendance</h2>

      {role === "teacher" ? (
        <form onSubmit={handleMark}>
          <input placeholder="Student ID" value={studentId} onChange={e => setStudentId(e.target.value)} required />
          <input placeholder="Subject" value={subject} onChange={e => setSubject(e.target.value)} required />
          <select value={status} onChange={e => setStatus(e.target.value)}>
            <option value="present">Present</option>
            <option value="absent">Absent</option>
          </select>
          <button type="submit">Mark Attendance</button>
        </form>
      ) : null}

      <ul>
        {records.map(r => (
          <li key={r._id}>
            {r.student?.name} - {r.subject} - {r.status} ({new Date(r.date).toLocaleDateString()})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Attendance;