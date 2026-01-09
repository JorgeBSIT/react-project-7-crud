import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

interface CreateProps {
  name: string;
  course: string;
  email: string;
  phone: string;
}

function Create() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState<CreateProps>({
    name: "",
    course: "",
    email: "",
    phone: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    axios
      .post("http://localhost:8800/create", formData)
      .then(() => {
        navigate("/");
      })
      .catch(err => console.error(err));
  };

  return (
    <div>
      <h1>Create Student</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Name</label>
        </div>
        <div>
            <input
            type="text"
            name="name"
            value={formData.name}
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
            value={formData.course}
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
            value={formData.email}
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
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <Link to="/">Back</Link>
          <button type="submit">Submit</button>
        </div>
      </form>
    </div>
  );
}

export default Create;
