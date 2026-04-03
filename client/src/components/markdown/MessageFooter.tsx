import { useState } from 'react'
import { IoMdCheckmark } from 'react-icons/io';
import { MdContentCopy } from 'react-icons/md';

interface MessageFooterProps {
    readonly msgId: string;
    readonly role: string;
    readonly name: string;
    readonly content: string;
}

export default function MessageFooter({ msgId, role, name, content }: MessageFooterProps) {
    const [copiedMsgId, setCopiedMsgId] = useState<string | null>(null);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(content);
            setCopiedMsgId(msgId);
            setTimeout(() => setCopiedMsgId(null), 1500);
            console.log("copied")
        } catch (error) {
            console.error("Failed to copy message", error);
        }
    };

    return (
        <div className="rounded-b-2xl flex justify-between border border-primary px-2 py-1">
            <p className="text-xs text-gray-500">{name}</p>
            <div className='flex gap-2'>
                <p className='text-xs text-gray-500'>{role}</p>
                <button
                    type="button"
                    title="copy"
                    className="text-gray-500 hover-text-primary cursor-pointer"
                    onClick={() => handleCopy()}
                >
                    {copiedMsgId === msgId ? <IoMdCheckmark /> : <MdContentCopy />}
                </button>
            </div>
        </div>
    )
}
