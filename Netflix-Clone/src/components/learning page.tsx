
import { Fragment, useCallback, useRef } from "react";
import {
    Dialog,
    DialogPanel,
    DialogTitle,
    Transition,
} from "@headlessui/react";

type ModalProps = {
    isOpen: boolean;
    isClose: (value: boolean) => void;
    title: string;
    children: React.ReactElement;
};


export default function Modal({ isOpen, isClose, title, children }: ModalProps) {

const panelRef = useRef<HTMLDivElement>(null);
    // Close the Dialog when mouse leaves the preview
    const onMouseLeave = useCallback(() => {
        console.log("Mouse left preview:", title);
        isClose(false);
    }, [isClose, title]);

    // Attach event after Dialog enters
    const handleAfterEnter = () => {
        console.log("After Enter:", title);

        panelRef.current?.addEventListener(
            "mouseleave",
            onMouseLeave
        );
    };

    // Remove event after Dialog leaves
    const handleAfterLeave = () => {
        console.log("After Leave:", title);

        panelRef.current?.removeEventListener(
            "mouseleave",
            onMouseLeave
        );
    };




    return (
        <>
        <Transition
            as={Fragment}
            show={isOpen}
            afterEnter={handleAfterEnter}
            afterLeave={handleAfterLeave}
        >
            <Dialog as="div" className="relative z-10 focus:outline-none" open={isOpen} onClose={() => isClose(false)}>
                <div className="relative inset-0 ">
                    <div className="fixed inset-0 flex w-screen  items-center justify-center p-4">
                        <DialogPanel
                            transition
                            ref={panelRef}
                            className=" w-full max-w-xl rounded-xl box-border bg-white/5 p-6 backdrop-blur-2xl duration-300 ease-out data-closed:transform-[scale(95%)] data-closed:opacity-0"
                        >
                            <DialogTitle as="h3" className="text-base/7 font-semibold text-white mb-4 ">
                                {title}
                            </DialogTitle>
                            <div className='w-full aspect-video'>
                                {children}

                            </div>
                        </DialogPanel>
                    </div>
                </div>
            </Dialog>
    </Transition>

        </>
    )
}