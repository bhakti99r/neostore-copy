import leftloginimg from "../assets/images/leftloginimg.svg";
// import "./css/login.scss";
import { useState } from "react";
import neostore from "../assets/images/NeoSTORE.svg";
import SignUp from "../form/signUp";
import LoginComponent from "../form/LoginComponent";
// import { useAuth } from "../shared/context/authProvider";

export const Login = () => {
  // const { login } = useAuth();
  const [isValid, setIsValid] = useState(true);

  const handleToggle = () => {
    setIsValid((prevIsValid) => !prevIsValid);
    // login()
  };
  return (
    <div className="container">
      <div className="login">
        <img src={neostore} className="my-10" />
        <div className="flex items-center justify-center">
          <div className="flex-1 login-left margin: 0 auto; max-w[370px]">
            <div className="w-full mx-auto max-w-[480px]">
              <img
                src={leftloginimg}
                alt="leftloginimg"
                className="object-contain w-[360px]"
              />
            </div>
          </div>
          <div className="flex flex-col flex-1 px-4 login-right">
            <div
              className="p-6 mx-auto rounded-lg max-w-[445px] w-full 
              shadow-[0px_0px_15px_2px_#0000000F]">
              <h2 className="m-10 text-2xl font-bold text-center text-red">
                {isValid ? "Log In" : "Sign up"}
              </h2>
              {isValid ? <LoginComponent /> : <SignUp />}
              <div className="mt-10 text-center text-black-600">
                {isValid ? (
                  <p className="text-base">
                    New to NeoSTORE?
                    <span
                      className="font-extrabold underline cursor-pointer"
                      onClick={handleToggle}
                    >
                      Sign up
                    </span>
                  </p>
                ) : (
                  <p className="text-base">
                    Already have an account?
                    <span className="font-extrabold underline cursor-pointer" onClick={handleToggle}>
                      Log in
                    </span>
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
