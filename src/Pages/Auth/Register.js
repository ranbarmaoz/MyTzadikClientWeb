import { register } from "../../Utils/Api";
import { useNavigate } from "react-router-dom";
import { palette } from "../../Hooks/themeSignal";
import { useState } from "react";
import Card from "../../Components/Card";
import Input from "../../Components/Input";
import { useSettings } from "../../Hooks/useSettings";
import Button from "../../Components/Button";

const Register = () => {
  //const [fullName, setFullName] = useState("");
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const settings = useSettings();

  const registerHandler = async (e) => {
    e.preventDefault();
    if (!email || !password || !userName) {
      setError("Please fill required fields.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setError("");
    
    try {
      const result = await register({ userName, email, password, confirmPassword });
      localStorage.setItem("accessToken", result.token || result.accessToken);
      navigate("/main");
    } catch (err) {
      console.error("Registration error:", err);
      setError(err?.message || "Registration failed. Please try again.");
    }
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "80vh",
        padding: 16,
        background: palette.value.background,
      }}
    >
      <div>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            width: "100%",
            marginBottom: 16,
          }}
        >
          <img
            src={settings.logo || "/static/MyTzadikLogo.jpg"}
            alt={settings.texts.APP_NAME || "MyTzadik"}
            style={{ width: 120, height: "auto", cursor: "pointer" }}
            onClick={() => navigate("/")}
          />
        </div>

        <Card
          title={settings.texts.REGISTER || "Register"}
          style={{ width: 380, maxWidth: "100%" }}
        >
          <form onSubmit={registerHandler}>
            {/* <div style={{ marginBottom: 12 }}>
              <Input
                type="text"
                value={fullName}
                onChange={setFullName}
                required
                placeholder={settings.texts.FULL_NAME || "Full Name"}
              />
            </div> */}

            <div style={{ marginBottom: 12 }}>
              <Input
                type="text"
                value={userName}
                onChange={setUserName}
                required
                placeholder={settings.texts.USERNAME || "User Name"}
              />
            </div>

            <div style={{ marginBottom: 12 }}>
              <Input
                type="email"
                value={email}
                onChange={setEmail}
                placeholder={settings.texts.EMAIL || "Email (optional)"}
              />
            </div>

            <div style={{ marginBottom: 12 }}>
              <Input
                type="password"
                value={password}
                onChange={setPassword}
                required
                placeholder={settings.texts.PASSWORD || "Password"}
              />
            </div>

            <div style={{ marginBottom: 12 }}>
              <Input
                type="password"
                value={confirmPassword}
                onChange={setConfirmPassword}
                required
                placeholder={settings.texts.CONFIRM_PASSWORD || "Confirm Password"}
              />
            </div>

            {error && (
              <div
                style={{
                  color: palette.value.error,
                  marginBottom: 12,
                  background: palette.value.background,
                  padding: 8,
                  borderRadius: 4,
                }}
              >
                {error}
              </div>
            )}

            <Button
              type="submit"
              style={{
                width: "100%",
                padding: 10,
                background: palette.value.primary,
                color: palette.value.text,
                marginBottom: 8,
              }}
            >
              {settings.texts.REGISTER || "Register"}
            </Button>

            <Button
              type="button"
              onClick={() => navigate("/login")}
              style={{
                width: "100%",
                padding: 10,
                background: palette.value.secondary || "#888",
                color: palette.value.text,
                marginTop: 8,
              }}
            >
              {settings.texts.BACK_TO_LOGIN || "Back to Login"}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default Register;