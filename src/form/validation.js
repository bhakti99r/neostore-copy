/* eslint-disable no-unused-vars */
import * as yup from "yup";

const validation = {
  number: yup.number(),
  string: yup.string(),
  select: yup.string().required("Please select any one"),
  // dob: {
  //   todayMax: yup
  //     .string()
  //     .required("Please enter  DOB")
  //     .test(
  //       "Format=DD-MM-YYYY",
  //       "Please enter Date Format as DD-MM-YYYY",
  //       (value) => value.length === 8
  //     )
  //     .test("ForValidDate", "Please enter valid Date", (value) =>
  //       value.isValidDateString()
  //     )
  //     .test(
  //       "FutureDate",
  //       "Future Date is Not Allowed",
  //       (value) => new Date(stringToDOB(value)).getTime() < new Date().getTime()
  //     ),
  //   minor: yup
  //     .string()
  //     .required("Please enter  DOB")
  //     .test(
  //       "Format=DD-MM-YYYY",
  //       "Please enter Date Format as DD-MM-YYYY",
  //       (value) => value.length === 8
  //     )
  //     .test("ForValidDate", "Please enter valid Date", (value) =>
  //       value.isValidDateString()
  //     )
  //     .test(
  //       "FutureDate",
  //       "Future Date is Not Allowed",
  //       (value) => new Date(stringToDOB(value)).getTime() < new Date().getTime()
  //     )
  //     .test(
  //       "MinorAge",
  //       `Minimum age requires is ${18} years`,
  //       (value) => 18 <= getAge(value)
  //     ),
  // },
  fname: yup.string().required("Please enter First Name"),
  lname: yup.string().required("Please enter Last Name"),

  mobileNumber: yup
    .string()
    .required("Please enter your mobile number")
    .matches(/^[6-9]{1}[0-9]{9}$/, "Please enter valid Mobile Number"),
  email: yup
    .string()
    .required("Please enter email address")
    .matches(
      /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/,
      "Please enter valid email address"
    ),
  aadhar: yup
    .string()
    .required("Please enter Aadhar Number")
    .matches(/^[*]{8}[0-9]{4}$/, "Please enter last 4 digit of Aadhar Number"),
  pan: yup
    .string()
    .required("Please enter PAN Number")
    .matches(
      /^[A-Za-z]{5}[0-9]{4}[A-Za-z]{1}$/,
      "Please enter valid PAN Number"
    )
    .transform((value) => value.toUpperCase()),
  panWithP: yup
    .string()
    .required("Please enter PAN Number")
    .matches(
      /^[A-Za-z]{3}[Pp]{1}[A-Za-z]{1}[0-9]{4}[A-Za-z]{1}$/,
      "Please enter valid PAN Number"
    )
    .transform((value) => value.toUpperCase()),

  birthCertificateNo: yup
    .string()
    .required("Please enter Birth Certificate.")
    .matches(/^[0-9]*$/, "Please enter valid Birth Certificate")
    .min(6, "Birth Certificate must be minimum 6 letters")
    .max(12, "Birth Certificate must be maximum  12 letters"),
  DL: yup
    .string()
    .required("Please enter DL number")
    .matches(
      /^[A-Za-z]{2}[0-9]{13}$/,
      "Please enter 15 Character valid DL number"
    ),
  voting: yup
    .string()
    .required("Please enter Voter ID Number")
    .matches(
      /^([a-zA-Z]){3}([0-9]){7}?$/,
      "Please enter valid 10 Character Voting ID"
    ),
  pincode: yup
    .string()
    .required("Please enter Pincode")
    .matches(/^(\d{0}|\d{6})$/, "Please enter valid Pincode"),
  boolNotReq: yup.bool().notRequired(),
  stringNotReq: yup.string().notRequired(),
  stringReq: yup.string().required(),
  nomineeReq: yup.number().required(),
  name: yup.string().required("Please enter Name field"),
  password: yup.string().required("Please Enter Password"),
  terms: yup.boolean().oneOf([true]),
};

export const LoginSchema = yup.object().shape({
  email: validation.email,
  password: validation.password,
});

export const SignUpSchema = yup.object().shape({
  fName: validation.name,
  lName: validation.name,
  email: validation.email,
  password: validation.password,
  terms: validation.terms,
});

export const emailSchema = yup.object().shape({
  mail:validation.email
})

export const shippingAddressSchema=yup.object().shape({
  fName:validation.name,
  phoneNo:validation.mobileNumber,
  address:validation.name,
  landmark:validation.name,
  pincode:validation.number,
  city:validation.name,
  state:validation.name
})