import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { IoMdClose } from 'react-icons/io';
import DividerComp from '../DividerComp';
import { useAppDispatch, useAppSelector } from '../../../stores/storeHook';
// import { hidePopup } from '../../../stores/slices/popupSlice';
import type { IconType } from 'react-icons';


// import { FaGhost } from "react-icons/fa6";
// import { IoLogOut } from "react-icons/io5";
import { usePopup } from '../../../contexts/popupContext';
// // ...other icons

// const iconMap = {
//     FaGhost,
//     IoLogOut,
// };

// export type popupProps = {
//     popupStyle: string;
//     selfClose?: boolean;
//     header: string;
//     PopupIcon: IconType;
//     popupMsg: string;
//     footer?: string;
//     onClose?: () => void;
//     buttonsStyle?: string;
//     button1?: {
//         label: string;
//         action: () => void;
//         style?: string;
//     };
//     button2?: {
//         label: string;
//         action: () => void;
//         style?: string;
//     };
// };


const PopupBox = () => {
    const [isVisible, setIsVisible] = useState(false);
    const dispatch = useAppDispatch();

    // const PopupData = useAppSelector(state => state.popup);
    // const IconComponent = iconMap[PopupData.popupIcon] || FaGhost;

    const { popup: PopupData, hidePopup } = usePopup();
    const PopupIcon = PopupData?.PopupIcon;

    useEffect(() => {
        setIsVisible(false);
        setTimeout(() => {
            setIsVisible(true);
        }, 10);
    }, []);

    return createPortal(
        <div
            className={`fixed inset-0 z-50 flex items-center justify-center bg-black/10 backdrop-blur-[3px] ${PopupData ? 'block' : 'hidden'
                }`}
        // onClick={() => {
        //     onClose()
        //     dispatch(setPopupMsg(""));
        // }}
        >
            <div
                className={`max-w-100 bg-primary text-primary shadow-2xl hover:shadow-xl dark:shadow-black px-6 py-2 m-1 rounded-2xl relative 
        ${!isVisible ? 'scale-95' : 'scale-100'} duration-300 ${PopupData?.popupStyle}`}
            >
                {PopupData?.selfClose && (<button
                    title="close popup"
                    type="button"
                    onClick={(e) => {
                        e.stopPropagation()
                        PopupData?.onClose?.()
                        hidePopup();
                    }}
                    className="init-button absolute top-3 right-3 p-1 bg-tertiary  hover-bg-secondary border border-primary rounded-xl duration-300"
                >
                    <IoMdClose />
                </button>)}
                {/* header */}
                <div className="w-full flex flex-col items-center">
                    <h2 className="text-2xl font-extrabold font-serif">
                        {PopupData?.header}
                    </h2>
                </div>
                <DividerComp />

                {/* popup content */}
                <div className="p-4 text-center bg-tertiary rounded-lg">
                    {PopupIcon && <PopupIcon className="mx-auto mb-2 size-10" />}
                    <p className="text-lg font-bold text-secondary">{PopupData?.popupMsg}</p>
                    <div className={` flex gap-2 ${PopupData?.buttonsStyle || 'justify-center gap-4'}`}>
                        {PopupData?.button1 && (
                            <button
                                data-modal-hide="popup-modal"
                                type="button"
                                className={` init-button font-bold rounded-lg  px-5 py-2 text-center  ${PopupData?.button1.style || "border border-primary bg-primary hover-bg-secondary-white"}`}
                                onClick={() => {
                                    PopupData?.button1?.action();
                                }}
                            >
                                {PopupData?.button1.label}
                            </button>
                        )}
                        {PopupData?.button2 && (
                            <button
                                data-modal-hide="popup-modal"
                                type="button"
                                className={` init-button font-bold rounded-lg  px-5 py-2 text-center  ${PopupData?.button2.style || "border border-primary bg-primary hover-bg-secondary-white"}`}
                                onClick={() => {
                                    PopupData?.button2?.action();
                                }}
                            >
                                {PopupData?.button2.label}
                            </button>
                        )}
                    </div>
                </div>

                {/* Footer */}
                <DividerComp />
                {PopupData?.footer && (
                    <div className="w-full flex flex-col items-center">
                        <div className=" font-extrabold font-mono">{PopupData?.footer}</div>
                    </div>
                )}
            </div>
        </div>,
        document.getElementById('root') as HTMLElement
    );
};

export default PopupBox;