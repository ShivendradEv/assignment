"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { useAppDispatch, useAppSelector } from "@/hooks/useAuth";
import { loginUser } from "@/store/slices/authSlice";
import { useRouter } from "next/navigation";
import "./Login.css";

type FormData = {
    email: string;
    password: string;
};

const Login = () => {
    const dispatch = useAppDispatch();
    const { loading, error } = useAppSelector((state) => state.auth);
    const router = useRouter();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<FormData>({
        defaultValues: {
        },
    });

    const onSubmit = async (data: FormData) => {
        const res = await dispatch(loginUser(data));
        if (res.meta.requestStatus === "fulfilled") {
            router.push("/product-list");
        }
    };

    return (
        <div className="login">
            <div className="inner">
                <h1>Login</h1>
                <form onSubmit={handleSubmit(onSubmit)} noValidate>
                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            placeholder="Email"
                            {...register("email", {
                                required: "Email is required",
                                pattern: {
                                    value: /^\S+@\S+\.\S+$/,
                                    message: "Invalid email address",
                                },
                            })}
                        />
                        {errors.email && (
                            <p className="error">{errors.email.message}</p>
                        )}
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            placeholder="Password"
                            {...register("password", {
                                required: "Password is required",
                                minLength: {
                                    value: 4,
                                    message: "Password must be at least 4 characters",
                                },
                            })}
                        />
                        {errors.password && (
                            <p className="error">{errors.password.message}</p>
                        )}
                    </div>

                    <button type="submit" disabled={loading}>
                        {loading ? "Logging in..." : "Login"}
                    </button>
                </form>
                {error && <p className="error">{error}</p>}
            </div>
        </div>
    );
};

export default Login;
