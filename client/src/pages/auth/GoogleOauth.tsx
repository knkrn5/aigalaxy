import { GoogleLogin, type CredentialResponse } from '@react-oauth/google';
import { useAuthContext } from '../../contexts/AuthContext';


export default function GoogleOauth() {
    const { authToaster } = useAuthContext();

    const handleGoogleLoginSuccess = (credentialResponse: CredentialResponse) => {
        console.log(credentialResponse);
        authToaster("Google Sign-In successful!", "success");
        // You can send the credentialResponse to your backend for further processing (e.g., creating a session)
    }

    return (
        <div>
            <GoogleLogin
                theme='filled_blue'
                shape='pill'
                width={1000}
                onSuccess={handleGoogleLoginSuccess}
                onError={() => {
                    authToaster("Google Sign-In failed. Please try again.", "error");
                }}
                useOneTap
                use_fedcm_for_button
                use_fedcm_for_prompt
            />
        </div>
    )
}
