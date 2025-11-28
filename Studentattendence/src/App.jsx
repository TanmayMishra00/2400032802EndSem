import React, { useReducer } from "react";
import AttendanceTable from "./Components/AttendanceTable";

const initialStudents = [
  { id: 1, name: "Om", status: "none" },
  { id: 2, name: "Rahul", status: "none" },
  { id: 3, name: "Priya", status: "none" },
  { id: 4, name: "Aman", status: "none" },
];

function reducer(state, action) {
  switch (action.type) {
    case "MARK_PRESENT":
      return state.map((s) =>
        s.id === action.payload.id ? { ...s, status: "present" } : s
      );

    case "MARK_ABSENT":
      return state.map((s) =>
        s.id === action.payload.id ? { ...s, status: "absent" } : s
      );

    case "RESET":
      return state.map((s) => ({ ...s, status: "none" }));

    default:
      return state;
  }
}

export default function App() {
  const [students, dispatch] = useReducer(reducer, initialStudents);

  return (
    <div className="app-container">
      <h1>Student Attendance Tracking</h1>

      <AttendanceTable students={students} dispatch={dispatch} />

      <p style={{ textAlign: "right", marginTop: "10px" }}>
        Total: {students.length} | Present:{" "}
        {students.filter((s) => s.status === "present").length} | Absent:{" "}
        {students.filter((s) => s.status === "absent").length}
      </p>
    </div>
  );
}
