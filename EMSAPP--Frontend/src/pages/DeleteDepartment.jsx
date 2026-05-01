import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const DeleteDepartment = () => {

    const { id } = useParams(); // Get department ID from URL
    const navigate = useNavigate();

    const [departmentName, setDepartmentName] = useState("");

    useEffect(() => {
        const fetchDepartment = async () => {
            try {
                const deptRes = await axios.get(`https://emsapi-backend.onrender.com/api/departments/${id}/`);
                setDepartmentName(deptRes.data.Dept_name);
            } catch (error) {
                console.error(error);
                alert("Error fetching department details");
            }
        };

        fetchDepartment();
    }, [id]);

    const handleDelete = async (e) => {
        e.preventDefault();

        try {
            const token = localStorage.getItem("token");

            if (!token) {
                alert("Please login first");
                return;
            }

            await axios.delete(
                `https://emsapi-backend.onrender.com/api/departments/${id}/`,
                {
                    headers: { Authorization: `Token ${token}` }
                }
            );

            alert("Department deleted successfully");
            navigate("/dashboard");

        } catch (error) {
            alert("Error deleting department");
            console.error(error);
        }
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card shadow p-4 rounded-4 text-center">
                        <h3 className="mb-3 text-danger">Delete Department</h3>

                        {/* Confirmation message */}
                        <p className="mb-4">
                            Are you sure you want to delete the department <br />
                            <strong>{departmentName}</strong>?
                        </p>

                        <div className="d-flex gap-3 justify-content-center">
                            <button
                                className="btn btn-danger w-50 fw-bold"
                                onClick={handleDelete}
                            >
                                🗑 Yes, Delete
                            </button>

                            <button
                                className="btn btn-secondary w-50"
                                onClick={() => navigate("/dashboard")}
                            >
                                Cancel
                            </button>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default DeleteDepartment;
