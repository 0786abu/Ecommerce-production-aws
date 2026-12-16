import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Eye, EyeOff, ImagePlus } from "lucide-react"
import { toast } from "../components/toast/toast"
import { Link, useNavigate } from "react-router-dom"
import { Registerr } from "../redux/action/userAction"
import AuthLayout from "./AuthLayout"

const Register = () => {
  const { loading } = useSelector((state) => state.Auth)
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [userData, setUserData] = useState({ name: "", email: "", password: "" })
  const [profile, setProfile] = useState(null)
  const [preview, setPreview] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [uploading, setUploading] = useState(false)

  useEffect(() => {
    try {
      if (JSON.parse(localStorage.getItem("user"))?.name) navigate("/", { replace: true })
    } catch {
      // A stale local session should not prevent registration.
    }
  }, [navigate])

  useEffect(() => {
    if (!profile) return undefined
    const objectUrl = URL.createObjectURL(profile)
    setPreview(objectUrl)
    return () => URL.revokeObjectURL(objectUrl)
  }, [profile])

  const handlePhotoChange = (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith("image/")) {
      toast.error("Please choose an image file.")
      event.target.value = ""
      return
    }
    setProfile(file)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!profile) {
      toast.error("Please add a profile photo to create your account.")
      return
    }

    setUploading(true)
    try {
      const formData = new FormData()
      formData.append("file", profile)
      formData.append("upload_preset", "profile_burger")
      const response = await fetch("https://api.cloudinary.com/v1_1/dvshyja15/image/upload", {
        method: "POST",
        body: formData,
      })
      if (!response.ok) throw new Error("Photo upload failed. Please try again.")
      const { secure_url: profileUrl } = await response.json()
      if (!profileUrl) throw new Error("Photo upload failed. Please try again.")
      await dispatch(Registerr({ ...userData, profile: profileUrl }, navigate))
    } catch (error) {
      toast.error(error.message || "Could not create your account. Please try again.")
    } finally {
      setUploading(false)
    }
  }

  const busy = uploading || loading

  return (
    <AuthLayout
      variant="register"
      title={<>A smarter<br />everyday begins here<span className="auth-heading-dot">.</span></>}
      description="Join Gadget and discover your next favorite."
    >
      <div className="auth-form-heading">
        <span className="auth-form-eyebrow">JOIN THE COMMUNITY</span>
        <h2>Create your account<span className="auth-heading-dot">.</span></h2>
        <p>A few details and you’re on your way to better tech.</p>
      </div>

      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="auth-field">
          <label htmlFor="register-name">Full name</label>
          <input id="register-name" name="name" type="text" autoComplete="name" required value={userData.name} onChange={(event) => setUserData({ ...userData, name: event.target.value })} placeholder="Your full name" />
        </div>
        <div className="auth-field">
          <label htmlFor="register-email">Email address</label>
          <input id="register-email" name="email" type="email" autoComplete="email" required value={userData.email} onChange={(event) => setUserData({ ...userData, email: event.target.value })} placeholder="you@example.com" />
        </div>
        <div className="auth-field">
          <label htmlFor="register-password">Password</label>
          <div className="auth-password-field">
            <input id="register-password" name="password" type={showPassword ? "text" : "password"} autoComplete="new-password" required value={userData.password} onChange={(event) => setUserData({ ...userData, password: event.target.value })} placeholder="Create a password" />
            <button type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? "Hide password" : "Show password"} aria-pressed={showPassword}>
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <div className="auth-photo-field">
          <div className="auth-photo-heading"><span>Profile photo</span><small>Required</small></div>
          <div className="auth-photo-row">
            <div className="auth-photo-avatar">{preview ? <img src={preview} alt="Selected profile preview" /> : <ImagePlus size={23} strokeWidth={1.7} />}</div>
            <div className="auth-photo-copy"><strong>{profile ? profile.name : "Add a profile photo"}</strong><span>{profile ? "Photo ready to upload" : "Make your account yours"}</span></div>
            <label className="auth-photo-button" htmlFor="register-photo">{profile ? "Change" : "Choose photo"}</label>
            <input id="register-photo" name="profile" type="file" accept="image/*" onChange={handlePhotoChange} />
          </div>
        </div>

        <button className="auth-submit" type="submit" disabled={busy}>{busy ? "Creating account..." : "Create account"}</button>
      </form>

      <p className="auth-switch">Already have an account? <Link to="/login">Sign in <span aria-hidden="true">↗</span></Link></p>
      <div className="auth-form-footer"><span /> Curated tech. Better living. <span /></div>
    </AuthLayout>
  )
}

export default Register
