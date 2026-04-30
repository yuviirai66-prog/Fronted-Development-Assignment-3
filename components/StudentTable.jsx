// src/components/StudentTable.jsx
import StudentRow from './StudentRow';
import './StudentTable.css';

function StudentTable({ students, onUpdateScore }) {
  return (
    <div className="table-container">
      <h2 className="table-title">📋 Student Records</h2>
      <table className="student-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Student Name</th>
            <th>Score</th>
            <th>Status</th>
            <th>Update Score</th>
          </tr>
        </thead>
        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan="5" className="empty-message">
                No students added yet. Use the form above to add!
              </td>
            </tr>
          ) : (
            students.map((student, index) => (
              <StudentRow
                key={student.id}
                student={student}
                index={index + 1}
                onUpdateScore={onUpdateScore}
              />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;