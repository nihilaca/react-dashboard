import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


const AddEmployee = () => {
    const [employeeName, setEmployeeName] = useState("");  // State -- store and update the employee name entered by the user
    const [Designation, setDesignation] = useState("");
    const [DateofJoining, setDateofJoining] = useState("");
    const [Salary, setSalary] = useState("");
    const [Contact, setContact] = useState("");

    const [dept_id, setDept_id] = useState("");

    const [departments, setDepartments] = useState([]);

    const navigate = useNavigate();

    useEffect(() => {
        const fetchDepartments = async () => {
            try {
                const response = await axios.get("https://emsapi-backend.onrender.com/api/departments/");
                setDepartments(response.data);
            } catch (error) {
                alert("Error fetching departments");
            }
        };

        fetchDepartments();
    }, []);

    const handleSubmission = async (e) => {       // Function handle form 
        e.preventDefault();

        try {

            const token = localStorage.getItem("token") // Get token from localstorage for authentication

            const today = new Date().toISOString().split("T")[0];  // Get today's date

            await axios.post(
                "https://emsapi-backend.onrender.com/api/employees/",
                {
                    Emp_name: employeeName,
                    Designation: Designation,
                    DateofJoining: today,
                    Salary: Salary,
                    Contact: Contact,
                    Dept_id: dept_id
                },
                {
                    headers: { Authorization: `Token ${token}` },

                }
            );


            alert("Employee added successfully")

            navigate("/dashboard");

        }
        catch (error) {
            alert("Error adding employee")
            //alert(error)
            alert(JSON.stringify(error.response.data));
        }
    };
    return (
        <div class="container mt-5">
            <div class="row justify-content-center">
                <div class="col-md-6">
                    <div class="card shadow p-4 rounded-4">
                        <h3 class="text-center mb-4">Add Employee</h3>

                        <form onSubmit={handleSubmission}>

                            <div class="mb-3">
                                <label class="form-label">Employee Name</label>
                                <input
                                    type="text"
                                    class="form-control"
                                    value={employeeName}
                                    onChange={(e) => setEmployeeName(e.target.value)}
                                    required />
                            </div>

                            <div class="mb-3">
                                <label class="form-label">Designation</label>
                                <input
                                    type="text"
                                    class="form-control"
                                    value={Designation}
                                    onChange={(e) => setDesignation(e.target.value)}
                                    required />
                            </div>


                            <div class="mb-3">
                                <label class="form-label">Salary</label>
                                <input
                                    type="number"
                                    class="form-control"
                                    value={Salary}
                                    onChange={(e) => setSalary(e.target.value)}
                                    required />
                            </div>

                            <div class="mb-3">
                                <label class="form-label">Contact</label>
                                <input
                                    type="number"
                                    class="form-control"
                                    value={Contact}
                                    onChange={(e) => setContact(e.target.value)}
                                    required />
                            </div>

                            {/* Department dropdown*/}
                            <div class="mb-3">
                                <label class="form-label">Department</label>
                                <select
                                    class="form-select"
                                    value={dept_id}
                                    onChange={(e) => setDept_id(e.target.value)}
                                    required>

                                    <option value="">Select Department</option>

                                    {/*Loop through departments*/}
                                    {departments.map((department) => (
                                        <option key={department.Dept_id} value={department.Dept_id}>
                                            {department.Dept_name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <button type="submit" class="btn btn-dark w-100 fw-bold"> ➕  Add Employee</button>

                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}


export default AddEmployee;