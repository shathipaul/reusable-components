"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";

const dropIn = {
    hidden: { y: "-100vh" },
    visible: {
        y: 0,
        opacity: 1,
        transition: {
            duration: 0.1,
            type: "spring",
            damping: 25,
            stiffness: 500,
        },
    },
    exit: { y: "100vh" },
};

const Modal = ({
    onClose,
    children,
    className,
    id,
    classForContentWrapper,
    classForScreenWrapper,
    containerStyle = {},
    bgPrimary,
    removePadding,
    largeHeight,
    disableOutsideClick,
    ignoreDefaultWidth,
    onWrapperHover,
    removeExtraHeightOnSmallScreen,
}) => {
    const [mounted, setMounted] = useState(false);

    useEffect(() => setMounted(true), []);
    if (!mounted) return null;

    const modalRoot =
        typeof document !== "undefined"
            ? document.getElementById("modal-root") || document.body
            : null;

    if (!modalRoot) return null;

    return createPortal(
        <motion.div
            onMouseOver={onWrapperHover}
            id={id}
            className={`fixed inset-0 scrollbar-hide h-screen min-h-screen w-full bg-black/30 flex justify-center ${removeExtraHeightOnSmallScreen ? "" : ""
                } ${largeHeight ? "items-start" : "items-center"} pb-4 overflow-y-auto ${classForScreenWrapper || ""
                }`}
            style={{
                // inline zIndex avoids any Tailwind/JIT issues
                zIndex: 9999999999,
                ...containerStyle,
            }}
            onClick={() => !disableOutsideClick && onClose && onClose()}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
        >
            <motion.div
                onClick={(e) => e.stopPropagation()}
                className={`max-w-7xl scrollbar-hide h-auto ${!ignoreDefaultWidth ? "w-[90%] sm:w-[80%] md:w-[60%] lg:w-[40%]" : ""
                    } ${bgPrimary ? "bg-primary" : "bg-white"} !rounded-[15px] overflow-y-auto ${className || ""
                    }`}
                variants={dropIn}
                initial="hidden"
                animate="visible"
                exit="exit"
            >
                <div
                    className={`${removePadding ? "" : "p-4 md:p-6 lg:p-8"
                        } !rounded-[15px] ${bgPrimary ? "bg-primary" : "bg-white"} ${classForContentWrapper || ""
                        }`}
                >
                    {children}
                </div>
            </motion.div>
        </motion.div>,
        modalRoot
    );
};

export default Modal;


// Use Case

import Modal from "@/components/shared/Modal";
import { useState } from "react";
import { IoClose } from "react-icons/io5";

const CreateFolder = ({ setOpen }) => {
    const [isLoading, setIsLoading] = useState(false);
    return (
        <>
            <Modal onClose={() => setOpen(false)}>
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold">Create New Folder</h2>
                    <button
                        onClick={() => {
                            setOpen(false);
                            setIsLoading(false);
                        }}
                        className="text-gray-500"
                    >
                        <IoClose className="text-2xl" />
                    </button>
                </div>

                <input
                    type="text"
                    placeholder="Folder Name"
                    className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                />

                <div className="mt-6 flex justify-end gap-2">
                    <button
                        onClick={() => {
                            setOpen(false);
                            setIsLoading(false);
                        }}
                        className="px-3 py-2 rounded-md bg-gray-100"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={() => setIsLoading(true)}
                        disabled={isLoading}
                        className="px-3 py-2 rounded-md bg-primary text-white disabled:bg-primary/70"
                    >
                        {isLoading ? "Creating Folder..." : "Create Folder"}
                    </button>
                </div>
            </Modal>
        </>
    );
};

export default CreateFolder;