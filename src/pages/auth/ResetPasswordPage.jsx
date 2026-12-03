import { useFormik } from "formik";
import { Link } from "react-router-dom";
import { FiMail, FiLock, FiKey } from "react-icons/fi";
import { MdVerifiedUser } from "react-icons/md";
import AuthInput from "../../components/auth/AuthInput";
import AuthButton from "../../components/auth/AuthButton";

export default function ResetPasswordPage() {
  const formik = useFormik({
    initialValues: {
      password: "",
      confirmPassword: "",
    },
    onSubmit: (values) => {
      console.log("Reset password:", values);
    },
  });

  return (
    <div className="w-full max-w-[440px] flex flex-col items-center">
      <div className="mb-3 inline-flex items-center gap-1.5 rounded-pill border border-auth-pill-border bg-auth-pill-bg px-3.5 py-1 text-xs font-medium text-auth-link">
        <FiKey className="h-3.5 w-3.5" />
        <span>Security Verification</span>
      </div>

      <h1 className="text-2xl font-bold text-ink-primary text-center">
        Reset Your Password
      </h1>
      <p className="mt-1.5 mb-6 text-xs text-ink-muted text-center max-w-sm">
        Enter your 6-digit OTP code and choose a new secure password for your
        vault.
      </p>

      <form
        onSubmit={formik.handleSubmit}
        className="w-full rounded-auth border border-border-subtle bg-auth-card p-8 shadow-modal space-y-4"
      >
        <div className="flex items-center justify-between rounded-lg border border-border-input bg-surface-input px-3.5 py-2.5 text-xs">
          <div className="flex items-center gap-2 text-ink-primary">
            <FiMail className="h-4 w-4 text-auth-link" />
            <span>alex@example.com</span>
          </div>
          <span className="inline-flex items-center gap-1 font-medium text-status-success">
            <MdVerifiedUser className="h-3.5 w-3.5" />
            <span>Verified Email</span>
          </span>
        </div>

        <AuthInput
          label="New Password"
          type="password"
          name="password"
          icon={FiLock}
          value={formik.values.password}
          onChange={formik.handleChange}
          placeholder="At least 8 characters"
        />

        <AuthInput
          label="Confirm New Password"
          type="password"
          name="confirmPassword"
          icon={FiLock}
          value={formik.values.confirmPassword}
          onChange={formik.handleChange}
          placeholder="Repeat your new password"
        />

        <AuthButton>
          <FiKey className="h-4 w-4" />
          <span>Reset Password</span>
        </AuthButton>

        <p className="pt-2 text-center text-xs text-ink-muted">
          Remember your credentials?{" "}
          <Link
            to="/login"
            className="font-semibold text-ink-primary hover:text-auth-link"
          >
            Sign In
          </Link>
        </p>
      </form>
    </div>
  );
}
