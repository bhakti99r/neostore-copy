import { useForm } from "react-hook-form";
import { CustomInput } from "../../../components/CustomInput";
import { PrimaryBtn } from "../../../components/ui/Button";
import { yupResolver } from "@hookform/resolvers/yup";
import { shippingAddressSchema } from "../../../form/validation";

const ShippingAddress = () => {
  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(shippingAddressSchema),
  });

  const onSubmit = () => {};
  return (
    <div className="border border-1 border-gray-200 p-5">
      <ol className="list-decimal ps-4 mb-2">
        <li className="text-base">Shipping address</li>
      </ol>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-2 gap-3">
          <CustomInput
            type="text"
            placeholder={"Enter full name"}
            {...register("fName")}
            error={errors["fName"]}
          />
          <CustomInput
            type="number"
            placeholder={"Enter Phone no"}
            {...register("phoneNo")}
            error={errors["phoneNo"]}
          />
        </div>
        <CustomInput
          type="text"
          placeholder={"Enter Address line 1"}
          {...register("address")}
          error={errors["address"]}
        />
        <div className="grid grid-cols-2 gap-3">
          <CustomInput
            type="text"
            placeholder={"Enter Landmark"}
            {...register("landmark")}
            error={errors["landmark"]}
          />
          <CustomInput
            type="number"
            placeholder={"Enter Pincode"}
            {...register("pincode")}
            error={errors["pincode"]}
            maxlength={6}
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <CustomInput
            type="text"
            placeholder={"Enter City"}
            {...register("city")}
            error={errors["city"]}
          />
          <CustomInput
            type="text"
            placeholder={"Enter State"}
            {...register("state")}
            error={errors["state"]}
          />
        </div>
        <PrimaryBtn text={"Save"} type={"submit"} className="max-w-max" />
      </form>
    </div>
  );
};

export default ShippingAddress;
