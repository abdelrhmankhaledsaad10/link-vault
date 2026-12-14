import { useState } from "react";
import { Formik } from "formik";
import * as Yup from "yup";
import { Link, useNavigate } from "react-router-dom";
import {
  FiMail,
  FiSend,
  FiArrowRight,
  FiArrowLeft,
  FiKey,
} from "react-icons/fi";
import AuthInput from "../../components/auth/AuthInput";
import AuthButton from "../../components/auth/AuthButton";
import { forgotPasswordUser } from "../../components/auth/AuthApi";

const forgotPasswordSchema = Yup.object({
  email: Yup.string()
    .email("Please enter a valid email address")
    .required("Registered email is required"),
});

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [apiError, setApiError] = useState("");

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
        4-digit verification code to reset it.
      </p>

      <Formik
        initialValues={{ email: "" }}
        validationSchema={forgotPasswordSchema}
        onSubmit={async (values, { setSubmitting }) => {
          setApiError("");
          try {
            await forgotPasswordUser({ email: values.email });
            navigate("/reset-password", { state: { email: values.email } });
          } catch (err) {
            setApiError(
              err.response?.data?.message ||
                "Could not send reset code. Please check your email.",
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
            className="w-full rounded-auth border border-border-subtle bg-auth-card p-8 shadow-modal space-y-5"
          >
            {apiError && (
              <div className="rounded-lg border border-status-error/40 bg-status-error/10 px-3.5 py-2.5 text-xs text-status-error">
                {apiError}
              </div>
            )}

            <div>
              <AuthInput
                label="Registered Email"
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

            <AuthButton disabled={isSubmitting}>
              <FiSend className="h-4 w-4" />
              <span>
                {isSubmitting ? "Sending Code..." : "Send Verification Code"}
              </span>
              <FiArrowRight className="h-4 w-4" />
            </AuthButton>

            <div className="pt-1 flex justify-center text-xs">
              <Link
                to="/login"
                className="inline-flex items-center gap-1.5 text-ink-muted hover:text-ink-primary"
              >
                <FiArrowLeft className="h-3.5 w-3.5" />
                <span>Back to Sign In</span>
              </Link>
            </div>
          </form>
        )}
      </Formik>
    </div>
  );
}
