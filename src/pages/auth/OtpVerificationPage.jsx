import { useFormik } from "formik";
import { Link } from "react-router-dom";
import {
  FiMail,
  FiCheckCircle,
  FiArrowRight,
  FiArrowLeft,
} from "react-icons/fi";
import { MdOutlineShield } from "react-icons/md";
import OtpBoxes from "../../components/auth/OtpBoxes";
import AuthButton from "../../components/auth/AuthButton";

export default function OtpVerificationPage() {
  const formik = useFormik({
    initialValues: {
      otp: ["", "", "", "", "", ""],
    },
    onSubmit: (values) => {
      console.log("OTP:", values.otp.join(""));
    },
  });

  const handleOtpChange = (nextOtp) => {
    formik.setFieldValue("otp", nextOtp);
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
        We sent a 6-digit confirmation code to your email. Enter it below to
        verify your identity.
      </p>

      <form
        onSubmit={formik.handleSubmit}
        className="w-full rounded-auth border border-border-subtle bg-auth-card p-8 shadow-modal space-y-5"
      >
        <div className="flex items-center justify-between rounded-lg border border-border-input bg-surface-input px-3.5 py-2.5 text-xs">
          <div className="flex items-center gap-2 text-ink-primary">
            <FiMail className="h-4 w-4 text-auth-link" />
            <span>alex@example.com</span>
          </div>
          <Link
            to="/forgot-password"
            className="font-medium text-auth-link hover:text-auth-link-hover"
          >
            Change
          </Link>
        </div>

        <div className="space-y-2">
          <p className="text-center text-micro font-semibold tracking-wider uppercase text-ink-muted">
            6-Digit Security Code
          </p>
          <OtpBoxes otp={formik.values.otp} setOtp={handleOtpChange} />
        </div>

        <div className="rounded-lg border border-border-subtle bg-surface-subtle py-2.5 px-3 text-center text-xs text-ink-muted">
          Didn&apos;t get a code? Resend in{" "}
          <span className="font-semibold text-ink-primary">00:36</span>
        </div>

        <AuthButton>
          <FiCheckCircle className="h-4 w-4" />
          <span>Verify &amp; Continue</span>
          <FiArrowRight className="h-4 w-4" />
        </AuthButton>

        <div className="pt-1 flex flex-col items-center gap-2 text-xs">
          <Link
            to="/reset-password"
            className="text-auth-link hover:text-auth-link-hover"
          >
            Continue to Reset Password
          </Link>

          <Link
            to="/forgot-password"
            className="inline-flex items-center gap-1.5 text-ink-muted hover:text-ink-primary"
          >
            <FiArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Request Code</span>
          </Link>
        </div>
      </form>
    </div>
  );
}
