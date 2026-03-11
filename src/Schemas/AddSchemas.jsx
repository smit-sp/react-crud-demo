import * as Yup from "yup";

export const AddSchemas = Yup.object({
    productName: Yup.string()
    .min(3,"Productname should be at list 3 character long ")
    .max(10,"Password should be maximum 8 characters long")
    .required("Please enter  productname."),
    description: Yup.string()
    .min(4, "Password should be at list 4 characters long")
    .max(8, "Password should be maximum 8 characters long")
    .required("Please enter your description."),
    price : Yup.string()
    .min(1)
    .max(5)
    .required("Please enter your price")
})