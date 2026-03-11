import * as Yup from "yup";

export const Schemas = Yup.object({
  name: Yup.string()
    .min(3, "name should be minimum 3 characters")
    .max(10, " name should be less then 10 characters")
    .required("Please enter name."),
  email: Yup.string()
    .email("P.lease enter valid email")
    .required("Please enter  email."),
  age: Yup.string()
    .min(1, "minimum 1 years old")
    .max(3, "age shold be 100 years old")
    .required("Please enter your age"),
  password: Yup.string()
    .min(4, "Password should be at list 4 characters long")
    .max(8, "Password should be maximum 8 characters long")
    .required("Please enter your password."),
  cpassword: Yup.string()
    .required("Confirm password is a required.")
    .oneOf([Yup.ref("password")], "Password must match")
    .required("Please enter confirm password"),
});
