import React, { useState, useEffect } from "react";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import "./App.css";
import * as XLSX from "xlsx";

function App() {
  const [students, setStudents] = useState(() => {
    const data = localStorage.getItem("students");
    return data ? JSON.parse(data) : [];
  });

  const [editStudent, setEditStudent] = useState(null);

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const addStudent = (student) => {
    const newStudent = {
      ...student,
      id: Date.now(),
    };

    setStudents((prev) => [...prev, newStudent]);
  };

  const updateStudent = (student) => {
    setStudents((prev) => prev.map((s) => (s.id === student.id ? student : s)));
    setEditStudent(null);
  };

  const deleteStudent = (id) => {
    if (window.confirm("Delete this student?")) {
      setStudents((prev) => prev.filter((s) => s.id !== id));
    }
  };

  const downloadExcel = () => {
    const exportData = students.map(({ id, ...rest }) => rest);

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, "Students");

    XLSX.writeFile(workbook, "students.xlsx");
  };
  return (
    <div className="app">
      <div className="container">
        <h1>Student Management</h1>

        <StudentForm
          addStudent={addStudent}
          editStudent={editStudent}
          updateStudent={updateStudent}
        />

        <div className="excel-btn">
          <button onClick={downloadExcel}>Download Excel</button>
        </div>

        <StudentTable
          students={students}
          setEditStudent={setEditStudent}
          deleteStudent={deleteStudent}
        />
      </div>
    </div>
  );
}

export default App;
