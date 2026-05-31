import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { IoMdClose } from 'react-icons/io';
import DividerComp from '../DividerComp';
import { useAppDispatch, useAppSelector } from '../../../stores/storeHook';
import { setPopupMsg } from '../../../stores/slices/popupSlice';
import type { IconType } from 'react-icons';



type popupProps = {
    popupStyle: string;
    selfClose?: boolean;
    header: string;
    PopupIcon: IconType;
    footer?: string;
    onClose: () => void;
    button1?: {
        label: string;
        action: () => void;
        style?: string;
    };
    button2?: {
        label: string;
        action: () => void;
        style?: string;
    };
};


const PopupBox = ({ popupStyle, header, PopupIcon, footer, onClose, button1, button2, selfClose = true }: popupProps) => {
    const [isVisible, setIsVisible] = useState(false);
    const dispatch = useAppDispatch();

    const { popupMsg } = useAppSelector(state => state.popup);

    useEffect(() => {
        setIsVisible(false);
        setTimeout(() => {
            setIsVisible(true);
        }, 10);
    }, []);

    return createPortal(
        <div
            className={`fixed inset-0 z-50 flex items-center justify-center bg-black/10 backdrop-blur-[3px] ${popupMsg ? 'block' : 'hidden'
                }`}
        // onClick={() => {
        //     onClose()
        //     dispatch(setPopupMsg(""));
        // }}
        >
            <div
                className={`max-w-100 bg-primary text-primary shadow-2xl hover:shadow-xl dark:shadow-black px-6 py-2 m-1 rounded-2xl relative 
        ${!isVisible ? 'scale-95' : 'scale-100'} duration-300 ${popupStyle}`}
            >
                {selfClose && (<button
                    title="close popup"
                    type="button"
                    onClick={(e) => {
                        e.stopPropagation()
                        onClose()
                        dispatch(setPopupMsg(""));
                    }}
                    className="init-button absolute top-3 right-3 p-1 bg-tertiary  hover-bg-secondary border border-primary rounded-xl duration-300"
                >
                    <IoMdClose />
                </button>)}
                {/* header */}
                <div className="w-full flex flex-col items-center">
                    <h2 className="text-2xl font-extrabold font-serif">
                        {header}
                    </h2>
                </div>
                <DividerComp />

                {/* popup content */}
                <div className="p-4 text-center bg-tertiary rounded-lg">
                    <PopupIcon className="mx-auto mb-2 size-10" />
                    <p className="text-lg font-bold text-secondary">{popupMsg}</p>
                    <div className="flex justify-center gap-4 mt-2">
                        {button1 && (
                            <button
                                data-modal-hide="popup-modal"
                                type="button"
                                className={` init-button font-bold rounded-lg  px-5 py-2 text-center  ${button1.style ? button1.style : "border border-primary bg-primary hover-bg-secondary-white"}`}
                                onClick={() => {
                                    button1.action();
                                }}
                            >
                                {button1.label}
                            </button>
                        )}
                        {button2 && (
                            <button
                                data-modal-hide="popup-modal"
                                type="button"
                                className={` init-button font-bold rounded-lg  px-5 py-2 text-center  ${button2.style ? button2.style : "border border-primary bg-primary hover-bg-secondary-white"}`}
                                onClick={() => {
                                    button2.action();
                                }}
                            >
                                {button2.label}
                            </button>
                        )}
                    </div>
                </div>

                {/* Footer */}
                <DividerComp />
                {footer && (
                    <div className="w-full flex flex-col items-center">
                        <div className=" font-extrabold font-mono">{footer}</div>
                    </div>
                )}
            </div>
        </div>,
        document.getElementById('root') as HTMLElement
    );
};

export default PopupBox;