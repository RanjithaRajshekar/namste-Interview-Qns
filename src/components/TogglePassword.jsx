import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

function TogglePassword() {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [password, setPassword] = useState("");

  function togglePasswordVisibility() {
    if (password.length === 0) return;
    setIsPasswordVisible((prev) => !prev);
  }

  return (
    <div className="container">
      <h1 className="title">Toggle Password</h1>
      <div className="password-wrapper">
        <input
          type={isPasswordVisible ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          id="password"
          placeholder="Enter password"
          className="password-input"
          data-testid="password-input"
        />
        <span className="icon" data-testid="toggle-icon">
          <span onClick={togglePasswordVisibility}>
            {isPasswordVisible ? <Eye size={18} /> : <EyeOff size={18} />}
          </span>
        </span>
      </div>
      <span className="visibility-label" data-testid="visibility-label">
        {isPasswordVisible ? "Password Visible" : "Password Hidden"}
      </span>
    </div>
  );
}

export default TogglePassword;
