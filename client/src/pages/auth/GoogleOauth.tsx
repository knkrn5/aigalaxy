import { GoogleLogin, type CredentialResponse } from '@react-oauth/google';
import { useAuthContext } from '../../contexts/AuthContext';
import { globalAxios } from '../../api/axios';
import { handleGoogleOAuth } from '../../api/authApi';


export default function GoogleOauth() {
    const { authToaster } = useAuthContext();

    const handleGoogleLoginSuccess = async (credentialResponse: CredentialResponse) => {
        // console.log(credentialResponse);
        const res = await handleGoogleOAuth(credentialResponse.credential || "");
        if (res.success) {
            // authToaster(res.message, "success");
        } else {
            authToaster(res.message, "error");
        }
    }

    return (
        <div>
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
        </div>
    )
}
