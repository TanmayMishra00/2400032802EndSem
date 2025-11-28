const { useReducer } = React;

// --------- Initial Data ----------
const initialStudents = [
  { id: 1, name: "Om", status: "none" }, // none | present | absent
  { id: 2, name: "Rahul", status: "none" },
  { id: 3, name: "Priya", status: "none" },
  { id: 4, name: "Aman", status: "none" },
];

// --------- Reducer Function ----------
function attendanceReducer(state, action) {
  switch (action.type) {
    case "MARK_PRESENT":
      return state.map((student) =>
        student.id === action.payload.id
          ? { ...student, status: "present" }
          : student
      );

    case "MARK_ABSENT":
      return state.map((student) =>
        student.id === action.payload.id
          ? { ...student, status: "absent" }
          : student
      );

    case "RESET":
      return state.map((student) => ({ ...student, status: "none" }));

    default:
      return state;
  }
}

// --------- App Component ----------
function App() {
  const [students, dispatch] = useReducer(
    attendanceReducer,
    initialStudents
  );

  const total = students.length;
  const presentCount = students.filter((s) => s.status === "present").length;
  const absentCount = students.filter((s) => s.status === "absent").length;

  const getStatusClass = (status) => {
    if (status === "present") return "status-pill status-present";
    if (status === "absent") return "status-pill status-absent";
    return "status-pill status-none";
  };

  const getStatusLabel = (status) => {
    if (status === "present") return "Present";
    if (status === "absent") return "Absent";
    return "Not Marked";
  };

  return (
    <div className="app-container">
      <h1 className="app-title">Student Attendance Tracking</h1>
      <p className="app-subtitle">
        useReducer hook with actions: "MARK_PRESENT", "MARK_ABSENT", "RESET"
      </p>

      <div className="controls-row">
        <button
          className="btn-reset"
          onClick={() => dispatch({ type: "RESET" })}
        >
          Reset All
        </button>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Student Name</th>
              <th>Status</th>
              <th>Mark Attendance</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, index) => (
              <tr key={student.id}>
                <td>{index + 1}</td>
                <td>{student.name}</td>
                <td>
                  <span className={getStatusClass(student.status)}>
                    {getStatusLabel(student.status)}
                  </span>
                </td>
                <td>
                  <div className="actions-cell">
                    <button
                      className="btn btn-present"
                      onClick={() =>
                        dispatch({
                          type: "MARK_PRESENT",
                          payload: { id: student.id },
                        })
                      }
                    >
                      Mark Present
                    </button>
                    <button
                      className="btn btn-absent"
                      onClick={() =>
                        dispatch({
                          type: "MARK_ABSENT",
                          payload: { id: student.id },
                        })
                      }
                    >
                      Mark Absent
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="summary">
        Total: {total} | Present: {presentCount} | Absent: {absentCount}
      </div>
    </div>
  );
}

// --------- Render App ----------
const rootElement = document.getElementById("root");
const root = ReactDOM.createRoot(rootElement);
root.render(<App />);
