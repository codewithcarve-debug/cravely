
"use client";

import { Button, Form, InputGroup, Alert } from "react-bootstrap";
import axios from "axios";
import Fontawesome from "./Fontawesome";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

export default function LoginForm() {
    const initialState = { email: "", password: "" };

    const [loginData, setLoginData] = useState(initialState);
    const [togglePasswordText, setTogglePasswordText] = useState(false);
    const [errors, setErrors] = useState({});
    const [apiError, setApiError] = useState("");
    const [loading, setLoading] = useState(false);

    const router = useRouter();

    const handleChange = (e) => {
        const { name, value } = e.target;

        setLoginData(prev => ({ ...prev, [name]: value }));
        setErrors(prev => ({ ...prev, [name]: "" }));
        setApiError("");
    };

    const validateForm = () => {
        const newErrors = {};
        const email = loginData.email.trim();

        if (!email) {
            newErrors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            newErrors.email = "Please enter a valid email";
        }

        if (!loginData.password) {
            newErrors.password = "Password is required";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setApiError("");

        if (!validateForm()) return;

        setLoading(true);

        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_API_URL}/users/`,
                {
                    ...loginData,
                    email: loginData.email.trim()
                }
            );

            const record = response.data?.data;

            if (!record?.user || !record?.access_token) {
                setApiError("Invalid response from server");
                return;
            }

            const { user, access_token, token_type } = record;

            localStorage.setItem("logged_user", JSON.stringify(user));
            localStorage.setItem("token", access_token);
            localStorage.setItem("token_type", token_type);

            setLoginData(initialState);
            setErrors({});

            toast.success("Login successfully!");

            setTimeout(() => {
                router.push("/dashboard");
            }, 2000);

        } catch (error) {
            setApiError(
                error.response?.data?.detail ||
                error.response?.data?.message ||
                "Something went wrong. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <Form className="w-80 mx-auto form" onSubmit={handleSubmit} noValidate>

            {/* Email Field */}
            <div className="mb-3">
                <InputGroup className="form-field-input-group rounded-20-px">
                    <InputGroup.Text id="emailIcon" className="left-text">
                        <Fontawesome type="regular" icon="envelope" size={14} />
                    </InputGroup.Text>

                    <Form.Control
                        type="email"
                        placeholder="Email"
                        aria-label="Email"
                        aria-describedby="emailError"
                        id="email"
                        name="email"
                        onChange={handleChange}
                        value={loginData.email}
                        isInvalid={!!errors.email}
                    />
                </InputGroup>

                {errors.email && (
                    <div id="emailError" className="text-danger text-start small ps-1 mt-2">
                        {errors.email}
                    </div>
                )}
            </div>

            {/* Password Field */}
            <div className="mb-3">
                <InputGroup className="form-field-input-group rounded-20-px">
                    <InputGroup.Text id="lockIcon" className="left-text">
                        <Fontawesome type="solid" icon="lock" size={14} />
                    </InputGroup.Text>

                    <Form.Control
                        type={togglePasswordText ? "text" : "password"}
                        placeholder="Password"
                        aria-label="Password"
                        aria-describedby="passwordError"
                        id="password"
                        name="password"
                        onChange={handleChange}
                        value={loginData.password}
                        isInvalid={!!errors.password}
                    />

                    <InputGroup.Text className="right-text p-0">
                        <button
                            type="button"
                            className="border-0 bg-transparent"
                            onClick={() => setTogglePasswordText(prev => !prev)}
                            aria-label={togglePasswordText ? "Hide password" : "Show password"}
                        >
                            <Fontawesome
                                type="regular"
                                icon={togglePasswordText ? "eye-slash" : "eye"}
                                size={12}
                            />
                        </button>
                    </InputGroup.Text>
                </InputGroup>

                {errors.password && (
                    <div id="passwordError" className="text-danger text-start small ps-1 mt-2">
                        {errors.password}
                    </div>
                )}
            </div>

            {apiError && (
                <Alert variant="danger" className="rounded-20-px">
                    {apiError}
                </Alert>
            )}

            <Button
                type="submit"
                className="rounded-20-px w-100"
                disabled={loading}
            >
                {loading ? "Logging in..." : "Login"}
            </Button>

        </Form>
    );
}
