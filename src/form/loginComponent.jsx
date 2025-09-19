// import { useRef } from "react";
import { toast } from "react-toastify";
// import { handleFormSubmission } from "../form/form-utils";
import { CustomInput } from "../components/CustomInput";
import { PrimaryBtn } from "../components/ui/Button";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { LoginSchema } from "../form/validation";
import { useAuth } from "../shared/context/authProvider";
import axios from "axios";
import { useEffect } from "react";

const LoginComponent = () => {
  const { login, isAuthenticated } = useAuth();

  const navigate = useNavigate();
  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    resolver: yupResolver(LoginSchema),
  });

  // Redirect to home page when authentication state updates
  // useEffect(() => {
  //   if (isAuthenticated) {
  //     navigate("/home");
  //   }
  // }, [isAuthenticated, navigate]);

  const onSubmit = async (formData) => {
    try {
      const response = await axios.get(
        `http://localhost:3000/users?email=${formData.email}&password=${formData.password}`
      ); // Fetch all users
      const user = response.data[0];

      if (user) {
        toast.success("Login successful!");
        login(user.id); // Set authentication state
        navigate("/home");
      } else {
        toast.error("Invalid email or password.");
      }
    } catch (error) {
      toast.error("An error occurred. Please try again.");
      console.error("API Fetch Error:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <CustomInput
        label={"Email"}
        placeholder={"youremail@address.com"}
        error={errors["email"]}
        {...register("email")}
        // isRequired={"required"}
        maxLength={""}
      />
      <CustomInput
        label={"Password"}
        placeholder={"Enter password"}
        error={errors["password"]}
        type={"password"}
        {...register("password")}
        // isRequired={"required"}
        // maxLength={8}
      />
      <Link className="flex justify-end mb-10 text-sm underline text-dark-gray-500">
        Forget password
      </Link>
      <br />
      <div
        className="flex flex-col items-center justify-center gap-10 mx-auto"
        style={{ maxWidth: "271px" }}
      >
        <PrimaryBtn text={"continue"} type={"submit"} />
      </div>
    </form>
  );
};

export default LoginComponent;
