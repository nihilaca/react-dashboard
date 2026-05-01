import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const DeleteEmployee = () => {

    const { id } = useParams(); // Get the employee ID from the URL parameter

    const navigate = useNavigate();

    const [employeeName, setEmployeeName] = useState("");

    useEffect(() => {
        const fetchEmployee = async () => {
            try {
                const empRes = await axios.get(`https://emsapi-backend.onrender.com/api/employees/${id}/`);

                setEmployeeName(empRes.data.Emp_name);
            }
            catch (error) {
                console.error(error);
                alert("Error fetching employee details");
            }
        };

        fetchEmployee();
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
                `https://emsapi-backend.onrender.com/api/employees/${id}/`,
                {
                    headers: { Authorization: `Token ${token}` }
                }
            );

            alert("Employee deleted successfully");

            navigate("/dashboard");
        }
        catch (error) {
            alert("Error deleting employee");
            alert(JSON.stringify(error.response.data));
        }

    };

    return (
        <div class="container mt-5">
            <div class="row justify-content-center">
                <div class="col-md-6">
                    <div class="card shadow p-4 rounded-4 text-center">
                        <h3 class="mb-3 text-danger">Delete Employee</h3>

                        {/*Confirmation message */}
                        <p class="mb-4">
                            Are you sure you want to delete <br />
                            <strong>{employeeName}</strong>?
                        </p>

                        <div class="d-flex gap-3 justify-content-center">
                            <button
                                class="btn btn-danger w-50 fw-bold"
                                onClick={handleDelete}>
                                🗑 Yes, Delete
                            </button>

                            <button
                                class="btn btn-secondary w-50"
                                onClick={() => navigate("/dashboard")}>
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

}


export default DeleteEmployee;