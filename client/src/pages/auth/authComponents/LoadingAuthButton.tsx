import { AiOutlineLoading3Quarters } from 'react-icons/ai';

export default function LoadingAuthButton(text: string) {
    return (
        <span className="flex justify-center items-center gap-2 ">
            <AiOutlineLoading3Quarters className="animate-spin" />
            {text}
        </span>
    )
}