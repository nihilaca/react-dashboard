import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";


const EditEmployee = () => {
    const [employeeName, setEmployeeName] = useState("");  // State -- store and update the employee name entered by the user
    const [Designation, setDesignation] = useState("");
    const [DateofJoining, setDateofJoining] = useState("");
    const [Salary, setSalary] = useState("");
    const [Contact, setContact] = useState("");

    const [dept_id, setDept_id] = useState("");

    const [departments, setDepartments] = useState([]);

    const { id } = useParams();

    const navigate = useNavigate();

    useEffect(() => {
        const fetchEmployee = async () => {
            try {

                const empRes = await axios.get(`https://emsapi-backend.onrender.com/api/employees/${id}/`);   // API call to get employeee details by id

                const deptRes = await axios.get("https://emsapi-backend.onrender.com/api/departments/");

                setEmployeeName(empRes.data.Emp_name);
                setDesignation(empRes.data.Designation);
                setDateofJoining(empRes.data.DateofJoining);
                setSalary(empRes.data.Salary);
                setContact(empRes.data.Contact);
                setDept_id(empRes.data.Dept_id);
                setDepartments(deptRes.data);


            } catch (error) {
                alert("Error fetching employee details");
            }
        };

        fetchEmployee();
    }, [id]);

    const handleUpdate = async (e) => {       // Function handle form 
        e.preventDefault();

        try {

            const token = localStorage.getItem("token") // Get token from localstorage for authentication

            const today = new Date().toISOString().split("T")[0];  // Get today's date

            await axios.put(
                `https://emsapi-backend.onrender.com/api/employees/${id}/`,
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


            alert("Employee updated successfully")

            navigate("/dashboard");

        }
        catch (error) {
            alert("Error updating employee")
            //alert(error)
            alert(JSON.stringify(error.response.data));
        }

    };
    return (
        <div class="container mt-5">
            <div class="row justify-content-center">
                <div class="col-md-6">

                    <div class="card shadow p-4 rounded-4">
                        <h3 class="text-center mb-4">Edit Employee</h3>


                        <form onSubmit={handleUpdate}>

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
                                <input type="number"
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
                                    required >

                                    <option value="">Select Department</option>

                                    {/*Loop through departments*/}
                                    {departments.map((department) => (
                                        <option key={department.Dept_id} value={department.Dept_id}>
                                            {department.Dept_name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <button type="submit" class="btn btn-success w-100 fw-bold">✏️ Update Employee</button>

                            <div class="text-center mt-3">
                                <button
                                    type="button"
                                    class="btn btn-secondary w-100"
                                    onClick={() => navigate("/dashboard")}> ⬅ Back to Dashboard</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}


export default EditEmployee;