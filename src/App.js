import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import React, { useState, useEffect } from "react";
import "./App.css";


function App() {

  const [students, setStudents] = useState([]);
  const [editStudent, setEditStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

  setTimeout(() => {
    setLoading(false);
  }, 1000);

}, []);

  const addStudent = (student) => {
    setStudents([...students, { ...student, id: Date.now() }]);
  };

  const updateStudent = (student) => {
    setStudents(
      students.map((s) => (s.id === student.id ? student : s))
    );
    setEditStudent(null);
  };

  const deleteStudent = (id) => {
    if (window.confirm("Are you sure?")) {
      setStudents(students.filter((s) => s.id !== id));
    }
  };

  return (
    <div style={{ padding: "40px" }}>

      <h1>Students Table</h1>

      {loading ? (
       <h3>Loading Students...</h3>
      ) : (
       <>
         <StudentForm
           addStudent={addStudent}
          editStudent={editStudent}
          updateStudent={updateStudent}
       />

         <StudentTable
          students={students}
          setEditStudent={setEditStudent}
          deleteStudent={deleteStudent}
       />
       </>
      )}

    </div>
  );
}

export default App;