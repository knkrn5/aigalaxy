import React from 'react';
import { FaUserCircle } from 'react-icons/fa';


interface ProfileIconCompProps {
    text?: string;
    textIconStyle?: string;
    UserIconStyle?: string;
}

const ProfileIconComp: React.FC<ProfileIconCompProps> = ({ text, textIconStyle, UserIconStyle }) => {
    const initials = text ? text.substring(0, 2).toUpperCase() : '?';

    return text ? (
        <div
            className={`shrink-0 flex items-center justify-center rounded-full bg-tertiary border border-tertiary text-primary hover-bg-secondary shadow-md shadow-black transition-transform ${textIconStyle}`}
            aria-label={`Profile icon for ${text}`}
            title={text}
        >
            {initials}
        </div>
        // <img src="https://api.dicebear.com/9.x/initials/svg?seed=Karan" alt="profile image" className="rounded-full" /> 

    ) : (
        <FaUserCircle className={` shrink-0 ${UserIconStyle}`} />
    );
};

export default ProfileIconComp;

