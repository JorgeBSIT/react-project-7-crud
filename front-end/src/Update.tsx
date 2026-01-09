import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'

interface Student {
  id: number;
  name: string;
  course: string;
  email: string;
  phone: string;
}

function Update() {
    const navigate = useNavigate();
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

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setStudent(prev =>
            prev ? { ...prev, [e.target.name]: e.target.value } : prev
        );
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        axios
        .put(`http://localhost:8800/update/${id}`, student)
        .then(() => {
            navigate("/");
        })
        .catch(err => console.error(err));
    };

    if (!student) {
        return <p>Loading...</p>;
    }

    return (
        <>
        <div>
            <h1>Update Student</h1>

            <form onSubmit={handleSubmit}>
                <div>
                <label>Name</label>
                </div>
                <div>
                    <input
                    type="text"
                    name="name"
                    value={student.name}
                    onChange={handleChange}
                    required
                />
                </div>

                <div>
                <label>Course</label>
                </div>
                <div>
                    <input
                    type="text"
                    name="course"
                    value={student.course}
                    onChange={handleChange}
                    required
                />
                </div>

                <div>
                <label>Email</label>
                </div>
                <div>
                    <input
                    type="email"
                    name="email"
                    value={student.email}
                    onChange={handleChange}
                    required
                />
                </div>

                <div>
                <label>Phone No.</label>
                </div>
                <div>
                    <input
                    type="text"
                    name="phone"
                    value={student.phone}
                    onChange={handleChange}
                    required
                />
                </div>

                <div>
                    <button type="button" onClick={() => navigate("/")}>
                        Back
                    </button>

                    <button type="submit">
                        Submit
                    </button>
                </div>
            </form>
        </div>
        </>
    )
}

export default Update