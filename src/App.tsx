import { useState } from "react";

interface Attendance {
  id: number;
  name: string;
  status: string;
  date: string;
}

export default function App() {
  const [attendances, setAttendances] = useState<Attendance[]>([]);
  const [name, setName] = useState("");
  const [status, setStatus] = useState("Present");
  const [date, setDate] = useState("");
  const [editId, setEditId] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editId !== null) {
      setAttendances(
        attendances.map((item) =>
          item.id === editId ? { ...item, name, status, date } : item
        )
      );
      setEditId(null);
    } else {
      const newAttendance: Attendance = {
        id: Date.now(),
        name,
        status,
        date,
      };
      setAttendances([...attendances, newAttendance]);
    }

    setName("");
    setStatus("Present");
    setDate("");
  };

  const handleEdit = (id: number) => {
    const record = attendances.find((item) => item.id === id);
    if (!record) return;

    setName(record.name);
    setStatus(record.status);
    setDate(record.date);
    setEditId(id);
  };

  const handleDelete = (id: number) => {
    setAttendances(attendances.filter((item) => item.id !== id));
  };

  return (
    <div style={{ 
      padding: "40px 20px", 
      maxWidth: "700px", 
      margin: "auto",
      backgroundColor: "white",
      borderRadius: "12px",
      boxShadow: "0 10px 40px rgba(0, 0, 0, 0.1)"
    }}>
      <h1 style={{ textAlign: "center", color: "#667eea", marginTop: 0 }}>Attendance List</h1>

      <form onSubmit={handleSubmit} style={{ marginBottom: "30px", display: "grid", gap: "12px" }}>
        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          style={{ marginRight: "10px" }}
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          style={{ marginRight: "10px" }}
        >
          <option>Present</option>
          <option>Absent</option>
        </select>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
          style={{ marginRight: "10px" }}
        />

        <button type="submit">{editId ? "Update" : "Add"}</button>
      </form>

      <table border={1} width="100%" cellPadding={12} style={{ 
        borderCollapse: "collapse",
        marginTop: "20px",
        borderColor: "#e0e0e0"
      }}>
        <thead>
          <tr style={{ backgroundColor: "#667eea", color: "white" }}>
            <th style={{ textAlign: "left", padding: "12px" }}>Name</th>
            <th style={{ textAlign: "left", padding: "12px" }}>Status</th>
            <th style={{ textAlign: "left", padding: "12px" }}>Date</th>
            <th style={{ textAlign: "center", padding: "12px" }}>Actions</th>
          </tr>
        </thead>

        <tbody>
          {attendances.map((item) => (
            <tr key={item.id} style={{ borderBottom: "1px solid #e0e0e0", backgroundColor: item.status === "Present" ? "#f0f9ff" : "#fff5f5" }}>
              <td style={{ padding: "12px" }}>{item.name}</td>
              <td style={{ padding: "12px" }}>
                <span style={{
                  padding: "4px 12px",
                  borderRadius: "20px",
                  backgroundColor: item.status === "Present" ? "#d4edda" : "#f8d7da",
                  color: item.status === "Present" ? "#155724" : "#721c24",
                  fontWeight: "500",
                  fontSize: "0.9em"
                }}>
                  {item.status}
                </span>
              </td>
              <td style={{ padding: "12px" }}>{item.date}</td>
              <td style={{ padding: "12px", textAlign: "center", display: "flex", gap: "8px", justifyContent: "center" }}>
                <button onClick={() => handleEdit(item.id)} style={{ fontSize: "0.85em", padding: "6px 12px" }}>Edit</button>
                <button
                  onClick={() => handleDelete(item.id)}
                  style={{ fontSize: "0.85em", padding: "6px 12px", background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)" }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {attendances.length === 0 && (
            <tr>
              <td colSpan={4} style={{ textAlign: "center", padding: "40px 20px", color: "#999" }}>
                No Records
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
