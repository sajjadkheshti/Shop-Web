import React from "react";
import { useForm } from "react-hook-form";
import "./CSS/LoginSignup.css";

const LoginSignup = () => {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const onSubmit = (data) => {
        console.log("Form Data:", data);
        // می‌تونی اینجا به API لاگین وصل بشی
    };

    return (
        <div className="loginSingUp" data-aos="fade-up" data-aos-duration="1000">
            <div className="loginSingUp-container">
                <h1 data-aos="fade-down" data-aos-duration="800">Sign Up</h1>

                <form onSubmit={handleSubmit(onSubmit)} className="loginSingUp-fields">
                    <input
                        data-aos="zoom-in"
                        data-aos-delay="200"
                        type="text"
                        placeholder="Your Name"
                        {...register("name", { required: "Name is required" })}
                    />
                    {errors.name && <span className="form-error">{errors.name.message}</span>}

                    <input
                        data-aos="zoom-in"
                        data-aos-delay="350"
                        type="email"
                        placeholder="Email Address"
                        {...register("email", {
                            required: "Email is required",
                            pattern: {
                                value: /^\S+@\S+$/i,
                                message: "Invalid email address",
                            },
                        })}
                    />
                    {errors.email && <span className="form-error">{errors.email.message}</span>}

                    <input
                        data-aos="zoom-in"
                        data-aos-delay="500"
                        type="password"
                        placeholder="Password"
                        {...register("password", {
                            required: "Password is required",
                            minLength: {
                                value: 6,
                                message: "Password must be at least 6 characters",
                            },
                        })}
                    />
                    {errors.password && <span className="form-error">{errors.password.message}</span>}

                    <button type="submit" data-aos="fade-up" data-aos-delay="650">
                        Continue
                    </button>
                </form>

                <p className="loginSingUp-login" data-aos="fade" data-aos-delay="800">
                    Already Have An Account?<span> Login</span>
                </p>

                <div className="loginSingUp-agree" data-aos="fade" data-aos-delay="900">
                    <input type="checkbox" {...register("agree", { required: true })} />
                    <p>By Continue, I Agree To The Terms of Use & Privacy Policy.</p>
                    {errors.agree && <span className="form-error">You must agree before continuing</span>}
                </div>
            </div>
        </div>
    );
};

export default LoginSignup;
