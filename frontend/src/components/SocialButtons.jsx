import { GoogleLogin } from '@react-oauth/google'
import { FaFacebook, FaGithub, FaLinkedin } from 'react-icons/fa'
import axios from 'axios'

const SocialButtons = () => {

    const handleGoogleSuccess = async (credentialResponse) => {
        try {
            const res = await axios.post("http://localhost:5000/api/auth/google", {
                token: credentialResponse.credential
            });
            console.log(res);
            // localStorage.setItem("token", res.data)
            // console.log(credentialResponse);
        } catch (error) {
            console.log(error);
            alert("Login Failed")
        }
    }
    return (
        <div className="social-container">
            <div className="social-btn google">
                <div>
                    <GoogleLogin
                        onSuccess={handleGoogleSuccess}
                        onError={() => alert("Login Failed")}
                    />
                </div>
            </div>
            {/* <button className="social-btn google">
                <FaGoogle />
                Google Login
            </button> */}
            <button className="social-btn github">
                <FaGithub />
                GitHub Login
            </button>
            <button className="social-btn facebook">
                <FaFacebook />
                Facebook Login
            </button>
            <button className="social-btn linkedin">
                <FaLinkedin />
                GitHub Login
            </button>
        </div>
    )
}

export default SocialButtons