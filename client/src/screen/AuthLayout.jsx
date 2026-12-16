import "./auth.css"

// eslint-disable-next-line react/prop-types
const AuthLayout = ({ title, description, children, variant }) => (
  <main className={`auth-page auth-page--${variant}`}>
    <div className="auth-stage">
      <section className="auth-editorial" aria-label="Gadget collection">
        <img src="/images/auth-editorial.png" alt="Premium headphones and smartwatch on a stone display" />
        <div className="auth-editorial-copy">
          <span className="auth-kicker"><span /> THE GADGET EXPERIENCE</span>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
        <span className="auth-editorial-caption">DESIGNED FOR EVERYDAY LIVING&nbsp; / &nbsp;01</span>
      </section>
      <section className="auth-form-side">
        <div className="auth-form-card">{children}</div>
      </section>
    </div>
  </main>
)

export default AuthLayout
