import LoginForm from "../components/LoginForm"
import RegistrationForm from "../components/RegistrationForm"
import SocialButtons from "../components/SocialButtons"

const AuthPage = () => {
    return (
        <div className='container'>
            <div className="card">

                <h1>AuthPage</h1>
                {/* social buttons */}
                <SocialButtons />
                <hr />
                {/* Login Form */}
                <LoginForm />
                {/* Registraion form */}
                <RegistrationForm />
            </div>
        </div>

    )
}
export default AuthPage