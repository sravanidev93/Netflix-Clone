
import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react'

type modalProps = {
    isOpen: boolean;
    isClose: (value: boolean) => void;
    title: string;
    children: React.ReactElement;
}

export default function Modal({ isOpen, isClose, title, children }: modalProps) {

    return (
        <>

            <Dialog as="div" className="relative z-10 focus:outline-none" open={isOpen} onClose={() => isClose(false)}>
                <div className="fixed inset-0 ">
                    <div className="fixed inset-0 flex w-screen  items-center justify-center p-4">
                        <DialogPanel
                            transition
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
        </>
    )
}