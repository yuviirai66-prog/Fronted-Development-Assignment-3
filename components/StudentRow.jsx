// src/components/StudentRow.jsx - Reusable component for each student
import { useState } from 'react';

function StudentRow({ student, index, onUpdateScore }) {
  const [editScore, setEditScore] = useState(student.score);
  
  const isPass = student.score >= 40;
  const statusClass = isPass ? 'status-pass' : 'status-fail';
  const statusText = isPass ? '✅ Pass' : '❌ Fail';

  const handleUpdate = () => {
    onUpdateScore(student.id, editScore);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleUpdate();
    }
  };

  return (
    <tr>
      <td>{index}</td>
      <td className="student-name">{student.name}</td>
      <td className="score-value">{student.score}</td>
      <td>
        <span className={`status-badge ${statusClass}`}>
          {statusText}
        </span>
      </td>
      <td className="update-cell">
        <div className="update-wrapper">
          <input
            type="number"
            className="score-input"
            value={editScore}
            onChange={(e) => setEditScore(e.target.value)}
            onKeyPress={handleKeyPress}
            min="0"
            max="100"
            step="1"
          />
          <button className="update-btn" onClick={handleUpdate}>
            Update
          </button>
        </div>
      </td>
    </tr>
  );
}

export default StudentRow;