import {
  motion,
  AnimatePresence,
} from "framer-motion";

import {
  LogOut,
  X,
} from "lucide-react";

interface Props {
  isOpen: boolean;

  onClose: () => void;

  onConfirm: () => void;
}

const LogoutModal = ({
  isOpen,
  onClose,
  onConfirm,
}: Props) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            className="
              fixed
              inset-0
              bg-black/50
              backdrop-blur-sm
              z-999
            "
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.92,
              y: 20,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.92,
              y: 20,
            }}
            transition={{
              duration: 0.2,
            }}
            className="
              fixed
              left-1/2
              top-1/2
              -translate-x-1/2
              -translate-y-1/2
              w-full
              max-w-md
              rounded-3xl
              border
              border-slate-200
              dark:border-slate-800
              bg-white/90
              dark:bg-slate-950/90
              backdrop-blur-2xl
              shadow-2xl
              overflow-hidden
              z-1000
            "
          >
            {/* Header */}
            <div
              className="
                flex
                items-center
                justify-between
                p-6
                border-b
                border-slate-200
                dark:border-slate-800
              "
            >
              <div className="flex items-center gap-4">
                <div
                  className="
                    w-14
                    h-14
                    rounded-2xl
                    bg-red-100
                    dark:bg-red-500/10
                    flex
                    items-center
                    justify-center
                  "
                >
                  <LogOut
                    className="
                      text-red-500
                    "
                  />
                </div>

                <div>
                  <h2
                    className="
                      text-xl
                      font-bold
                      text-slate-900
                      dark:text-white
                    "
                  >
                    Logout
                  </h2>

                  <p
                    className="
                      text-sm
                      text-slate-500
                      dark:text-slate-400
                      mt-1
                    "
                  >
                    End your current session
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="
                  p-2
                  rounded-xl
                  hover:bg-slate-100
                  dark:hover:bg-slate-900
                  transition-all
                "
              >
                <X
                  size={18}
                  className="
                    text-slate-500
                  "
                />
              </button>
            </div>

            {/* Body */}
            <div className="p-6">
              <p
                className="
                  text-slate-600
                  dark:text-slate-300
                  leading-relaxed
                "
              >
                Are you sure you want to logout from
                your LibroStack workspace?
              </p>

              {/* Actions */}
              <div className="flex gap-3 mt-8">
                <button
                  onClick={onClose}
                  className="
                    flex-1
                    h-12
                    rounded-2xl
                    border
                    border-slate-200
                    dark:border-slate-700
                    text-slate-700
                    dark:text-slate-300
                    hover:bg-slate-100
                    dark:hover:bg-slate-900
                    transition-all
                    font-medium
                    cursor-pointer
                  "
                >
                  Cancel
                </button>

                <button
                  onClick={onConfirm}
                  className="
                    flex-1
                    h-12
                    rounded-2xl
                    bg-red-500
                    hover:bg-red-600
                    text-white
                    transition-all
                    font-medium
                    cursor-pointer
                  "
                >
                  Logout
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default LogoutModal;