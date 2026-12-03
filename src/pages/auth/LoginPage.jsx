import { useFormik } from "formik";
import { Link } from "react-router-dom";
import { FiMail, FiLock, FiArrowRight } from "react-icons/fi";
import { MdOutlineShield } from "react-icons/md";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import AuthInput from "../../components/auth/AuthInput";
import AuthButton from "../../components/auth/AuthButton";

export default function LoginPage() {
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
      remember: false,
    },
    onSubmit: (values) => {
      console.log("Login:", values);
    },
  });

  return (
    <div className="w-full max-w-[440px] flex flex-col items-center">
      <div className="mb-3 inline-flex items-center gap-1.5 rounded-pill border border-auth-pill-border bg-auth-pill-bg px-3.5 py-1 text-xs font-medium text-auth-link">
        <MdOutlineShield className="h-3.5 w-3.5" />
        <span>Secure Sign In</span>
      </div>

      <h1 className="text-2xl font-bold text-ink-primary text-center">
        Welcome back
      </h1>
      <p className="mt-1.5 mb-6 text-xs text-ink-muted text-center max-w-sm">
        Sign in to your LinkVault account to access your saved links and
        collections.
      </p>

      <form
        onSubmit={formik.handleSubmit}
        className="w-full rounded-auth border border-border-subtle bg-auth-card p-8 shadow-modal space-y-4"
      >
        <AuthInput
          label="Email Address"
          type="email"
          name="email"
          icon={FiMail}
          value={formik.values.email}
          onChange={formik.handleChange}
          placeholder="you@example.com"
        />

        <AuthInput
          label="Password"
          type="password"
          name="password"
          icon={FiLock}
          value={formik.values.password}
          onChange={formik.handleChange}
          placeholder="••••••••"
          rightLink={
            <Link
              to="/forgot-password"
              className="text-xs text-auth-link hover:text-auth-link-hover"
            >
              Forgot password?
            </Link>
          }
        />

        <label className="flex items-center gap-2 text-xs text-ink-muted cursor-pointer">
          <input
            type="checkbox"
            name="remember"
            checked={formik.values.remember}
            onChange={formik.handleChange}
            className="h-4 w-4 rounded-sm border-border-input bg-surface-input"
          />
          <span>Remember me on this device</span>
        </label>

        <AuthButton>
          <span>Sign In</span>
          <FiArrowRight className="h-4 w-4" />
        </AuthButton>

        <div className="pt-1 flex items-center gap-3 text-micro uppercase tracking-wider text-ink-muted">
          <span className="h-px flex-1 bg-border-subtle" />
          <span>Or continue with</span>
          <span className="h-px flex-1 bg-border-subtle" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => console.log("Google sign in")}
            className="flex items-center justify-center gap-2 rounded-lg border border-border-input bg-surface-input py-2.5 px-3 text-xs font-medium text-ink-primary hover:bg-surface-hover transition cursor-pointer"
          >
            <FcGoogle className="h-4 w-4" />
            <span>Google</span>
          </button>

          <button
            type="button"
            onClick={() => console.log("GitHub sign in")}
            className="flex items-center justify-center gap-2 rounded-lg border border-border-input bg-surface-input py-2.5 px-3 text-xs font-medium text-ink-primary hover:bg-surface-hover transition cursor-pointer"
          >
            <FaGithub className="h-4 w-4" />
            <span>GitHub</span>
          </button>
        </div>

        <p className="pt-2 text-center text-xs text-ink-muted">
          Don&apos;t have an account?{" "}
          <Link
            to="/register"
            className="inline-flex items-center gap-1 font-semibold text-ink-primary hover:text-auth-link"
          >
            <span>Create one now</span>
            <FiArrowRight className="h-3 w-3" />
          </Link>
        </p>
      </form>
    </div>
  );
}
