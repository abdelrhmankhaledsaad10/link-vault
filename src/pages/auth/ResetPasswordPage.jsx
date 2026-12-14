import { useState, useEffect } from "react";
import { Formik } from "formik";
import * as Yup from "yup";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiMail, FiLock, FiKey } from "react-icons/fi";
import { MdVerifiedUser } from "react-icons/md";
import OtpBoxes from "../../components/auth/OtpBoxes";
import AuthInput from "../../components/auth/AuthInput";
import AuthButton from "../../components/auth/AuthButton";
import { resetPasswordUser } from "../../components/auth/AuthApi";

const PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

const passwordRule = Yup.string()
  .min(8, "Password must be at least 8 characters")
  .matches(
    PASSWORD_REGEX,
    "Must include uppercase, lowercase, number, and special character (@$!%*?&)",
  )
  .required("Password is required");

const resetPasswordSchema = Yup.object({
  otp: Yup.array()
    .of(Yup.string().matches(/^\d$/, "Must be a digit").required())
    .test(
      "complete-otp",
      "Please enter the 4-digit verification code",
      (arr) => Array.isArray(arr) && arr.join("").length === 4,
    ),
  newPassword: passwordRule,
  confirmNewPassword: Yup.string()
    .oneOf([Yup.ref("newPassword")], "Passwords must match")
    .required("Please confirm your new password"),
});

export default function ResetPasswordPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email || "";
  const [apiError, setApiError] = useState("");

  useEffect(() => {
    if (!email) {
      navigate("/forgot-password", { replace: true });
    }
  }, [email, navigate]);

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
        Enter your 4-digit OTP code and choose a new secure password for your
        vault.
      </p>

      <Formik
        initialValues={{
          otp: ["", "", "", ""],
          newPassword: "",
          confirmNewPassword: "",
        }}
        validationSchema={resetPasswordSchema}
        onSubmit={async (values, { setSubmitting }) => {
          setApiError("");
          try {
            const res = await resetPasswordUser({
              email,
              otp: values.otp.join(""),
              newPassword: values.newPassword,
              confirmNewPassword: values.confirmNewPassword,
            });
            navigate("/login", {
              state: {
                successMessage:
                  res?.message ||
                  "Password reset successfully! Please sign in.",
              },
            });
          } catch (err) {
            setApiError(
              err.response?.data?.message ||
                "Failed to reset password. Check your OTP and try again.",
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
          submitCount,
          isSubmitting,
          setFieldValue,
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

            <div className="flex items-center justify-between rounded-lg border border-border-input bg-surface-input px-3.5 py-2.5 text-xs">
              <div className="flex items-center gap-2 text-ink-primary truncate">
                <FiMail className="h-4 w-4 shrink-0 text-auth-link" />
                <span className="truncate">{email}</span>
              </div>
              <span className="inline-flex items-center gap-1 font-medium text-status-success shrink-0 ml-2">
                <MdVerifiedUser className="h-3.5 w-3.5" />
                <span>Code Sent</span>
              </span>
            </div>

            <div className="space-y-2">
              <p className="text-center text-micro font-semibold tracking-wider uppercase text-ink-muted">
                4-Digit Security Code
              </p>
              <OtpBoxes
                otp={values.otp}
                setOtp={(nextOtp) => setFieldValue("otp", nextOtp)}
              />
              {submitCount > 0 && typeof errors.otp === "string" && (
                <p className="text-center text-xs text-status-error">
                  {errors.otp}
                </p>
              )}
            </div>

            <div>
              <AuthInput
                label="New Password"
                type="password"
                name="newPassword"
                icon={FiLock}
                value={values.newPassword}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Min 8 chars, Aa1@"
              />
              {touched.newPassword && errors.newPassword && (
                <p className="mt-1 text-xs text-status-error">
                  {errors.newPassword}
                </p>
              )}
            </div>

            <div>
              <AuthInput
                label="Confirm New Password"
                type="password"
                name="confirmNewPassword"
                icon={FiLock}
                value={values.confirmNewPassword}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Repeat your new password"
              />
              {touched.confirmNewPassword && errors.confirmNewPassword && (
                <p className="mt-1 text-xs text-status-error">
                  {errors.confirmNewPassword}
                </p>
              )}
            </div>

            <AuthButton disabled={isSubmitting}>
              <FiKey className="h-4 w-4" />
              <span>{isSubmitting ? "Resetting..." : "Reset Password"}</span>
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
        )}
      </Formik>
    </div>
  );
}
