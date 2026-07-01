import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import logo from "@/assets/black-logo.png";
import { Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

type ForgotPasswordFormValues = {
  email?: string;
  phone?: string;
  otp?: string;
  newPassword?: string;
  confirmPassword?: string;
};

const passwordRegex = /^(?=.*\d)(?=.*[A-Za-z]).{8,}$/;

const ForgotPassword = () => {
  const [method, setMethod] = useState<"email" | "phone">("email");
  const [step, setStep] = useState<"request" | "verify" | "reset" | "done">(
    "request",
  );
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    handleSubmit,
    register,
    watch,
    formState: { errors },
  } = useForm<ForgotPasswordFormValues>({
    defaultValues: {
      email: "",
      phone: "",
      otp: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  const password = watch("newPassword");

  const handleRequest = (data: ForgotPasswordFormValues) => {
    const payload =
      method === "email" ? { email: data.email } : { phone: data.phone };

    console.log("Request payload:", payload);
    toast.success(`OTP / reset link sent to your ${method}`);
    setStep("verify");
  };

  const handleVerify = (data: ForgotPasswordFormValues) => {
    console.log("Verifying OTP:", data.otp);
    toast.success("OTP verified! Please set your new password.");
    setStep("reset");
  };

  const handleReset = (data: ForgotPasswordFormValues) => {
    const payload = {
      newPassword: data.newPassword,
      confirmPassword: data.confirmPassword,
    };

    console.log("Reset password payload:", payload);
    toast.success("Your password has been reset successfully!");
    setStep("done");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-primary font-primary p-4 overflow-hidden relative">
      {/* Bubble animation */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {Array.from({ length: 15 }).map((_, i) => (
          <span key={i} className={`bubble bubble-${i + 1}`} />
        ))}
      </div>
      <ToastContainer position="top-right" />
      <div className="w-full max-w-md bg-white border rounded-2xl p-6 md:p-12 shadow-lg animate-fadeIn overflow-hidden relative z-50">
        {/* Logo */}
        <div className="flex mb-6">
          <img src={logo} alt="Logo" className="h-12" />
        </div>

        {/* Title */}
        <h2 className="text-xl md:text-2xl font-semibold mb-1 text-gray-800">
          Forgot Password!
        </h2>
        <p className="text-sm md:text-base">Please Enter Your Email Or Phone</p>

        {step === "request" && (
          <>
            <div className="flex gap-2 my-6">
              {["email", "phone"].map((m) => (
                <button
                  key={m}
                  type="button"
                  className={`px-5 py-2 rounded-full text-sm transition cursor-pointer ${
                    method === m
                      ? "bg-primary text-white shadow-md"
                      : "bg-gray-200 text-gray-700 hover:bg-primary hover:text-white"
                  }`}
                  onClick={() => setMethod(m as "email" | "phone")}
                >
                  {m === "email" ? "Email" : "Phone"}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit(handleRequest)}>
              <div className="space-y-2">
                <p className="text-sm text-gray">
                  {method === "email" ? "Email" : "Phone Number"}
                </p>

                {method === "email" ? (
                  <div>
                    <Input
                      type="email"
                      placeholder="Email address"
                      className="rounded"
                      {...register("email", {
                        required: "Email is required",
                      })}
                    />
                    {errors.email && (
                      <p className="text-xs text-primary mt-1">
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                ) : (
                  <div>
                    <Input
                      type="tel"
                      placeholder="Phone number"
                      className="rounded"
                      {...register("phone", {
                        required: "Phone number is required",
                        minLength: {
                          value: 10,
                          message: "Invalid phone number",
                        },
                      })}
                    />
                    {errors.phone && (
                      <p className="text-xs text-primary mt-1">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>
                )}
              </div>

              <Button type="submit" className="w-full mt-4 rounded">
                {method === "email" ? "Send OTP" : "Send OTP"}
              </Button>
            </form>
          </>
        )}

        {step === "verify" && (
          <form className="space-y-4" onSubmit={handleSubmit(handleVerify)}>
            <p className="text-sm text-gray mt-2">
              Enter the OTP sent to your {method}.
            </p>

            <Input
              type="text"
              placeholder="OTP"
              className="rounded"
              {...register("otp", { required: "OTP is required" })}
            />
            {errors.otp && (
              <p className="text-xs text-primary mt-1">{errors.otp.message}</p>
            )}

            <Button type="submit" className="w-full rounded">
              Verify OTP
            </Button>
          </form>
        )}

        {step === "reset" && (
          <form className="space-y-4" onSubmit={handleSubmit(handleReset)}>
            <p className="text-sm text-gray mt-4">
              Set your new password. Minimum 8 characters with letters and
              numbers.
            </p>

            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="New password"
                className="rounded"
                {...register("newPassword", {
                  required: "Password is required",
                  pattern: {
                    value: passwordRegex,
                    message:
                      "Must be at least 8 characters with letters and numbers",
                  },
                })}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
              {errors.newPassword && (
                <p className="text-xs text-primary mt-1">
                  {errors.newPassword.message}
                </p>
              )}
            </div>

            <div className="relative">
              <Input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm password"
                className="rounded"
                {...register("confirmPassword", {
                  required: "Confirm your password",
                  validate: (value) =>
                    value === password || "Passwords do not match",
                })}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray"
              >
                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
              {errors.confirmPassword && (
                <p className="text-xs text-primary mt-1">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            <Button type="submit" className="w-full rounded">
              Set New Password
            </Button>
          </form>
        )}

        {step === "done" && (
          <div className="mt-6 space-y-4">
            <p className="text-green-600 text-base font-medium">
              Password reset successfully!
            </p>
            <Link
              to="/"
              className="bg-primary rounded py-2 px-5 text-sm text-white"
            >
              Back to Login Page
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
