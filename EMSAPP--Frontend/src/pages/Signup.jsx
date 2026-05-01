import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Signup = () => {    // Signup component for user registration
    const [username, setUsername] = useState("");         // State for username input
    const [password, setPassword] = useState("");        // State for password input
    const [group_name, setGroupName] = useState("");    // State for group name input

    const navigate = useNavigate();    // Used to navigate to different pages after successful signup


    const handleSignup = async (e) => {    // Function to handle signup form submission
        e.preventDefault();    // Stop page refresh

        try {
            const response = await axios.post("http://localhost:8000/api/signup/", {    // Send POST request to backend API for user registration
                username,
                password,
                group_name
            }
            );

            localStorage.setItem("token", response.data.token);    // Store the received token in local storage for authentication

            alert("Signup successful!");

            navigate("/dashboard");    // Navigate to dashboard page after successful signup

        }
        catch (error) {
            alert("Error signing up,please try again.");
        }
    };

    // UI Part of the Signup component

    return (
        <div class="container mt-5">
            <div class="row justify-content-center">
                <div class = "col-md-6">
                    <div class = "card p-4 shadow">
                        <h2 class = "text-center">Please Signup</h2>
                        <form onSubmit={handleSignup}>

                            {/*Username Input*/}
                            <div class = "mb-3">
                            <input type="text" placeholder="Username" class = "form-control"
                                onChange={(e) => setUsername(e.target.value)} />
                            </div>    


                            {/*Password Input*/}
                            <div class = "mb-3">
                            <input type="password" placeholder="Password" class = "form-control"
                                onChange={(e) => setPassword(e.target.value)} />
                            </div>    

                            {/*Group Name Input*/}
                            <div class = "mb-3">
                            <input type="text" placeholder="Group Name" class = "form-control"
                                onChange={(e) => setGroupName(e.target.value)} />
                            </div>

                            <button type="submit" class = "btn btn-success">Signup</button>
                        </form>
                    </div>
                </div >
            </div>

        </div >
    );

}
export default Signup;
