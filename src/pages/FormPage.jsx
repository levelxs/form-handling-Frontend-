import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function FormPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ name: "", email: "", mobile: "" });
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    const editData = JSON.parse(localStorage.getItem("editData"));
    if (editData) {
      setFormData(editData.data);
      setEditIndex(editData.index);
      localStorage.removeItem("editData");
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const records = JSON.parse(localStorage.getItem("records")) || [];

    if (editIndex !== null) {
      records[editIndex] = formData; // update existing
    } else {
      records.push(formData); // add new
    }

    localStorage.setItem("records", JSON.stringify(records));
    navigate("/data");
  };

  return (
    <div className="d-flex flex-column align-items-center justify-content-center min-vh-100">
      <div className="card p-4 shadow" style={{ width: "100%", maxWidth: "400px" }}>
        <h2 className="text-center mb-4">
          {editIndex !== null ? "Edit Record" : "Add New Record"}
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              type="text"
              name="name"
              placeholder="Name"
              className="form-control"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <input
              type="email"
              name="email"
              placeholder="Email"
              className="form-control"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <input
              type="tel"
              name="mobile"
              placeholder="Mobile Number"
              className="form-control"
              value={formData.mobile}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">
            {editIndex !== null ? "Update" : "Submit"}
          </button>

          <button
            type="button"
            className="btn btn-secondary w-100 mt-2"
            onClick={() => navigate("/data")}
          >
            View Records
          </button>
        </form>
      </div>
    </div>
  );
}

export default FormPage;
