import { useState } from "react";
import { Formik } from "formik";
import * as Yup from "yup";
import { Link, useNavigate } from "react-router-dom";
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
import { signupUser } from "../../components/auth/AuthApi";

const PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

const passwordRule = Yup.string()
  .min(8, "Password must be at least 8 characters")
  .matches(
    PASSWORD_REGEX,
    "Must include uppercase, lowercase, number, and special character (@$!%*?&)",
  )
  .required("Password is required");

const registerSchema = Yup.object({
  name: Yup.string()
    .min(2, "Full name must be at least 2 characters")
    .required("Full name is required"),
  email: Yup.string()
    .email("Please enter a valid email address")
    .required("Email address is required"),
  password: passwordRule,
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords must match")
    .required("Please confirm your password"),
  agree: Yup.boolean().oneOf(
    [true],
    "You must agree to the Terms of Service and Privacy Policy",
  ),
});

export default function RegisterPage() {
  const navigate = useNavigate();
  const [apiError, setApiError] = useState("");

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

      <Formik
        initialValues={{
          name: "",
          email: "",
          password: "",
          confirmPassword: "",
          agree: false,
        }}
        validationSchema={registerSchema}
        onSubmit={async (values, { setSubmitting }) => {
          setApiError("");
          try {
            await signupUser({
              name: values.name,
              email: values.email,
              password: values.password,
              confirmPassword: values.confirmPassword,
            });
            navigate("/verify-otp", { state: { email: values.email } });
          } catch (err) {
            setApiError(
              err.response?.data?.message || "Signup failed. Please try again.",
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
            {apiError && (
              <div className="rounded-lg border border-status-error/40 bg-status-error/10 px-3.5 py-2.5 text-xs text-status-error">
                {apiError}
              </div>
            )}

            <div>
              <AuthInput
                label="Full Name"
                name="name"
                icon={FiUser}
                value={values.name}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Sarah Connor"
              />
              {touched.name && errors.name && (
                <p className="mt-1 text-xs text-status-error">{errors.name}</p>
              )}
            </div>

            <div>
              <AuthInput
                label="Email Address"
                type="email"
                name="email"
                icon={FiMail}
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="you@domain.com"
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
                placeholder="Min 8 chars, Aa1@"
              />
              {touched.password && errors.password && (
                <p className="mt-1 text-xs text-status-error">
                  {errors.password}
                </p>
              )}
            </div>

            <div>
              <AuthInput
                label="Confirm Password"
                type="password"
                name="confirmPassword"
                icon={FiLock}
                value={values.confirmPassword}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Repeat your password"
              />
              {touched.confirmPassword && errors.confirmPassword && (
                <p className="mt-1 text-xs text-status-error">
                  {errors.confirmPassword}
                </p>
              )}
            </div>

            <div>
              <label className="flex items-center gap-2 text-xs text-ink-muted cursor-pointer">
                <input
                  type="checkbox"
                  name="agree"
                  checked={values.agree}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className="h-4 w-4 rounded-sm border-border-input bg-surface-input"
                />
                <span>
                  I agree to LinkVault&apos;s{" "}
                  <span className="text-ink-secondary underline">
                    Terms of Service
                  </span>{" "}
                  and{" "}
                  <span className="text-ink-secondary underline">
                    Privacy Policy
                  </span>
                  .
                </span>
              </label>
              {touched.agree && errors.agree && (
                <p className="mt-1 text-xs text-status-error">{errors.agree}</p>
              )}
            </div>

            <AuthButton disabled={isSubmitting}>
              <FiUserPlus className="h-4 w-4" />
              <span>
                {isSubmitting ? "Creating Account..." : "Create Account"}
              </span>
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
        )}
      </Formik>
    </div>
  );
}
