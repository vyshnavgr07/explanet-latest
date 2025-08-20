import React, { useState } from "react";
import Input from "../../../components/form/input/InputField";


const AddFaculties = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "",
    specialization: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Faculty Data:", formData);
    // Later: send to backend API using fetch or Axios
  };

  return (
    <div className="w-full mx-auto p-6 bg-white shadow rounded-lg">
     

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name */}
        <div>
          <label className="block font-medium mb-1">Name</label>
          <Input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter faculty name"
      
          />
        </div>

        {/* Email */}
        <div>
          <label className="block font-medium mb-1">Email</label>
          <Input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter email"
        
      
          />
        </div>

        {/* Department */}
        <div>
          <label className="block font-medium mb-1">Department</label>
          <Input
            type="text"
            name="department"
            value={formData.department}
            onChange={handleChange}
            placeholder="Enter department"
       
          />
        </div>

        {/* Specialization */}
        <div>
          <label className="block font-medium mb-1">Specialization</label>
          <Input
            type="text"
            name="specialization"
            value={formData.specialization}
            onChange={handleChange}
            placeholder="Enter specialization"
      
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Add Faculty
        </button>
      </form>
    </div>
  );
};

export default AddFaculties;
