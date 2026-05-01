import {useState} from 'react'; // Store and update data(like username,password)
import axios from 'axios'; 
import { useNavigate } from 'react-router-dom';

const Login = () => {   // This is a functional component (Login Page/Component)
    const [username, setUsername] = useState('');   // Stores the username entered by the user
    const [password, setPassword] = useState('');   // Stores the password entered by the user
    // Initially both username and password are empty strings("")

    const navigate = useNavigate();  // Used to navigate to amother page after successful login

    const handleLogin = async (e) => {  // This function is called when the user clicks the login button
        e.preventDefault();  // prevent page reload on form submission

        try {
            const res = await axios.post('https://emsapi-backend.onrender.com/api/login/', {  // Sends a POST request to the backend API with the username and password
                username,
                password,
            });

        localStorage.setItem('token', res.data.data.token);  // If the login is successful, the token received from the backend is stored in the browser's local storage
        navigate('/dashboard');  // Navigate to the dashboard page after successful login
        
        }catch{
            alert('Invalid credentials'); // If the login fails (e.g., due to invalid credentials), an alert is shown to the user
        }
    };

    // Use Bootstrap for stywling the login form
    return (
        <div class = "container mt-5">
            <div class = "row justify-content-center">
                <div class = "col-md-6">
                    <div class = "card p-4 shadow">
                    <h2 class = "text-center">Login</h2>

                    <form onSubmit={handleLogin}>
                        <div class = "mb-3">
                            <input type="text" class = "form-control" placeholder="Username" 
                            onChange={(e) => setUsername(e.target.value)} />
                        </div>

                        <div class = "mb-3">
                            <input type="password" class = "form-control" placeholder="Password"
                             onChange={(e) => setPassword(e.target.value)} />
                        </div>


                        <button class = "btn btn-primary w-100">Login</button>

                    </form>
                </div>
            </div>
        </div>
    </div>       
    )
}

export default Login;