import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

interface Student {
  id: number;
  name: string;
  course: string;
  email: string;
  phone: string;
}

function Read() {
  const { id } = useParams<{ id: string }>();
  const [student, setStudent] = useState<Student | null>(null);

  useEffect(() => {
    if (!id) return;

    axios
      .get(`http://localhost:8800/read/${id}`)
      .then(res => {
        setStudent(res.data);
      })
      .catch(err => console.error(err));
  }, [id]);

  if (!student) {
    return <p>Loading...</p>;
  }

  return (
    <div>
      <h1>Student Details</h1>

      <div>
        <strong>Name:</strong> {student.name}
      </div>

      <div>
        <strong>Course:</strong> {student.course}
      </div>

      <div>
        <strong>Email:</strong> {student.email}
      </div>

      <div>
        <strong>Phone No:</strong> {student.phone}
      </div>

      <div>
        <Link to="/">
            <button>Back</button>
        </Link>
        <Link to={`/update/${student.id}`}>
          <button>Update</button>
        </Link>
      </div>
    </div>
  );
}

export default Read;
