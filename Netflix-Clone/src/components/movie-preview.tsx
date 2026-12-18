import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react';
import { Transition } from '@headlessui/react';
import { Fragment, useRef } from "react";
import type { Position } from '../common/types';
type ModalProps = {
    isOpen: boolean;
    isClose: (value: boolean) => void;
    title: string;
    children: React.ReactElement;
    position :Position|null;
};
export default function Modal({ isOpen, isClose, title, children ,position}: ModalProps) {
    const panelRef = useRef<HTMLDivElement>(null);
    const onMouseLeave=()=>{
        console.log("on mouse leave called");
        isClose(false);
    }
    const handleAfterEnter=()=>{
        console.log("after enter called");
        panelRef.current?.addEventListener("mouseleave",onMouseLeave);
    };
    const handleAfterLeave=()=>{
        console.log("after leave called");
        panelRef.current?.removeEventListener("mouseleave",onMouseLeave);
    }
    console.log("position",position)
    return (
        <>
            <Transition as={Fragment} show={isOpen} afterEnter={handleAfterEnter} afterLeave={handleAfterLeave}>
                <Dialog as="div" className="relative z-10 focus:outline-none" open={isOpen} onClose={() => isClose(false)}>
                            <DialogPanel
                                ref={panelRef}
                                style={position?{position:"fixed",...position}:{}}
                                transition
                                className=" w-full max-w-xs rounded-xl box-border bg-white/5 p-2 backdrop-blur-2xl duration-300 ease-out data-closed:transform-[scale(95%)] data-closed:opacity-0"
                            >
                                <DialogTitle as="h3" className="text-base/7 font-semibold text-white mb-4 ">
                                    {title}
                                </DialogTitle>
                                <div className='w-full aspect-video'>
                                    {children}
                                </div>
                            </DialogPanel>
                </Dialog>
            </Transition>
        </>
    )
}