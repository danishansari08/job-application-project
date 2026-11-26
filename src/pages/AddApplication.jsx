import { useState } from "react";
import { PlusCircle } from "lucide-react";

function AddApplication({ addApplication }) {
  const [formData, setFormData] = useState({
    company: "",
    role: "",
    status: "Applied",
    date: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!formData.company.trim() || !formData.role.trim()) {
      alert("Please enter company name and job role.");
      return;
    }

    addApplication({
      ...formData,
      date: formData.date || new Date().toLocaleDateString("en-GB"),
    });

    setFormData({
      company: "",
      role: "",
      status: "Applied",
      date: "",
    });
  }

  return (
    <div className="page-container">
      <div className="form-container">
        <div className="form-heading">
          <PlusCircle size={30} />
          <div>
            <h1>Add New Job Application</h1>
            <p>Fill in the details to track your application.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Company Name</label>

              <input
                type="text"
                name="company"
                placeholder="Enter company name"
                value={formData.company}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Job Role</label>

              <input
                type="text"
                name="role"
                placeholder="Enter job role"
                value={formData.role}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Application Date</label>

              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Status</label>

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Selected">Selected</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="primary-btn">
              <PlusCircle size={18} />
              Save Application
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddApplication;