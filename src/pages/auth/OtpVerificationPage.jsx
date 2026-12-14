import { useState, useEffect } from "react";
import { Formik } from "formik";
import * as Yup from "yup";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FiMail,
  FiCheckCircle,
  FiArrowRight,
  FiArrowLeft,
  FiRefreshCw,
} from "react-icons/fi";
import { MdOutlineShield } from "react-icons/md";
import OtpBoxes from "../../components/auth/OtpBoxes";
import AuthButton from "../../components/auth/AuthButton";
import { verifyOtpUser, resendOtpUser } from "../../components/auth/AuthApi";

const MAX_RESEND_ATTEMPTS = 5;

const otpSchema = Yup.object({
  otp: Yup.array()
    .of(Yup.string().matches(/^\d$/, "Must be a digit").required())
    .test(
      "complete-otp",
      "Please enter all 4 digits",
      (arr) => Array.isArray(arr) && arr.join("").length === 4,
    ),
});

export default function OtpVerificationPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email || "";

  const [apiError, setApiError] = useState("");
  const [resendMessage, setResendMessage] = useState("");
  const [resendCount, setResendCount] = useState(0);
  const [remainingAttempts, setRemainingAttempts] =
    useState(MAX_RESEND_ATTEMPTS);
  const [isResendBlocked, setIsResendBlocked] = useState(false);
  const [isResending, setIsResending] = useState(false);

  useEffect(() => {
    if (!email) {
      navigate("/register", { replace: true });
    }
  }, [email, navigate]);

  const handleResendOtp = async () => {
    if (!email || isResendBlocked || isResending) return;
    setApiError("");
    setResendMessage("");
    setIsResending(true);

    try {
      const res = await resendOtpUser({ email });
      const nextCount = resendCount + 1;
      setResendCount(nextCount);

      const serverRemaining =
        res?.remainingAttempts ?? res?.data?.remainingAttempts;
      const computedRemaining =
        typeof serverRemaining === "number"
          ? serverRemaining
          : Math.max(0, MAX_RESEND_ATTEMPTS - nextCount);

      setRemainingAttempts(computedRemaining);
      setResendMessage(
        res?.message || "A new 4-digit verification code has been sent.",
      );

      if (computedRemaining <= 0 || nextCount >= MAX_RESEND_ATTEMPTS) {
        setIsResendBlocked(true);
      }
    } catch (err) {
      const status = err.response?.status;
      const msg =
        err.response?.data?.message || "Could not resend verification code.";
      if (status === 429) {
        setIsResendBlocked(true);
        setRemainingAttempts(0);
      }
      setApiError(msg);
    } finally {
      setIsResending(false);
    }
  };

  return (
    <div className="w-full max-w-[440px] flex flex-col items-center">
      <div className="mb-3 inline-flex items-center gap-1.5 rounded-pill border border-auth-pill-border bg-auth-pill-bg px-3.5 py-1 text-xs font-medium text-auth-link">
        <MdOutlineShield className="h-3.5 w-3.5" />
        <span>Identity Verification</span>
      </div>

      <h1 className="text-2xl font-bold text-ink-primary text-center">
        Enter verification code
      </h1>
      <p className="mt-1.5 mb-6 text-xs text-ink-muted text-center max-w-sm">
        We sent a 4-digit confirmation code to your email. Enter it below to
        verify your account.
      </p>

      <Formik
        initialValues={{ otp: ["", "", "", ""] }}
        validationSchema={otpSchema}
        onSubmit={async (values, { setSubmitting }) => {
          setApiError("");
          setResendMessage("");
          try {
            const res = await verifyOtpUser({
              email,
              otp: values.otp.join(""),
            });
            navigate("/login", {
              state: {
                successMessage:
                  res?.message || "Email verified! Please sign in to continue.",
              },
            });
          } catch (err) {
            setApiError(
              err.response?.data?.message ||
                "Invalid or expired OTP code. Please try again.",
            );
          } finally {
            setSubmitting(false);
          }
        }}
      >
        {({
          values,
          errors,
          submitCount,
          isSubmitting,
          setFieldValue,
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

            {resendMessage && (
              <div className="rounded-lg border border-status-success/40 bg-status-success/10 px-3.5 py-2.5 text-xs text-status-success">
                {resendMessage}
              </div>
            )}

            <div className="flex items-center justify-between rounded-lg border border-border-input bg-surface-input px-3.5 py-2.5 text-xs">
              <div className="flex items-center gap-2 text-ink-primary truncate">
                <FiMail className="h-4 w-4 shrink-0 text-auth-link" />
                <span className="truncate">{email}</span>
              </div>
              <Link
                to="/register"
                className="font-medium text-auth-link hover:text-auth-link-hover shrink-0 ml-2"
              >
                Change
              </Link>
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

            <div className="rounded-lg border border-border-subtle bg-surface-subtle py-2.5 px-3 text-center text-xs text-ink-muted space-y-1">
              <div>
                Didn&apos;t get a code?{" "}
                <button
                  type="button"
                  onClick={handleResendOtp}
                  disabled={isResendBlocked || isResending}
                  className="inline-flex items-center gap-1 font-semibold text-auth-link hover:text-auth-link-hover disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  <FiRefreshCw
                    className={`h-3 w-3 ${isResending ? "animate-spin" : ""}`}
                  />
                  <span>
                    {isResendBlocked
                      ? "Resend Blocked (1h)"
                      : isResending
                        ? "Sending..."
                        : "Resend OTP"}
                  </span>
                </button>
              </div>
              <p className="text-micro text-ink-muted">
                Remaining resend attempts:{" "}
                <span className="font-semibold text-ink-primary">
                  {remainingAttempts}
                </span>{" "}
                / {MAX_RESEND_ATTEMPTS}
              </p>
            </div>

            <AuthButton disabled={isSubmitting}>
              <FiCheckCircle className="h-4 w-4" />
              <span>{isSubmitting ? "Verifying..." : "Verify & Continue"}</span>
              <FiArrowRight className="h-4 w-4" />
            </AuthButton>

            <div className="pt-1 flex justify-center text-xs">
              <Link
                to="/register"
                className="inline-flex items-center gap-1.5 text-ink-muted hover:text-ink-primary"
              >
                <FiArrowLeft className="h-3.5 w-3.5" />
                <span>Back to Sign Up</span>
              </Link>
            </div>
          </form>
        )}
      </Formik>
    </div>
  );
}
