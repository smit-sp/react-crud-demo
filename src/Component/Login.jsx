import { useFormik } from "formik";
import React, { useState } from "react";
import Heading from "./Heading";
import { Helmet } from "react-helmet";
import { useNavigate } from "react-router-dom";
import { LoginSchemas } from "../Schemas/LoginSchemas";

const initialValues = {
  email: "",
  password: "",
};
const Login = () => {
  let localData = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();
  const [err, setErr] = useState("");
  const { values, errors, handleSubmit, handleBlur, handleChange } = useFormik({
    initialValues: initialValues,
    validationSchema: LoginSchemas,
    onSubmit: (values, action) => {
      console.log(values);
const user = localData.find(
  (item) => item.email === values.email && item.password === values.password
);

if (user) {
  navigate("/");
} else {
  setErr("Invalid username or password");
}
    },
  });

  return (
    <div>
      <Helmet>
        <title>Login</title>
      </Helmet>
      <form action="" onSubmit={handleSubmit}>
        <div className="col-md-4 offset-md-4">
          <Heading text={"Log In"} />
          <span className="text-danger">{err}</span>
          <div className="form-group mb-2">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.email && (
              <small className="text-danger">{errors.email}</small>
            )}
          </div>

          <div className="form-group mb-2">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              name="password"
              className="form-control"
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.password && (
              <small className="text-danger">{errors.password}</small>
            )}
          </div>
          <button type="submit" className="btn btn-primary w-100 mt-3">
            Login
          </button>
        </div>
      </form>
    </div>
  );
};

export default Login;
