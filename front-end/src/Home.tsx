import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

interface Student {
  id: number;
  name: string;
  course: string;
  email: string;
  phone: string;
}

function Home() {
  const [students, setStudents] = useState<Student[]>([]);

  useEffect(() => {
    axios
      .get<Student[]>("http://localhost:8800/student")
      .then(res => setStudents(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleDelete = (id: number) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;

    axios
      .delete(`http://localhost:8800/delete/${id}`)
      .then(() => {
        setStudents(prev =>
          prev.filter(student => student.id !== id)
        );
      })
      .catch(err => console.error(err));
  };

  return (
    <div>
      <h1>Student List</h1>

      <Link to="/create">Add +</Link>

      <table border={1} cellPadding={10}>
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Course</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {students.map(student => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.course}</td>
              <td>{student.email}</td>
              <td>{student.phone}</td>
              <td>
                <Link to={`/read/${student.id}`}>
                  <button>Read</button>
                </Link>

                <Link to={`/update/${student.id}`}>
                  <button>Update</button>
                </Link>

                <button
                  onClick={() => handleDelete(student.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Home;
