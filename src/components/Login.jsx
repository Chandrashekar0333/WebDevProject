import React from "react";
import { useForm } from "react-hook-form";
import cookies from "js-cookie";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import { GoogleLogin } from "@react-oauth/google";
import Githublogin from "./Githublogin";
const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  let navigate = useNavigate();

  let onsubmit = (data) => {
    let storedemail = cookies.get("email");
    let storedpassword = cookies.get("password");

    if (data.email === storedemail && data.password === storedpassword) {
      toast.success("login successfull");

      setTimeout(() => {
        navigate("/dashboard");
      }, 1000);
    } else {
      toast.error("invalid email or password");
    }
  };
  return (
    <div className="flex justify-center items-center min-h-screen bg-black text-white">
      <div className="bg-white border border-gray-300 rounded-lg shadow-sm p-4 md:col-span-2 lg:col-span-3 w-[400px] flex flex-col  ">
        <h1 className="font-bold text-2xl text-black  text-center">Login</h1>
        <form onSubmit={handleSubmit(onsubmit)}>
          <label htmlFor="" className="font-semibold text-black">
            Email:
          </label>{" "}
          <br />
          <input
            placeholder="Enter your email"
            type="email"
            className="border border-violet-400 bg-black text-white rounded-xl p-2 focus:outline-none focus:ring-2 focus:ring-violet-500 placeholder:text-slate-20"
            {...register("email", {
              required: "*email is required ",
              pattern: /^[^@]+@[^@]+\.[^@]+$/,
            })}
          />{" "}
          <br />
          {errors.email && (
            <p style={{ color: "red" }}>{errors.email.message}</p>
          )}
          <label htmlFor="" className="font-semibold text-black">
            Password:
          </label>{" "}
          <br />
          <input
            placeholder="Enter your password"
            type="password"
            {...register("password", { required: "*password is required" })}
            className="border border-violet-400 bg-black text-white rounded-xl p-2 focus:outline-none focus:ring-2 focus:ring-violet-500"
          />{" "}
          <br /> <br />
          {errors.password && (
            <p style={{ color: "red" }}>{errors.password.message}</p>
          )}
          <input
            type="submit"
            value="login"
            className="bg-violet-600 text-black px-4 py-2 rounded-xl font-bold shadow-md hover:bg-violet-800 transition cursor-pointer"
          />
        </form>

        <h3 className="text-black font-bold">
          {" "}
          Not Registered?{" "}
          <Link to="/" className="text-violet-700 font-bold">
            Register here{" "}
          </Link>{" "}
        </h3>

        <ToastContainer />
      </div>
    </div>
  );
};

export default Login;
