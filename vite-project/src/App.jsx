import React, { useReducer } from "react";
import "./App.css";

const initialStudents = [
  { id: 1, name: "Yasaswi" },
  { id: 2, name: "Rohith" },
  { id: 3, name: "Charan" },
  { id: 4, name: "Ravi" },
];

const initialState = initialStudents.map((student) => ({
  ...student,
  status: "Not Marked", 
}));

function attendanceReducer(state, action) {
  switch (action.type) {
    case "MARK_PRESENT":
      return state.map((student) =>
        student.id === action.payload.id
          ? { ...student, status: "Present" }
          : student
      );

    case "MARK_ABSENT":
      return state.map((student) =>
        student.id === action.payload.id
          ? { ...student, status: "Absent" }
          : student
      );

    case "RESET":
      return initialState;

    default:
      return state;
  }
}

function App() {
  const [students, dispatch] = useReducer(attendanceReducer, initialState);

  return (
    <div className="app">
      <h1>Student Attendance Tracker</h1>

      <button
        className="reset-btn"
        onClick={() => dispatch({ type: "RESET" })}
      >
        Reset Attendance
      </button>

      <table className="attendance-table">
        <thead>
          <tr>
            <th>Roll No.</th>
            <th>Name</th>
            <th>Attendance Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td
                className={
                  student.status === "Present"
                    ? "status-present"
                    : student.status === "Absent"
                    ? "status-absent"
                    : "status-not-marked"
                }
              >
                {student.status}
              </td>
              <td>
                <button
                  className="present-btn"
                  onClick={() =>
                    dispatch({ type: "MARK_PRESENT", payload: { id: student.id } })
                  }
                >
                  Present
                </button>
                <button
                  className="absent-btn"
                  onClick={() =>
                    dispatch({ type: "MARK_ABSENT", payload: { id: student.id } })
                  }
                >
                  Absent
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
