


import "./marriagelogin.css";
import { useNavigate } from "react-router-dom";
import React, { useState } from "react";
import axios from "axios";

export default function Marriagelogin() {
    const navigate = useNavigate();
    const [username, setusername] = useState("")
    const [loginData, setLoginData] = useState({
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        setLoginData({ ...loginData, [e.target.name]: e.target.value });
    };

    const handleLogin = async () => {
        try {
            const response = await axios.post("http://localhost:5000/login", loginData);
            localStorage.setItem("isloggedIn", true)
            localStorage.setItem("userData", JSON.stringify(response.data))

            // localStorage.setItem("username", response.data.username);
            // localStorage.setItem("email", response.data.email);

            alert(response.data.message);
            if (response.data.success) {
                navigate("/details", {
                    // state: [username]
                });
            }
        } catch (err) {
            alert("Login failed! Please check your email and password.");
            console.error("Login error:", err);
        }
    };

    return (
        <div className="backGround">
            <div className="parentnikkah">
                <div className="pink">
                    <h1>Welcome to website Login</h1>
                    <p>
                        <strong>Nikkah</strong> is a sacred bond that unites two souls in faith, love, and trust.
                        It marks the beginning of a journey built on compassion and mutual respect.
                        Rooted in Islamic values.<strong> Let this platform be your first step toward a blessed and beautiful union.</strong>
                    </p>
                </div>
                <div className="inputSide">
                    <h1>USER LOGIN</h1>
                    {/* <input onChange={(text) => {
                        setusername(text.target.value)

                    }} type="text" placeholder="Name" /> */}
                    <input type="email" name="email" placeholder="Email" onChange={handleChange} />
                    <input type="password" name="password" placeholder="Password" onChange={handleChange} />
                    <button onClick={handleLogin}>Login</button>

                </div>
            </div>
        </div>
    );
}
