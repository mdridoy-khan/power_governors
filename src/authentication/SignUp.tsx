import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Eye, EyeOff } from "lucide-react";
import logo from "@/assets/black-logo.png";
import { Link, useNavigate } from "react-router-dom";
import { FaLinkedinIn } from "react-icons/fa6";
import { RiTwitterXFill } from "react-icons/ri";
import { FaFacebookF } from "react-icons/fa";
import { IoLogoGoogle } from "react-icons/io";

import { Controller } from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type SignUpFormValues = {
  fullName: string;
  lastName: string;
  email: string;
  country: string;
  phone: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
};

const passwordRules = /^(?=.*\d)(?=.*[A-Za-z]).{8,}$/;

const SignUp = () => {
  const [showPassword, setShowPassword] = useState(false);
  const {
    control,
    handleSubmit,
    register,
    // watch,
    formState: { errors },
  } = useForm<SignUpFormValues>({
    defaultValues: {
      fullName: "",
      lastName: "",
      email: "",
      country: "",
      phone: "",
      password: "",
      confirmPassword: "",
      acceptTerms: false,
    },
  });

  const navigate = useNavigate();
  // const password = watch("password");

  const onSubmit = (data: SignUpFormValues) => {
    console.log("Sign Up Data:", data);
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-primary font-primary py-10 relative overflow-hidden">
      {/* Bubble animation */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {Array.from({ length: 15 }).map((_, i) => (
          <span key={i} className={`bubble bubble-${i + 1}`} />
        ))}
      </div>

      <div className="w-full max-w-md bg-white border rounded-xl p-6 md:p-12 shadow-sm mx-4 relative z-50">
        <div className="flex  mb-4">
          <img src={logo} alt="Logo" className="h-10" />
        </div>

        <h2 className="text-xl md:text-2xl font-semibold">Get Started</h2>

        <p className="text-sm mt-1">
          It's free to signup and only takes a minute.
        </p>

        <form className="space-y-4 mt-6" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label htmlFor="full_name" className="text-[13px] mb-1.5 block">
              Firstname & Lastname
            </label>

            <Input
              id="full_name"
              className="py-2 px-3.5 rounded min-h-10"
              placeholder="Enter your firstname and lastname"
              {...register("fullName", {
                required: "Full name is required",
              })}
            />

            {errors.fullName && (
              <p className="text-xs text-primary">{errors.fullName.message}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="text-[13px] mb-1.5 block">
              Email
            </label>
            <Input
              type="email"
              id="email"
              className="py-2 px-3.5 rounded min-h-10"
              placeholder="Email address"
              {...register("email", { required: "Email is required" })}
            />
            {errors.email && (
              <p className="text-xs text-primary">{errors.email.message}</p>
            )}
          </div>

          {/* country */}
          <div className="w-full">
            <label className="text-[13px] mb-1.5 block">
              Choose Your Country
            </label>

            <Controller
              name="country"
              control={control}
              rules={{ required: "Country is required" }}
              render={({ field }) => (
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger className="py-2 px-3.5 rounded min-h-10 w-full shadow-none">
                    <SelectValue placeholder="Select your country" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="bangladesh">Bangladesh</SelectItem>
                    <SelectItem value="india">India</SelectItem>
                    <SelectItem value="usa">United States</SelectItem>
                    <SelectItem value="uk">United Kingdom</SelectItem>
                    <SelectItem value="canada">Canada</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />

            {errors.country && (
              <p className="text-xs text-primary mt-1">
                {errors.country.message}
              </p>
            )}
          </div>

          {/* mobile */}
          <div>
            <label htmlFor="phone" className="text-[13px] mb-1.5 block">
              Phone Number
            </label>
            <Input
              type="tel"
              id="phone"
              className="py-2 px-3.5 rounded min-h-10"
              placeholder="Enter your phone number"
              {...register("phone", {
                required: "Phone number is required",
                pattern: {
                  value: /^[0-9]{10,15}$/,
                  message: "Enter a valid phone number",
                },
              })}
            />
            {errors.phone && (
              <p className="text-xs text-primary">{errors.phone.message}</p>
            )}
          </div>

          {/* Password */}
          <div className="relative">
            <label htmlFor="password" className="text-[13px] mb-1.5 block">
              Password
            </label>
            <Input
              id="password"
              className="py-2 px-3.5 rounded min-h-10"
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              {...register("password", {
                required: "Password is required",
                pattern: {
                  value: passwordRules,
                  message: "Must be 8 characters with letters and numbers.",
                },
              })}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground mt-[13px]"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
            {errors.password && (
              <p className="text-xs text-primary mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          <Button type="submit" className="text-sm w-full">
            Create Account
          </Button>

          {/* social media login */}
          <div className="flex items-center justify-center gap-4">
            <Link
              to=""
              className="w-10 h-10 rounded-full border border-(--border100) flex items-center justify-center text-primary transition hover:text-white hover:bg-primary"
            >
              <IoLogoGoogle />
            </Link>
            <Link
              to=""
              className="w-10 h-10 rounded-full border border-(--border100) flex items-center justify-center text-primary transition hover:text-white hover:bg-primary"
            >
              <FaFacebookF />
            </Link>
            <Link
              to=""
              className="w-10 h-10 rounded-full border border-(--border100) flex items-center justify-center text-primary transition hover:text-white hover:bg-primary"
            >
              <RiTwitterXFill />
            </Link>
            <Link
              to=""
              className="w-10 h-10 rounded-full border border-(--border100) flex items-center justify-center text-primary transition hover:text-white hover:bg-primary"
            >
              <FaLinkedinIn />
            </Link>
          </div>

          {/* already have account */}
          <div className="flex items-center justify-center gap-1">
            <span className="text-[12px] sm:text-sm inline-block">
              Already have an account?
            </span>
            <Link
              to="/"
              className="text-[12px] sm:text-sm inline-block text-black font-primary font-semibold hover:text-primary"
            >
              Sign In
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
