function StudentList({ students, deleteStudent, editStudent }) {
  if (students.length === 0) {
    return <h3>No Students Found</h3>;
  }

  return (
    <div className="student-list">
      {students.map((student) => (
        <div key={student.id} className="student-card">
  <p><strong>ID:</strong> {student.id}</p>
  <h3>{student.name}</h3>
  <p>{student.course}</p>
          <button onClick={() => editStudent(student)}>
            Edit
          </button>

          <button
            onClick={() => deleteStudent(student.id)}
            style={{ marginLeft: "10px" }}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default StudentList;