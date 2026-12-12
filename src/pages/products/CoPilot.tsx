import React, { useState } from "react";
import "./CoPilot.css";

type AuthMode = "login" | "signup" | "forgot" | "phone";

const Copilot: React.FC = () => {
  const [mode, setMode] = useState<AuthMode>("login");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [fullName, setFullName] = useState<string>("");
  const [companyName, setCompanyName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [otpSent, setOtpSent] = useState<boolean>(false);
  const [otp, setOtp] = useState<string>("");
  const [statusMessage, setStatusMessage] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const resetFeedback = () => {
    setStatusMessage("");
    setErrorMessage("");
  };

  const switchMode = (next: AuthMode) => {
    resetFeedback();
    setOtpSent(false);
    setOtp("");
    setMode(next);
  };

  const handleLoginSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    resetFeedback();
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
    if (!emailRegex.test(email.trim())) {
      setErrorMessage("Please enter a valid Email ID.");
      return;
    }
    if (!password || password.length < 6) {
      setErrorMessage("Please enter your password (minimum 6 characters).");
      return;
    }
    setStatusMessage("Authenticating with Shiprocket Dashboard...");
  };

  const handleSignupSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    resetFeedback();
    if (!fullName.trim() || !email.trim() || !phone.trim() || password.length < 6) {
      setErrorMessage("Please complete all required fields to create your account.");
      return;
    }
    setStatusMessage("Account created! Redirecting to your Shiprocket Dashboard...");
  };

  const handleForgotSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    resetFeedback();
    if (!email.trim()) {
      setErrorMessage("Please enter your registered Email ID.");
      return;
    }
    setStatusMessage(`Password reset link sent to ${email.trim()}.`);
  };

  const handlePhoneSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    resetFeedback();
    if (!/^\d{10}$/.test(phone.trim())) {
      setErrorMessage("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (!otpSent) {
      setOtpSent(true);
      setStatusMessage(`OTP sent to +91 ${phone.trim()}.`);
      return;
    }
    if (otp.trim().length < 4) {
      setErrorMessage("Please enter the OTP received on your phone.");
      return;
    }
    setStatusMessage("Phone verified! Logging into Shiprocket Dashboard...");
  };

  return (
    <div className="srl-page">
      <div className="srl-scroll-wrap">
        {/* Top Shiprocket Logo */}
        <header className="srl-logo-row">
          <a
            href="/"
            aria-label="Shiprocket Home"
            onClick={(e) => {
              e.preventDefault();
              switchMode("login");
            }}
          >
            <img
              src="https://app.shiprocket.in/sr_login/assets/images/srlogo.svg"
              alt="Shiprocket"
              width={200}
              height={42}
              className="srl-logo"
            />
          </a>
        </header>

        {/* Main Card Container */}
        <main className="srl-card-shell">
          <div className="srl-card">
            {mode === "login" && (
              <>
                <h1 className="srl-heading">Login To Shiprocket Using</h1>

                {/* Social & Quick Login Buttons */}
                <div className="srl-social-grid">
                  <button
                    type="button"
                    className="srl-social-btn"
                    onClick={() => {
                      resetFeedback();
                      setStatusMessage("Connecting to Google Sign-In...");
                    }}
                  >
                    <span className="srl-social-icon-circle">
                      <img
                        src="https://app.shiprocket.in/sr_login/assets/images/google.png"
                        alt="Google"
                        width={20}
                        height={20}
                      />
                    </span>
                    <span className="srl-social-label">Google</span>
                  </button>

                  <button
                    type="button"
                    className="srl-social-btn"
                    onClick={() => {
                      resetFeedback();
                      setStatusMessage("Connecting to Shopify OAuth...");
                    }}
                  >
                    <span className="srl-social-icon-circle">
                      <img
                        src="https://app.shiprocket.in/sr_login/assets/images/Shopify-logo.png"
                        alt="Shopify"
                        width={20}
                        height={20}
                      />
                    </span>
                    <span className="srl-social-label">Shopify</span>
                  </button>

                  <button
                    type="button"
                    className="srl-social-btn"
                    onClick={() => switchMode("phone")}
                  >
                    <span className="srl-social-icon-circle">
                      <img
                        src="https://app.shiprocket.in/sr_login/assets/images/phone_no.png"
                        alt="Phone No"
                        width={20}
                        height={20}
                      />
                    </span>
                    <span className="srl-social-label">Phone No</span>
                  </button>
                </div>

                {/* Dashed "or" Divider */}
                <div className="srl-divider" role="separator">
                  <span className="srl-dashed-line" />
                  <span className="srl-divider-text">or</span>
                  <span className="srl-dashed-line" />
                </div>

                {/* Email & Password Form */}
                <form
                  noValidate
                  className="srl-form"
                  onSubmit={handleLoginSubmit}
                >
                  <div className="srl-field">
                    <label htmlFor="emailId" className="srl-label">
                      Email ID
                    </label>
                    <input
                      id="emailId"
                      name="emailid"
                      type="email"
                      autoComplete="off"
                      placeholder="Enter your Email ID"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="srl-input"
                    />
                  </div>

                  <div className="srl-field srl-field--password">
                    <label htmlFor="password" className="srl-label">
                      Password
                    </label>
                    <div className="srl-input-wrap">
                      <input
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="srl-input srl-input--pw"
                      />
                      <button
                        type="button"
                        className="srl-eye-btn"
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                        onClick={() => setShowPassword((prev) => !prev)}
                      >
                        <img
                          src={
                            showPassword
                              ? "https://app.shiprocket.in/sr_login/assets/images/eyeopen.png"
                              : "https://app.shiprocket.in/sr_login/assets/images/eyeclose.png"
                          }
                          alt={showPassword ? "eye open" : "eye close"}
                          width={20}
                          height={20}
                        />
                      </button>
                    </div>
                  </div>

                  <div className="srl-forgot-row">
                    <button
                      type="button"
                      className="srl-link-btn"
                      onClick={() => switchMode("forgot")}
                    >
                      Forgot Password?
                    </button>
                  </div>

                  {errorMessage && (
                    <p className="srl-alert srl-alert--error">{errorMessage}</p>
                  )}
                  {statusMessage && (
                    <p className="srl-alert srl-alert--success">
                      {statusMessage}
                    </p>
                  )}

                  <button type="submit" className="srl-submit-btn">
                    Login
                  </button>

                  <div className="srl-footer-switch">
                    <span>New to Shiprocket?</span>
                    <button
                      type="button"
                      className="srl-link-btn srl-link-btn--inline"
                      onClick={() => switchMode("signup")}
                    >
                      Signup Now
                    </button>
                  </div>
                </form>
              </>
            )}

            {mode === "signup" && (
              <>
                <h1 className="srl-heading">
                  Get Started with a Free Shiprocket Account
                </h1>
                <form
                  noValidate
                  className="srl-form"
                  onSubmit={handleSignupSubmit}
                >
                  <div className="srl-field">
                    <label htmlFor="fullName" className="srl-label">
                      Full Name
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      placeholder="Enter your Full Name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="srl-input"
                    />
                  </div>

                  <div className="srl-field">
                    <label htmlFor="companyName" className="srl-label">
                      Company / Brand Name
                    </label>
                    <input
                      id="companyName"
                      type="text"
                      placeholder="Enter your Company Name"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="srl-input"
                    />
                  </div>

                  <div className="srl-field">
                    <label htmlFor="signupEmail" className="srl-label">
                      Email ID
                    </label>
                    <input
                      id="signupEmail"
                      type="email"
                      placeholder="Enter your Email ID"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="srl-input"
                    />
                  </div>

                  <div className="srl-field">
                    <label htmlFor="signupPhone" className="srl-label">
                      Mobile Number
                    </label>
                    <input
                      id="signupPhone"
                      type="tel"
                      maxLength={10}
                      placeholder="Enter 10-digit Mobile Number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="srl-input"
                    />
                  </div>

                  <div className="srl-field srl-field--password">
                    <label htmlFor="signupPassword" className="srl-label">
                      Password
                    </label>
                    <div className="srl-input-wrap">
                      <input
                        id="signupPassword"
                        type={showPassword ? "text" : "password"}
                        placeholder="Create a Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="srl-input srl-input--pw"
                      />
                      <button
                        type="button"
                        className="srl-eye-btn"
                        onClick={() => setShowPassword((prev) => !prev)}
                      >
                        <img
                          src={
                            showPassword
                              ? "https://app.shiprocket.in/sr_login/assets/images/eyeopen.png"
                              : "https://app.shiprocket.in/sr_login/assets/images/eyeclose.png"
                          }
                          alt="toggle password"
                          width={20}
                          height={20}
                        />
                      </button>
                    </div>
                  </div>

                  {errorMessage && (
                    <p className="srl-alert srl-alert--error">{errorMessage}</p>
                  )}
                  {statusMessage && (
                    <p className="srl-alert srl-alert--success">
                      {statusMessage}
                    </p>
                  )}

                  <button type="submit" className="srl-submit-btn">
                    Sign Up for Free
                  </button>

                  <div className="srl-footer-switch">
                    <span>Already have an account?</span>
                    <button
                      type="button"
                      className="srl-link-btn srl-link-btn--inline"
                      onClick={() => switchMode("login")}
                    >
                      Login Now
                    </button>
                  </div>
                </form>
              </>
            )}

            {mode === "forgot" && (
              <>
                <h1 className="srl-heading">Reset Your Password</h1>
                <form
                  noValidate
                  className="srl-form"
                  onSubmit={handleForgotSubmit}
                >
                  <div className="srl-field">
                    <label htmlFor="forgotEmail" className="srl-label">
                      Registered Email ID
                    </label>
                    <input
                      id="forgotEmail"
                      type="email"
                      placeholder="Enter your Email ID"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="srl-input"
                    />
                  </div>

                  {errorMessage && (
                    <p className="srl-alert srl-alert--error">{errorMessage}</p>
                  )}
                  {statusMessage && (
                    <p className="srl-alert srl-alert--success">
                      {statusMessage}
                    </p>
                  )}

                  <button type="submit" className="srl-submit-btn">
                    Send Reset Link
                  </button>

                  <div className="srl-footer-switch">
                    <button
                      type="button"
                      className="srl-link-btn"
                      onClick={() => switchMode("login")}
                    >
                      ← Back to Login
                    </button>
                  </div>
                </form>
              </>
            )}

            {mode === "phone" && (
              <>
                <h1 className="srl-heading">Login Using Phone Number</h1>
                <form
                  noValidate
                  className="srl-form"
                  onSubmit={handlePhoneSubmit}
                >
                  <div className="srl-field">
                    <label htmlFor="loginPhone" className="srl-label">
                      Mobile Number
                    </label>
                    <div className="srl-phone-group">
                      <span className="srl-phone-prefix">+91</span>
                      <input
                        id="loginPhone"
                        type="tel"
                        maxLength={10}
                        placeholder="Enter 10-digit Mobile Number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="srl-input srl-input--phone"
                      />
                    </div>
                  </div>

                  {otpSent && (
                    <div className="srl-field">
                      <label htmlFor="loginOtp" className="srl-label">
                        Enter OTP
                      </label>
                      <input
                        id="loginOtp"
                        type="text"
                        maxLength={6}
                        placeholder="Enter 6-digit OTP"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        className="srl-input"
                      />
                    </div>
                  )}

                  {errorMessage && (
                    <p className="srl-alert srl-alert--error">{errorMessage}</p>
                  )}
                  {statusMessage && (
                    <p className="srl-alert srl-alert--success">
                      {statusMessage}
                    </p>
                  )}

                  <button type="submit" className="srl-submit-btn">
                    {otpSent ? "Verify & Login" : "Send OTP"}
                  </button>

                  <div className="srl-footer-switch">
                    <button
                      type="button"
                      className="srl-link-btn"
                      onClick={() => switchMode("login")}
                    >
                      ← Back to Email Login
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>

          {/* Download Our App Footer Bar */}
          <footer className="srl-app-footer">
            <h2 className="srl-app-title">Download Our App</h2>
            <div className="srl-store-links">
              <a
                href="https://play.google.com/store/apps/details?id=com.shiprocket.shiprocket"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="https://sr-cdn.shiprocket.in/img/googleplay.png"
                  alt="Get it on Google Play"
                  width={106}
                  height={32}
                />
              </a>
              <a
                href="https://apps.apple.com/in/app/shiprocket/id1444055257"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src="https://sr-cdn.shiprocket.in/img/appstore.png"
                  alt="Download on the App Store"
                  width={106}
                  height={32}
                />
              </a>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
};

export default Copilot;
