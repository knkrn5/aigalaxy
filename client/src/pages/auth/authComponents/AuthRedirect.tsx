import { Link } from "react-router";

type AuthRedirectProps = {
    text: string;
    linkText: string;
    to: string;
};

export default function AuthRedirect({
    text,
    linkText,
    to,
}: AuthRedirectProps) {
    return (
        <p className="mt-4 text-center text-sm text-secondary">
            {text}{" "}
            <Link to={to} className="text-blue-500 hover:underline">
                {linkText}
            </Link>
        </p>
    );
}