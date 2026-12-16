import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Eye, EyeOff } from "lucide-react"
import { Link, useNavigate } from "react-router-dom"
import { Login_user } from "../redux/action/userAction"
import AuthLayout from "./AuthLayout"

const Login = () => {
  const { loading } = useSelector((state) => state.Auth)
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)

  useEffect(() => {
    try {
      if (JSON.parse(localStorage.getItem("user"))?.name) navigate("/", { replace: true })
    } catch {
      // A stale local session should not prevent access to the sign-in page.
    }
  }, [navigate])

  const handleSubmit = (event) => {
    event.preventDefault()
    dispatch(Login_user({ email, password }, navigate))
  }

  return (
    <AuthLayout
      variant="login"
      title={<>Good tech<br />starts here<span className="auth-heading-dot">.</span></>}
      description="Premium electronics, curated for a smarter everyday."
    >
      <div className="auth-form-heading">
        <span className="auth-form-eyebrow">YOUR ACCOUNT</span>
        <h2>Welcome back<span className="auth-heading-dot">.</span></h2>
        <p>Sign in to your account and pick up where you left off.</p>
      </div>

      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="auth-field">
          <label htmlFor="login-email">Email address</label>
          <input id="login-email" name="email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" />
        </div>
        <div className="auth-field">
          <label htmlFor="login-password">Password</label>
          <div className="auth-password-field">
            <input id="login-password" name="password" type={showPassword ? "text" : "password"} autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" />
            <button type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? "Hide password" : "Show password"} aria-pressed={showPassword}>
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>
        <button className="auth-submit" type="submit" disabled={loading}>{loading ? "Signing in..." : "Sign in"}</button>
      </form>

      <p className="auth-switch">New to Gadget? <Link to="/register">Create an account <span aria-hidden="true">↗</span></Link></p>
      <div className="auth-form-footer"><span /> Curated tech. Better living. <span /></div>
    </AuthLayout>
  )
}

export default Login
