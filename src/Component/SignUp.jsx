import { useFormik, validateYupSchema } from "formik";
import React, { useEffect, useState } from "react";
import { Schemas } from "../Schemas/Schemas";
import Heading from "./Heading";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";

const initialValues = {
  name: "",
  email: "",
  age: "",
  password: "",
  cpassword: "",
};
const SignUp = () => {
  let localData = JSON.parse(localStorage.getItem("user")) || [];
  if (localData === null) {
    localStorage.setItem("user", JSON.stringify([]));
  }
  // console.log("localData: ", localData);
  const navigate = useNavigate();
  const { values, handleBlur, handleChange, handleSubmit, errors } = useFormik({
    initialValues: initialValues,
    validationSchema: Schemas,
    onSubmit: (values) => {
      console.log(values);
      if (
        Boolean(values.name) &&
        Boolean(values.email) &&
        Boolean(values.age) &&
        Boolean(values.password) &&
        Boolean(values.password === values.cpassword)
      ) {
              const obj = {
          id: localData.length,
          name: values.name,
          email: values.email,
          age: values.age,
          password: values.password,
        };
        localStorage.setItem("user", JSON.stringify([...localData, obj]));
        navigate("/login");
      } else {
        localStorage.setItem("user", JSON.stringify([obj]));
      }
    },
  });
  let id = localData?.length;
  let obj = {
    id: id,
    name: values.name,
    email: values.email,
    age: values.age,
    password: values.password,
  };
  return (
    <div>
      <Helmet>
        <title>SignUp</title>
      </Helmet>
      <form action="container" onSubmit={handleSubmit}>
        <div className="col-md-4 offset-md-4">
          <Heading text={"Sign Up"} />
          <div className="form-group mb-2 mt-3">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              name="name"
              className="form-control"
              value={values.name}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.name && (
              <small className="text-danger">{errors.name}</small>
            )}
          </div>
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
            <label htmlFor="age">Age</label>
            <input
              type="number"
              name="age"
              className="form-control"
              value={values.age}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.age && <small className="text-danger">{errors.age}</small>}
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
          <div className="form-group mb-2">
            <label htmlFor="cpassword">Confirm Password</label>
            <input
              type="password"
              name="cpassword"
              className="form-control"
              value={values.cpassword}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.cpassword && (
              <small className="text-danger">{errors.cpassword}</small>
            )}
          </div>

          <button type="submit" className="btn btn-primary w-100 mt-3">
            Sign Up
          </button>
        </div>
      </form>
    </div>
  );
};
export default SignUp;
