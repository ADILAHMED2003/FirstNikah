import "./marriageregister.css";
import { useNavigate } from "react-router-dom";
import React, { useState } from "react";
import axios from "axios";

export default function Marriageregister() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: "",
        age: "",
        email: "",
        password: "",
        gender: "",
        cell: ""
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };
    console.log(formData)

    const handleSubmit = async () => {
        const { username, age, email, password, gender, cell } = formData;
        if (!username || !age || !email || !password || !gender || !cell) {

            alert("Please fill all the fields");
            // console.log("Form data missing:", formData);
            return;

        } else {
            try {
                const response = await axios.post("http://localhost:5000/register", formData);
                localStorage.setItem("isregistered", true)
                localStorage.setItem("userregisterdata", JSON.stringify(response.data))
                alert(response.data.message);
                navigate("/details", {
                    // state: [username]
                });
            }
            catch (error) {
                console.error("Error while sign up:", error);

                if (error.response && error.response.data.message) {
                    alert(error.response.data.message);
                    console.log("Server error message:", error.response.data.message);
                } else {
                    alert("Something went wrong. Please try again.");
                }
            }

        }
    };

    return (
        <div className="BackGround">
            <div className="parentnikkah">
                <div className="orange">
                    <h1>Where your ‘Qubool Hai’ moment begins here — Register Now</h1>
                    <p>
                        Every love story begins somewhere…
                        Let yours begin with a <strong>Bismillah</strong>🌙.
                        Sign up to start a journey where two hearts, guided by faith and destined by Allah, find peace, love, and forever — together
                    </p>

                </div>
                <div className="InputSide">
                    <h1>Register</h1>
                    <input type="text" name="username" placeholder="Name" onChange={handleChange} />
                    <input type="text" name="age" placeholder="Age" onChange={handleChange} />
                    <input type="email" name="email" placeholder="Email" onChange={handleChange} />
                    <input type="password" name="password" placeholder="Password" onChange={handleChange} />
                    <input type="text" name="gender" placeholder="Gender" onChange={handleChange} />
                    <input type="text" name="cell" placeholder="Cell" onChange={handleChange} />

                    <button onClick={handleSubmit}>Sign Up</button>
                </div>
            </div>
        </div>
    );
}
