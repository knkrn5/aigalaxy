import { GoogleLogin, type CredentialResponse } from '@react-oauth/google';
import { useAuthContext } from '../../contexts/AuthContext';
import { handleGoogleOAuth } from '../../api/authApi';
import { useNavigate } from 'react-router';
import { FcGoogle } from "react-icons/fc";
import { useEffect, useState } from 'react';
import LoadingLine from '../../components/ui/LoadingLine';


export default function GoogleOauth() {

    const [isGoogleOauthReady, setIsGoogleOauthReady] = useState(false);
    const [isGoogleOauthenticating, setIsGoogleOauthenticating] = useState(false);

    const { authToaster } = useAuthContext();
    const navigate = useNavigate();

    const handleGoogleLoginSuccess = async (credentialResponse: CredentialResponse) => {
        setIsGoogleOauthenticating(true);
        const res = await handleGoogleOAuth(credentialResponse.credential || "");
        if (res.success) {
            authToaster(res.message, "success");
            navigate("/");
        } else {
            authToaster(res.message, "error");
        }
        setIsGoogleOauthenticating(false);
    }


    useEffect(() => {
        const checkGoogle = () => {
            if (window.google?.accounts?.id) {
                setIsGoogleOauthReady(true);
            } else {
                setTimeout(checkGoogle, 100);
            }
        };

        checkGoogle();
    }, []);

    return (
        !isGoogleOauthReady ? (
            <div
                className={"flex items-center justify-center gap-2 border border-tertiary font-extrabold rounded-full px-4 py-2 cursor-not-allowed opacity-50"}
            >
                <FcGoogle size={20} />
                <span>Continue with Google</span>
            </div>
        ) : (
            <div className="flex flex-col items-center justify-center gap-2">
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
                {isGoogleOauthenticating && <LoadingLine variant="elastic" height={5} />}
            </div>
        )
    )
}
