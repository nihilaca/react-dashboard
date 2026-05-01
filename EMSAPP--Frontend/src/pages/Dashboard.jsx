import { useState, useEffect } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const Dashboard = () => {    // Dashboard component to display user information after login
    const [employees, setEmployees] = useState([]);        // State to store the list of employees fetched from the backend
    const [departments, setDepartments] = useState([]);   // State to store the list of departments fetched from the backend
    //const [departments, setDepartments] = useState({});    // We are using an object to store departments with Dept_id as key for easy lookup when displaying employee details  

    const navigate = useNavigate();

    useEffect(() => {    // useEffect function will run once when the component loads to fetch employee and department data

        const token = localStorage.getItem("token");

        if (!token) {
            navigate("/");
            return;
        }

        const fetchData = async () => {
            try {
                const employeeResponse = await axios.get("https://emsapi-backend.onrender.com/api/employees/");    // Fetch employee data from backend API

                const departmentResponse = await axios.get("https://emsapi-backend.onrender.com/api/departments/");   // Fetch department data from backend API

                // Modify the department data to create a mapping of Dept_id to Dept_name for easy lookup
                // [{"Dept_id": 1, "Dept_name": "HR"}]] -> {1: "HR"}
                // const deptMapping = {};
                // departmentResponse.data.forEach((dept) => {
                //     deptMapping[dept.Dept_id] = dept.Dept_name;
                // });

                setEmployees(employeeResponse.data);       // Store the fetched employee data in state
                setDepartments(departmentResponse.data);  // Store the fetched department data in state
                //setDepartments(deptMapping);              // Store the department mapping in state
            }
            catch (error) {
                alert("Error fetching data");
            }
        };

        fetchData();
    }, [navigate]);



    const handleLogout = () => {    // Function to handle logout button click, it will clear the token from local storage and navigate to the login page
        localStorage.removeItem("token");
        navigate("/");
    };

    // UI Part of the Dashboard component
    return (
        <div class="container mt-4" style={{ minHeight: "100vh", overflowY: "auto" }}>

            <div class="text-center mb-4">
                <h2 class="fw-bold">Dashboard</h2>
            </div>

            {/* Employee Section */}
            <div class="card shadow p-4 mb-4 rounded-4 border-0">
                <div class="position-relative mb-4">
                    <h4 class="text-cente fw-semibold mb-0">Employees</h4>



                    <Link
                        to="/add-employee"
                        class="btn btn-dark btn-sm position-absolute end-0 top-50 translate-middle-y" >
                        + Add Employee
                    </Link>
                </div>


                <table class="table table-hover align-middle">
                    <thead class="bg-dark text-white">
                        <tr>
                            <th>#</th>
                            <th>Name</th>
                            <th>Designation</th>
                            <th>Department</th>
                            <th>Contact</th>
                            <th>Salary</th>
                            <th>DateofJoining</th>
                            <th>Action</th>

                        </tr>
                    </thead>

                    <tbody>
                        {employees.map((emp, index) => (    // Loop through the employees state and display each employee's name and department
                            <tr key={emp.Emp_id}>
                                {/* {emp.Emp_name} - {emp.Designation} - {emp.Dept_id} - {emp.Dept_name} - {emp.Salary} - {emp.DateofJoining} */}

                                <td>{index + 1}</td>
                                <td>{emp.Emp_name} </td>
                                <td>{emp.Designation}</td>
                                {/* <td>{departments[emp.Dept_id] || "Unknown Department"}</td> */}
                                <td>
                                    {departments.find((d) => d.Dept_id === emp.Dept_id)?.Dept_name || "Unknown Department"}
                                </td>

                                <td>{emp.Contact}</td>
                                <td>{Number(emp.Salary).toLocaleString()}</td>
                                <td>{emp.DateofJoining}</td>

                                <td class="d-flex gap-2 justify-content-center">
                                    {/* Link to edit employee details, this will navigate to the edit employee page with the employee's ID in the URL */}
                                    <Link to={`/edit-employee/${emp.Emp_id}`} class="btn btn-outline-primary btn-sm ">
                                        Edit
                                    </Link>

                                    {/* Link to delete employee, this will navigate to the delete employee page with the employee's ID in the URL */}
                                    <Link to={`/delete-employee/${emp.Emp_id}`} class="btn btn-outline-danger btn-sm">
                                        Delete
                                    </Link>
                                </td>

                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>



            {/* Department Section */}

            <div class="card shadow p-4 rounded-4 border-0">
                <div class="position-relative mb-4">
                    <h4 class="text-center fw-semibold mb-0">Departments</h4>



                    <Link
                        to="/add-department"
                        class="btn btn-dark btn-sm position-absolute end-0 top-50 translate-middle-y" >
                        + Add Department
                    </Link>
                </div>

                <table class="table table-striped table-middle">
                    <thead class="bg-dark text-white">
                        <tr>
                            <th>#</th>
                            <th class="text-start">Department Name</th>
                            <th>Action</th>
                        </tr>
                    </thead>


                    <tbody>
                        {departments.map((dept, index) => (
                            <tr key={dept.Dept_id}>
                                <td>{index + 1}</td>
                                <td className="text-start">{dept.Dept_name}</td>
                                <td>
                                    <Link
                                        to={`/delete-department/${dept.Dept_id}`}
                                        class="btn btn-outline-danger btn-sm"
                                    >
                                        Delete 
                                        
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>



                    {/* <tbody>
                        {Object.values(departments).map((Dept_name, index) => (    // Loop through the departments state and display each department's name
                            <tr key={index}>
                                <td>{index + 1}</td>
                                <td class="text-start">{Dept_name}</td>
                            </tr>
                        ))}
                    </tbody> */}
                </table>

                <div class="text-center mt-3 mb-2">
                    <button
                        class="btn btn-outline-danger px-4"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>
                </div>
            </div >

        </div>

    );


}

export default Dashboard; 