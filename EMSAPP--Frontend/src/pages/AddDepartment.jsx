import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


const AddDepartment = () => {
    const [departmentName, setDepartmentName] = useState("");  // State -- store and update the department name entered by the user
    const navigate = useNavigate();
    const handleSubmission = async (e) => {       // Function handle form submission
        e.preventDefault();

        try {

            const token = localStorage.getItem("token") // Get token from localstorage for authentication

            await axios.post(
                "https://emsapi-backend.onrender.com/api/departments/",
                { Dept_name: departmentName },  // Data send to API
                { headers: { Authorization: `Token ${token}` } }
            );

            alert("Department added successfully");

            navigate("/dashboard");


        } catch (error) {
            alert("Error adding department")
        }


    };

    return (
        <div class="container mt-5">
            <div class="row justify-content-center">
                <div class="col-md-6 ">
                    <div class="card shadow p-4 rounded-4">

                        <h3 class="text-center mb-4">Add Department</h3>

                        <form onSubmit={handleSubmission}>

                            <div class="mb-3">
                                <label class="form-label">Department Name</label>
                                <input
                                    type="text"
                                    class="form-control "
                                    value={departmentName}
                                    onChange={(e) => setDepartmentName(e.target.value)}
                                    placeholder="Enter Department Name"
                                    required />
                            </div>

                            <button
                                type="submit"
                                class="btn btn-dark w-100 fw-bold ">
                                ➕  Add Department
                            </button>

                        </form>

                        <div class="text-center mt-3">
                            <button
                                type="button"
                                class="btn btn-secondary w-100"
                                onClick={() => navigate("/dashboard")}>
                                ⬅ Back to Dashboard
                            </button>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    )

}


export default AddDepartment;





// Async-await

// Used to handle asynchronous operation--easy, readable way
// Async - returns a promise

// Await
// It pauses execution until the promise is finished
// Wait until the task is finished


