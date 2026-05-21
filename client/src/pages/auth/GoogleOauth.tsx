import { GoogleLogin, type CredentialResponse } from '@react-oauth/google';
import { useAuthContext } from '../../contexts/AuthContext';
import { handleGoogleOAuth } from '../../api/authApi';
import { useNavigate } from 'react-router';


export default function GoogleOauth() {
    const { authToaster } = useAuthContext();
    const navigate = useNavigate();

    const handleGoogleLoginSuccess = async (credentialResponse: CredentialResponse) => {
        const res = await handleGoogleOAuth(credentialResponse.credential || "");
        if (res.success) {
            authToaster(res.message, "success");
            navigate("/");
        } else {
            authToaster(res.message, "error");
        }
    }

    return (
        <GoogleLogin
            theme='filled_blue'
            shape='pill'
            text='continue_with'
            onSuccess={handleGoogleLoginSuccess}
            onError={() => {
                authToaster("Google Sign-In failed. Please try again.", "error");
            }}
            useOneTap
        />
    )
}
