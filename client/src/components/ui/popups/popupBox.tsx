import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { IoMdClose } from 'react-icons/io';
import DividerComp from '../DividerComp';
import { useAppDispatch, useAppSelector } from '../../../stores/storeHook';
import { setPopupMsg } from '../../../stores/slices/popupSlice';
import { FaUnlockAlt } from 'react-icons/fa';
import type { IconType } from 'react-icons';


// import { useMainPopupStore } from '../../stores/popup/mainPopupStore';



type ModalProps = {
    header: string;
    PopupIcon: IconType;
    footer: string;
    onClose: () => void;
    button1?: {
        label: string;
        onClick: () => void;
    };
    button2?: {
        label: string;
        onClick: () => void;
    };
};


const PopupBox = ({ header, PopupIcon, footer, onClose, button1, button2 }: ModalProps) => {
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
                className={`max-w-[400px] bg-primary text-primary shadow-2xl hover:shadow-xl dark:shadow-black px-6 py-2 m-1 rounded-2xl relative 
        ${!isVisible ? 'scale-95' : 'scale-100'} duration-300`}
            >
                <button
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
                </button>
                {/* header */}
                <div className="w-full flex flex-col items-center">
                    <h2 className="text-2xl font-extrabold font-serif">
                        {header}
                    </h2>
                </div>
                <DividerComp />

                {/* popup content */}
                <div className="relative  w-full max-w-md max-h-full">
                    <div className="relative bg-gray-100 rounded-lg shadow-sm dark:bg-gray-700">
                        <div className="p-4 text-center">
                            <PopupIcon className="mx-auto mb-4 text-gray-600 w-12 h-12 dark:text-gray-200" />
                            <h3 className="mb-5 text-lg font-bold text-gray-500 dark:text-gray-400">{popupMsg}</h3>
                            {button1 && (
                                <button
                                    data-modal-hide="popup-modal"
                                    type="button"
                                    className="text-white bg-blue-600 hover:bg-blue-800  outline-none font-medium rounded-lg text-sm inline-flex items-center px-5 py-2.5 text-center cursor-pointer"
                                    onClick={() => {
                                        button1.onClick();
                                    }}
                                >
                                    {button1.label}
                                </button>
                            )}
                            {button2 && (
                                <button
                                    data-modal-hide="popup-modal"
                                    type="button"
                                    className="py-2.5 px-5 ms-3 text-sm font-medium rounded-lg  text-gray-900 outline-none bg-gray-300 hover:bg-gray-400  dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-900 duration-300 cursor-pointer"
                                    onClick={() => {
                                        button2.onClick();
                                    }}
                                >
                                    {button2.label}
                                </button>
                            )}
                        </div>
                    </div>
                </div>


                {/* Footer */}
                <DividerComp />
                <div className="w-full flex flex-col items-center">
                    <div className=" font-extrabold font-mono">{footer}</div>
                </div>
            </div>
        </div>,
        document.getElementById('root') as HTMLElement
    );
};

export default PopupBox;