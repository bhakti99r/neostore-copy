import { useForm } from "react-hook-form";
import { CustomInput } from "../components/CustomInput";
import { PrimaryBtn } from "../components/ui/Button";
import { yupResolver } from "@hookform/resolvers/yup";
import { SignUpSchema } from "../form/validation";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../shared/context/authProvider";
import axios from "axios";
import { toast } from "react-toastify";

const SignUp = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    resolver: yupResolver(SignUpSchema),
  });

  const onSubmit = async (formData) => {
    const payload = {
      fName: formData.fName,
      lName: formData.lName,
      email: formData.email,
      password: formData.password,
      role: "customer",
    };

    try {
      // Check if user already exists
      const existingUser = await axios.get(
        `http://localhost:3000/users?email=${formData.email}`
      );

      if (existingUser.data.length > 0) {
        toast.error("User already exists with this email.");
        return;
      }

      // If user does not exist, proceed with signup
      const res = await axios.post("http://localhost:3000/users", payload);
      console.log(res.data, "res");

      login(res.data.id);
      navigate("/home");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h2 className="mb-5 text-base font-extrabold text-gray-300">
        New Account Register
      </h2>
      <CustomInput
        type="text"
        placeholder={"First Name"}
        {...register("fName")}
        error={errors["fName"]}
      />
      <CustomInput
        type="text"
        placeholder={"Last Name"}
        {...register("lName")}
        error={errors["lName"]}
      />
      <CustomInput
        type="text"
        placeholder={"Email Address"}
        {...register("email")}
        error={errors["email"]}
      />
      <CustomInput
        type="password"
        placeholder={"Password"}
        {...register("password")}
        error={errors["password"]}
      />

      <div className="relative flex flex-col pb-8 mb-10">
        <div className="flex items-center gap-2 text-base">
          <input type="checkbox" id="custom-checkbox" {...register("terms")} />
          <label htmlFor="custom-checkbox" className="text-base text-dark-gray">
            I agree to the terms and conditions.
          </label>
        </div>

        {errors.terms && (
          <p className="input-field-message">{"terms required"}</p>
        )}
      </div>

      <div
        className="flex flex-col items-center justify-center gap-10 mx-auto"
        style={{ maxWidth: "271px" }}
      >
        <PrimaryBtn text={"continue"} type={"submit"} />
      </div>
    </form>
  );
};

export default SignUp;
