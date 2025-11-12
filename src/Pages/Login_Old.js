import { login } from "../Utils/Api";
import { useNavigate } from "react-router-dom";
import { palette } from "../Hooks/themeSignal";
import { useState } from "react";
import Card from "../Components/Card";
import Input from "../Components/Input";
import { useSettings } from "../Hooks/useSettings";
import Button from "../Components/Button";

const Login = () => {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const settings = useSettings();

  const loginHandler = (e) => {
    e.preventDefault();
    // Replace with your authentication logic
    if (userName === "" || password === "") {
      setError("Please enter both userName and password.");
      return;
    }
    setError("");
    const fetchLogin = async (post) => {
      const result = await login(post);

      //localStorage.setItem('accessToken', result.accessToken);
      localStorage.setItem("accessToken", result.token);
      navigate("/main");
    };
    fetchLogin({ userName, password });
    //alert('Logged in!');
  };

  //   const handleLogin = () => {
  //       localStorage.setItem('accessToken', 'test-token');
  //       window.location.href = '/';
  //   };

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
          title={settings.texts.LOGIN || "Login"}
          style={{ width: 380, maxWidth: "100%" }}
        >
          {/* <h2 style={{ color: palette.value.primary, marginBottom: 24 }}>Login</h2> */}
          <form onSubmit={loginHandler}>
            <div style={{ marginBottom: 16 }}>
              {/* <label style={{ color: palette.value.textSecondary }}>User Name:</label> */}
              <Input
                type="text"
                value={userName}
                onChange={setUserName}
                required
                placeholder={settings.texts.USERNAME || "User Name"}
              />
            </div>
            <div style={{ marginBottom: 16 }}>
            <Input
                type="password"
                value={password}
                onChange={setPassword}
                required
                placeholder={settings.texts.PASSWORD || "Password"}
            />
            </div>
            {error && (
                <div
                    style={{
                        color: palette.value.error,
                        marginBottom: 16,
                        background: palette.value.background,
                        padding: 8,
                        borderRadius: 4,
                        border: palette.value.error,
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
                {settings.texts.LOGIN || "Login"}
            </Button>

            <Button
                type="button"
                onClick={() => {
                    // enter as guest: store a guest token and navigate
                    localStorage.setItem("accessToken", "guest-token");
                    navigate("/main");
                }}
                style={{
                    width: "100%",
                    padding: 10,
                    background: palette.value.secondary || "#888",
                    color: palette.value.text,
                    marginTop: 8,
                }}
            >
                {settings.texts.ENTER_AS_GUEST || "Enter as Guest"}
            </Button>
            </form>
        </Card>
      </div>
    </div>
  );
};

export default Login;
