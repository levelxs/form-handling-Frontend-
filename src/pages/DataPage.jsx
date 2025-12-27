import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function DataPage() {
  const navigate = useNavigate();
  const [records, setRecords] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("records")) || [];
    setRecords(data);
  }, []);

  const deleteRecord = (index) => {
    const newData = records.filter((_, i) => i !== index);
    setRecords(newData);
    localStorage.setItem("records", JSON.stringify(newData));
  };

  const editRecord = (index) => {
    localStorage.setItem("editData", JSON.stringify({ index, data: records[index] }));
    navigate("/");
  };

  return (
    <div className="d-flex flex-column align-items-center justify-content-center min-vh-100">
      <h2 className="mb-4">Submitted Data</h2>

      <div className="table-responsive">
        <table className="table table-bordered table-hover text-center">
          <thead className="table-dark">
            <tr>
                <th>sr</th>
              <th>Name</th>
              <th>Email</th>
              <th>Mobile</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {records.map((item, index) => (
              <tr key={index}>
                <td>{index}</td>
                <td>{item.name}</td>
                <td>{item.email}</td>
                <td>{item.mobile}</td>
                <td>
                  <button
                    className="btn btn-sm btn-primary me-2"
                    onClick={() => editRecord(index)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => deleteRecord(index)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button className="btn btn-secondary mt-3" onClick={() => navigate("/")}>
        Back to Form
      </button>
    </div>
  );
}

export default DataPage;
