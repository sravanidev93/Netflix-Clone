import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { Transition } from "@headlessui/react";
import { Fragment, useRef } from "react";
import type { Position } from "../common/types";
import { PlayCircleIcon } from "@heroicons/react/16/solid";
import { PlusIcon } from "@heroicons/react/16/solid";
import { HandThumbUpIcon } from "@heroicons/react/16/solid";
import { ChevronDownIcon } from "@heroicons/react/16/solid";

type ModalProps = {
  isOpen: boolean;
  isClose: (value: boolean) => void;
  title: string;
  children: React.ReactElement;
  position: Position | null;
};
export default function Modal({
  isOpen,
  isClose,
  title,
  children,
  position,
}: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const onMouseLeave = () => {
    // console.log("on mouse leave called");
    isClose(false);
  };
  const handleAfterEnter = () => {
    // console.log("after enter called");
    panelRef.current?.addEventListener("mouseleave", onMouseLeave);
  };
  const handleAfterLeave = () => {
    // console.log("after leave called");
    panelRef.current?.removeEventListener("mouseleave", onMouseLeave);
  };
  // console.log("position",position)
  return (
    <>
      <Transition
        as={Fragment}
        show={isOpen}
        afterEnter={handleAfterEnter}
        afterLeave={handleAfterLeave}
      >
        <Dialog
          as="div"
          className="relative z-10 focus:outline-none"
          open={isOpen}
          onClose={() => isClose(false)}
        >
          <div className="fixed inset-0 ">
            <div className="flex items-center justify-center p-4">
              <DialogPanel
                ref={panelRef}
                style={position ? { position: "fixed", ...position } : {}}
                transition
                className=" w-full max-w-sm rounded-xl box-border bg-white/5 p-2 backdrop-blur-2xl duration-300 ease-out data-closed:transform-[scale(95%)] data-closed:opacity-0"
              >
                <DialogTitle
                  as="h3"
                  className="text-base/7 font-semibold text-white mb-4 "
                >
                  {title}
                </DialogTitle>
                <div className="w-full aspect-video">{children}</div>
                <section className="flex items-center justify-between m-2">
                  <ul className="flex items-center justify-evenly gap-4">
                    <li className="border-2 rounded-full p-2 border-gray-300 hover:border-white">
                      <button className="w-full h-full">
                        <PlayCircleIcon className="size-4 text-white" />
                      </button>
                    </li>
                    <li className="border-2 rounded-full p-2 border-gray-300 hover:border-white">
                      <button className="w-full h-full">
                        <PlusIcon className="size-4 text-white" />
                      </button>
                    </li>
                    <li className="border-2 rounded-full p-2 border-gray-300 hover:border-white">
                      <button className="w-full h-full">
                        <HandThumbUpIcon className="size-4 text-white" />
                      </button>
                    </li>
                  </ul>
                  <ul className="flex items-center justify-evenly gap-4">
                    <li className="border-2 rounded-full p-2 border-gray-300 hover:border-white">
                      <button className="w-full h-full">
                        <ChevronDownIcon className="size-4 text-white" />
                      </button>
                    </li>
                  </ul>
                </section>
              </DialogPanel>
            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  );
}
