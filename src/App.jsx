import { useState, useEffect } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import SearchBar from "./components/SearchBar";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
 const [search, setSearch] = useState("");
const [darkMode, setDarkMode] = useState(false);
const [courseFilter, setCourseFilter] = useState("All");
  // Load data from localStorage
  useEffect(() => {
    const savedStudents = JSON.parse(localStorage.getItem("students"));

    if (savedStudents) {
      setStudents(savedStudents);
    }
  }, []);

  // Save data to localStorage
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  // Add Student
 const addStudent = (student) => {
  setStudents([...students, student]);
  toast.success("Student Added Successfully!");
};

  // Delete Student
  const deleteStudent = (id) => {
  setStudents(students.filter((student) => student.id !== id));
  toast.error("Student Deleted Successfully!");
};

  // Edit Student
  const editStudent = (student) => {
    const newName = prompt("Enter new name", student.name);
    const newCourse = prompt("Enter new course", student.course);

    if (!newName || !newCourse) return;

    const updatedStudents = students.map((s) =>
      s.id === student.id
        ? { ...s, name: newName, course: newCourse }
        : s
    );

    setStudents(updatedStudents);
    toast.info("Student Updated Successfully!");
  };

  // Search Students
 const filteredStudents = students.filter((student) => {
  const matchesSearch = student.name
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchesCourse =
    courseFilter === "All" ||
    student.course === courseFilter;

  return matchesSearch && matchesCourse;
});

  // Sort A-Z
  const sortStudentsAZ = () => {
    const sorted = [...students].sort((a, b) =>
      a.name.localeCompare(b.name)
    );

    setStudents(sorted);
  };

  // Sort Z-A
  const sortStudentsZA = () => {
    const sorted = [...students].sort((a, b) =>
      b.name.localeCompare(a.name)
    );

    setStudents(sorted);
  };

  return (
    <div className={`container ${darkMode ? "dark" : ""}`}>
      <h1>Student Management System</h1>

      {/* Dark Mode Button */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="dark-btn"
      >
        {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>

      {/* Sort Buttons */}
      <button onClick={sortStudentsAZ} className="sort-btn">
        🔤 Sort A-Z
      </button>

      {/* Dashboard */}
      <div className="dashboard">
        <div className="dashboard-card">
          <h3>Total Students</h3>
          <p>{students.length}</p>
        </div>
      </div>

      <SearchBar
  search={search}
  setSearch={setSearch}
/>

<select
  value={courseFilter}
  onChange={(e) => setCourseFilter(e.target.value)}
>
  <option value="All">All Courses</option>
  <option value="React">React</option>
  <option value="Java">Java</option>
  <option value="Python">Python</option>
  <option value="MERN">MERN</option>
</select>

<StudentForm addStudent={addStudent} />


      {/* Student List */}
      <StudentList
        students={filteredStudents}
        deleteStudent={deleteStudent}
        editStudent={editStudent}
      />
      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
}

export default App;