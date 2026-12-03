import { useFormik } from "formik";
import { Link } from "react-router-dom";
import {
  FiMail,
  FiSend,
  FiArrowRight,
  FiArrowLeft,
  FiKey,
} from "react-icons/fi";
import AuthInput from "../../components/auth/AuthInput";
import AuthButton from "../../components/auth/AuthButton";

export default function ForgotPasswordPage() {
  const formik = useFormik({
    initialValues: {
      email: "",
    },
    onSubmit: (values) => {
      console.log("Forgot password:", values);
    },
  });

  return (
    <div className="w-full max-w-[440px] flex flex-col items-center">
      <div className="mb-3 inline-flex items-center gap-1.5 rounded-pill border border-auth-pill-border bg-auth-pill-bg px-3.5 py-1 text-xs font-medium text-auth-link">
        <FiKey className="h-3.5 w-3.5" />
        <span>Password Recovery</span>
      </div>

      <h1 className="text-2xl font-bold text-ink-primary text-center">
        Reset your password
      </h1>
      <p className="mt-1.5 mb-6 text-xs text-ink-muted text-center max-w-sm">
        Forgot your password? Enter your email address and we will send you a
        6-digit verification code to reset it.
      </p>

      <form
        onSubmit={formik.handleSubmit}
        className="w-full rounded-auth border border-border-subtle bg-auth-card p-8 shadow-modal space-y-5"
      >
        <AuthInput
          label="Registered Email"
          type="email"
          name="email"
          icon={FiMail}
          value={formik.values.email}
          onChange={formik.handleChange}
          placeholder="you@domain.com"
        />

        <AuthButton>
          <FiSend className="h-4 w-4" />
          <span>Send Verification Code</span>
          <FiArrowRight className="h-4 w-4" />
        </AuthButton>

        <div className="pt-1 flex flex-col items-center gap-2 text-xs">
          <Link
            to="/verify-otp"
            className="text-auth-link hover:text-auth-link-hover"
          >
            Already have a code? Verify OTP
          </Link>

          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 text-ink-muted hover:text-ink-primary"
          >
            <FiArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Sign In</span>
          </Link>
        </div>
      </form>
    </div>
  );
}
