import { useState, useEffect, useRef } from "react";
import { Formik } from "formik";
import * as Yup from "yup";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiMail, FiLock, FiArrowRight } from "react-icons/fi";
import { MdOutlineShield } from "react-icons/md";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import AuthInput from "../../components/auth/AuthInput";
import AuthButton from "../../components/auth/AuthButton";
import { loginUser } from "../../components/auth/AuthApi";

const loginSchema = Yup.object({
  email: Yup.string()
    .email("Please enter a valid email address")
    .required("Email address is required"),
  password: Yup.string().required("Password is required"),
  remember: Yup.boolean(),
});

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTimerRef = useRef(null);

  const [apiError, setApiError] = useState("");
  const [loginSuccess, setLoginSuccess] = useState(
    location.state?.successMessage || "",
  );

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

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

      <Formik
        initialValues={{
          email: "",
          password: "",
          remember: false,
        }}
        validationSchema={loginSchema}
        onSubmit={async (values, { setSubmitting }) => {
          setApiError("");
          setLoginSuccess("");
          try {
            const res = await loginUser({
              email: values.email,
              password: values.password,
            });
            const token =
              res?.accessToken ||
              res?.token ||
              res?.data?.accessToken ||
              res?.data?.token;

            if (token) {
              localStorage.setItem("accessToken", token);
            }

            setLoginSuccess(
              res?.message || "Login successful! Redirecting to Home...",
            );

            redirectTimerRef.current = setTimeout(() => {
              navigate("/home", { replace: true });
            }, 2000);
          } catch (err) {
            setApiError(
              err.response?.data?.message ||
                "Invalid email or password. Please try again.",
            );
          } finally {
            setSubmitting(false);
          }
        }}
      >
        {({
          values,
          errors,
          touched,
          isSubmitting,
          handleChange,
          handleBlur,
          handleSubmit,
        }) => (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="w-full rounded-auth border border-border-subtle bg-auth-card p-8 shadow-modal space-y-4"
          >
            {loginSuccess && !apiError && (
              <div className="rounded-lg border border-status-success/40 bg-status-success/10 px-3.5 py-2.5 text-xs text-status-success">
                {loginSuccess}
              </div>
            )}

            {apiError && (
              <div className="rounded-lg border border-status-error/40 bg-status-error/10 px-3.5 py-2.5 text-xs text-status-error">
                {apiError}
              </div>
            )}

            <div>
              <AuthInput
                label="Email Address"
                type="email"
                name="email"
                icon={FiMail}
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="you@example.com"
              />
              {touched.email && errors.email && (
                <p className="mt-1 text-xs text-status-error">{errors.email}</p>
              )}
            </div>

            <div>
              <AuthInput
                label="Password"
                type="password"
                name="password"
                icon={FiLock}
                value={values.password}
                onChange={handleChange}
                onBlur={handleBlur}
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
              {touched.password && errors.password && (
                <p className="mt-1 text-xs text-status-error">
                  {errors.password}
                </p>
              )}
            </div>

            <label className="flex items-center gap-2 text-xs text-ink-muted cursor-pointer">
              <input
                type="checkbox"
                name="remember"
                checked={values.remember}
                onChange={handleChange}
                className="h-4 w-4 rounded-sm border-border-input bg-surface-input"
              />
              <span>Remember me on this device</span>
            </label>

            <AuthButton disabled={isSubmitting}>
              <span>{isSubmitting ? "Signing In..." : "Sign In"}</span>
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
        )}
      </Formik>
    </div>
  );
}
