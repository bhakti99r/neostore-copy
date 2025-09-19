import { SectionTitle } from "../../../shared/components/sectionTitle/sectionTitle";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { emailSchema } from "../../../form/validation";
import { handleFormSubmission } from "../../../form/form-utils";
import { HiArrowLongRight } from "react-icons/hi2";
import { toast } from "react-toastify";

const SignupForNews = () => {
  const { handleSubmit, register ,formState:{errors}} = useForm({ mode: "onChange",
    resolver: yupResolver(emailSchema),
  });

  const onSubmit = async (formData) => {
    try{
      await handleFormSubmission(formData);
      alert("hello")
    }catch(error){
      toast.error("Submission Error:", error);      
    } 
  };

  return (
    <div className="container">
      <SectionTitle
        title={"SIGN UP FOR NEWS & OFFERS!"}
        subtitle={
          "Subscribe to the weekly newsletter for all the latest updates"
        }
      />
      <form onSubmit={handleSubmit(onSubmit)} className="newsandoffer">
        <div className="border-b border-black-600">
          <input
            type="text"
            placeholder={"Enter your email"}
            {...register("mail")}
          />
          <button type="submit">
            <HiArrowLongRight className="text-4xl" />
          </button>
        </div>
       {/* Show validation error */}
       {errors.mail && (
          <span className="text-center text-red-500">{errors.mail.message}</span>
        )}
      </form>
    </div>
  );
};

export default SignupForNews;
