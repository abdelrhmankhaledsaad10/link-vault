import { useFormik } from "formik";
import { Link } from "react-router-dom";
import {
  FiUser,
  FiMail,
  FiLock,
  FiUserPlus,
  FiArrowRight,
} from "react-icons/fi";
import { HiOutlineSparkles } from "react-icons/hi2";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import AuthInput from "../../components/auth/AuthInput";
import AuthButton from "../../components/auth/AuthButton";

export default function RegisterPage() {
  const formik = useFormik({
    initialValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
      agree: false,
    },
    onSubmit: (values) => {
      console.log("Register:", values);
    },
  });

  return (
    <div className="w-full max-w-[440px] flex flex-col items-center">
      <div className="mb-3 inline-flex items-center gap-1.5 rounded-pill border border-auth-pill-border bg-auth-pill-bg px-3.5 py-1 text-xs font-medium text-auth-link">
        <HiOutlineSparkles className="h-3.5 w-3.5" />
        <span>Free Vault Account</span>
      </div>

      <h1 className="text-2xl font-bold text-ink-primary text-center">
        Create your account
      </h1>
      <p className="mt-1.5 mb-6 text-xs text-ink-muted text-center max-w-sm">
        Join LinkVault to store, tag, and organize all your essential bookmarks
        in one secure vault.
      </p>

      <form
        onSubmit={formik.handleSubmit}
        className="w-full rounded-auth border border-border-subtle bg-auth-card p-8 shadow-modal space-y-4"
      >
        <AuthInput
          label="Full Name"
          name="fullName"
          icon={FiUser}
          value={formik.values.fullName}
          onChange={formik.handleChange}
          placeholder="Sarah Connor"
        />

        <AuthInput
          label="Email Address"
          type="email"
          name="email"
          icon={FiMail}
          value={formik.values.email}
          onChange={formik.handleChange}
          placeholder="you@domain.com"
        />

        <AuthInput
          label="Password"
          type="password"
          name="password"
          icon={FiLock}
          value={formik.values.password}
          onChange={formik.handleChange}
          placeholder="At least 8 characters"
        />

        <AuthInput
          label="Confirm Password"
          type="password"
          name="confirmPassword"
          icon={FiLock}
          value={formik.values.confirmPassword}
          onChange={formik.handleChange}
          placeholder="Repeat your password"
        />

        <label className="flex items-center gap-2 text-xs text-ink-muted cursor-pointer">
          <input
            type="checkbox"
            name="agree"
            checked={formik.values.agree}
            onChange={formik.handleChange}
            className="h-4 w-4 rounded-sm border-border-input bg-surface-input"
          />
          <span>
            I agree to LinkVault&apos;s{" "}
            <span className="text-ink-secondary underline">
              Terms of Service
            </span>{" "}
            and{" "}
            <span className="text-ink-secondary underline">Privacy Policy</span>
            .
          </span>
        </label>

        <AuthButton>
          <FiUserPlus className="h-4 w-4" />
          <span>Create Account</span>
        </AuthButton>

        <div className="pt-1 flex items-center gap-3 text-micro uppercase tracking-wider text-ink-muted">
          <span className="h-px flex-1 bg-border-subtle" />
          <span>Or sign up with</span>
          <span className="h-px flex-1 bg-border-subtle" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => console.log("Google sign up")}
            className="flex items-center justify-center gap-2 rounded-lg border border-border-input bg-surface-input py-2.5 px-3 text-xs font-medium text-ink-primary hover:bg-surface-hover transition cursor-pointer"
          >
            <FcGoogle className="h-4 w-4" />
            <span>Google</span>
          </button>

          <button
            type="button"
            onClick={() => console.log("GitHub sign up")}
            className="flex items-center justify-center gap-2 rounded-lg border border-border-input bg-surface-input py-2.5 px-3 text-xs font-medium text-ink-primary hover:bg-surface-hover transition cursor-pointer"
          >
            <FaGithub className="h-4 w-4" />
            <span>GitHub</span>
          </button>
        </div>

        <p className="pt-2 text-center text-xs text-ink-muted">
          Already have an account?{" "}
          <Link
            to="/login"
            className="inline-flex items-center gap-1 font-semibold text-ink-primary hover:text-auth-link"
          >
            <span>Sign In</span>
            <FiArrowRight className="h-3 w-3" />
          </Link>
        </p>
      </form>
    </div>
  );
}
