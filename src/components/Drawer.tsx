import { Dialog, DialogPanel, DialogTitle, Transition, TransitionChild } from "@headlessui/react";
import { useState } from "react";
import type { ReactNode } from "react";
import { IoClose } from "react-icons/io5";
import { useTranslation } from "react-i18next";

type DrawerProps = {
  open: boolean;
  onClose: () => void;
  onDelete: () => void;
  canDelete: boolean;
  children: ReactNode;
};

export function Drawer({ open, onClose, onDelete, canDelete, children }: DrawerProps) {
  const { t } = useTranslation();
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  return (
    <Transition show={open}>
      <Dialog onClose={onClose} className="relative z-50">
        <TransitionChild
          enter="transition-opacity duration-200"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="transition-opacity duration-150"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/60" />
        </TransitionChild>

        <div className="fixed inset-0 flex items-end sm:items-stretch sm:justify-end">
          <TransitionChild
            enter="transition duration-200 ease-out"
            enterFrom="translate-y-full sm:translate-x-full sm:translate-y-0"
            enterTo="translate-y-0 sm:translate-x-0"
            leave="transition duration-150 ease-in"
            leaveFrom="translate-y-0 sm:translate-x-0"
            leaveTo="translate-y-full sm:translate-x-full sm:translate-y-0"
          >
            <DialogPanel className="border-border-primary bg-bg-primary flex max-h-[90svh] w-full flex-col rounded-t-lg border shadow-2xl sm:h-full sm:max-h-none sm:max-w-xl sm:rounded-none sm:border-y-0 sm:border-r-0 lg:max-w-2xl">
              <div className="border-border-muted flex h-14 shrink-0 items-center justify-between border-b px-4">
                <DialogTitle className="font-display text-text-primary font-semibold">{t("history")}</DialogTitle>
                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={!canDelete}
                    onClick={() => setIsDeleteOpen(true)}
                    className="text-error bg-bg-button enabled:hover:bg-bg-hover border-border-primary disabled:border-border-muted disabled:text-text-disabled grid h-9 place-items-center rounded border px-3 text-sm transition focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none disabled:cursor-not-allowed"
                  >
                    {t("deleteHistory")}
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="text-text-primary bg-bg-button hover:bg-bg-hover border-border-primary grid size-9 place-items-center rounded border transition focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
                  >
                    <IoClose />
                  </button>
                </div>
              </div>
              <Dialog
                open={isDeleteOpen}
                onClose={() => setIsDeleteOpen(false)}
                className="fixed inset-0 z-60 flex items-center justify-center bg-black/60 p-4"
              >
                <DialogPanel className="border-border-primary bg-bg-primary text-text-primary w-full max-w-sm rounded-lg border p-5 shadow-2xl">
                  <DialogTitle className="font-display font-semibold">{t("confirmDeleteHistory")}</DialogTitle>
                  <div className="mt-5 flex justify-end gap-2">
                    <button
                      type="button"
                      data-autofocus
                      onClick={() => setIsDeleteOpen(false)}
                      className="bg-bg-button hover:bg-bg-hover border-border-primary rounded border px-4 py-2 text-sm focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
                    >
                      {t("no")}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onDelete();
                        setIsDeleteOpen(false);
                      }}
                      className="text-error bg-bg-button hover:bg-bg-hover border-border-primary rounded border px-4 py-2 text-sm focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none"
                    >
                      {t("yes")}
                    </button>
                  </div>
                </DialogPanel>
              </Dialog>
              <div className="min-h-0 flex-1 overflow-y-auto p-4">{children}</div>
            </DialogPanel>
          </TransitionChild>
        </div>
      </Dialog>
    </Transition>
  );
}
