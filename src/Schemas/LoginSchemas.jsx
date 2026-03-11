import * as Yup from "yup";

export const LoginSchemas = Yup.object({
    email: Yup.string()
    .email("P.lease enter valid email")
    .required("Please enter  email."),
    password: Yup.string()
    .min(4, "Password should be at list 4 characters long")
    .max(8, "Password should be maximum 8 characters long")
    .required("Please enter your password."),
})