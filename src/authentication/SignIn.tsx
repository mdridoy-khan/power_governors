import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Eye, EyeOff } from "lucide-react";
import logo from "@/assets/black-logo.png";
import { Link, useNavigate } from "react-router-dom";
import { FaLinkedinIn } from "react-icons/fa6";
import { RiTwitterXFill } from "react-icons/ri";
import { FaFacebookF } from "react-icons/fa";
import { IoLogoGoogle } from "react-icons/io";
import useAxios from "@/hooks/useAxios";
import { useDispatch } from "react-redux";
import { setAuth } from "@/lib/redux/features/auth-slice";

type LoginFormValues = {
  email: string;
  password: string;
  rememberMe: boolean;
};

const SignIn = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const axios = useAxios()
  const dispatch = useDispatch()
  const {
    handleSubmit,
    control,
    register,
    formState: { errors },
  } = useForm<LoginFormValues>({
    defaultValues: {
      email: "admin@gmail.com",
      password: "password",
      rememberMe: false,
    },
  });

  const onSubmit = async (data: LoginFormValues) => {
    try {
      const res = await axios.post("/login", {
        email: data.email,
        password: data.password,
      })
      console.log(res.data?.data, "response")
      dispatch(setAuth(res.data?.data))
      navigate("/");

    } catch (error: any) {
      console.log(error.message)
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-primary font-primary relative overflow-hidden">
      {/* Bubble animation */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {Array.from({ length: 15 }).map((_, i) => (
          <span key={i} className={`bubble bubble-${i + 1}`} />
        ))}
      </div>

      <div className="w-full max-w-md bg-white border rounded-xl p-6 md:p-12 shadow-sm overflow-y-scroll mx-4 relative z-50 scrollbar-hide my-6">
        {/* Logo */}
        <div className="mb-4">
          <img src={logo} alt="Logo" className="h-10" />
        </div>

        {/* Title */}
        <h2 className="text-xl md:text-2xl font-semibold">Welcome back!</h2>

        {/* Sign up link */}
        <p className="text-sm text-muted-foreground mt-1">
          Please sign in to continue.{" "}
        </p>
        {/* form body */}
        <div className="border border-(--border100) rounded-md p-4 mt-4">
          {/* Form */}
          <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
            {/* Email */}
            <div>
              <label htmlFor="email" className="text-[13px] mb-1.5 block">
                Email
              </label>
              <Input
                type="email"
                id="email"
                placeholder="Email address"
                {...register("email", { required: "Email is required" })}
                className="text-[12px] sm:text-sm"
              />
              {errors.email && (
                <p className="text-xs text-primary mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div className="relative">
              <label htmlFor="password" className="text-[13px] mb-1.5 block">
                Password
              </label>
              <Input
                type={showPassword ? "text" : "password"}
                id="password"
                placeholder="Password"
                {...register("password", { required: "Password is required" })}
                className="text-[12px] sm:text-sm"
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

            {/* Remember me Forgot password */}
            <div className="flex items-center justify-between">
              <Controller
                name="rememberMe"
                control={control}
                render={({ field }) => (
                  <label className="flex items-center gap-2 text-sm">
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                    Remember me
                  </label>
                )}
              />
            </div>

            {/* Sign in button */}
            <Button type="submit" className="w-full text-sm">
              Sign In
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
          </form>
        </div>
        <div className="flex items-center flex-col gap-1 mt-4">
          <Link
            to="/forgot-password"
            className="text-[12px] sm:text-sm font-semibold font-primary text-black hover:text-primary"
          >
            Forgot password?
          </Link>
          <div className="flex items-center gap-1">
            <span className="text-[12px] sm:text-sm inline-block">
              Don't have an account?
            </span>
            <Link
              to="/sign-up"
              className="text-[12px] sm:text-sm inline-block text-black font-primary font-semibold hover:text-primary"
            >
              Create an Account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
