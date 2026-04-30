// src/App.jsx - Parent component (stores state)
import { useState } from 'react';
import Header from './components/Header';
import StudentTable from './components/StudentTable';
import AddStudentForm from './components/AddStudentForm';
import './App.css';

// Initial student data
const initialStudents = [
  { id: 1, name: 'Emma Johnson', score: 85 },
  { id: 2, name: 'Liam Smith', score: 42 },
  { id: 3, name: 'Sophia Garcia', score: 38 },
  { id: 4, name: 'Noah Williams', score: 67 },
];

function App() {
  const [students, setStudents] = useState(initialStudents);

  // Update score for a specific student
  const updateScore = (id, newScore) => {
    // Ensure score is a number between 0 and 100
    let scoreValue = Number(newScore);
    if (isNaN(scoreValue)) scoreValue = 0;
    scoreValue = Math.min(100, Math.max(0, scoreValue));
    
    setStudents(prevStudents =>
      prevStudents.map(student =>
        student.id === id ? { ...student, score: scoreValue } : student
      )
    );
  };

  // Add new student
  const addStudent = (name, score) => {
    const newId = students.length > 0 ? Math.max(...students.map(s => s.id)) + 1 : 1;
    const newStudent = {
      id: newId,
      name: name.trim(),
      score: Number(score)
    };
    setStudents([...students, newStudent]);
  };

  return (
    <div className="app-container">
      <Header />
      <div className="content-wrapper">
        <AddStudentForm onAddStudent={addStudent} />
        <StudentTable students={students} onUpdateScore={updateScore} />
      </div>
    </div>
  );
}

export default App;