import React from "react";

function AttendanceTable({ students, dispatch }) {
  return (
    <>
      <button
        className="reset-btn"
        onClick={() => dispatch({ type: "RESET" })}
      >
        Reset All
      </button>

      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Student</th>
            <th>Status</th>
            <th>Mark</th>
          </tr>
        </thead>

        <tbody>
          {students.map((s, index) => (
            <tr key={s.id}>
              <td>{index + 1}</td>
              <td>{s.name}</td>
              <td>
                <span
                  className={`status ${
                    s.status === "present"
                      ? "present"
                      : s.status === "absent"
                      ? "absent"
                      : "not-marked"
                  }`}
                >
                  {s.status === "present"
                    ? "Present"
                    : s.status === "absent"
                    ? "Absent"
                    : "Not Marked"}
                </span>
              </td>

              <td>
                <button
                  className="btn-present"
                  onClick={() =>
                    dispatch({ type: "MARK_PRESENT", payload: { id: s.id } })
                  }
                >
                  Present
                </button>

                <button
                  className="btn-absent"
                  onClick={() =>
                    dispatch({ type: "MARK_ABSENT", payload: { id: s.id } })
                  }
                >
                  Absent
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default AttendanceTable;
