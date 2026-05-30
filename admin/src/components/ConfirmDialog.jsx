import Modal from "./Modal";
import { cn } from "../utils";

const ConfirmDialog = ({ open, onClose, onConfirm, title, description, danger = false }) => (
  <Modal open={open} onClose={onClose} title={title}>
    <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">{description}</p>
    <div className="flex items-center gap-3 justify-end">
      <button onClick={onClose} className="px-4 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">Cancel</button>
      <button onClick={() => { onConfirm(); onClose(); }} className={cn("px-4 py-2 text-sm rounded-lg font-medium transition-colors", danger ? "bg-red-600 hover:bg-red-700 text-white" : "bg-orange-600 hover:bg-orange-700 text-white")}>
        {danger ? "Delete" : "Confirm"}
      </button>
    </div>
  </Modal>
);

export default ConfirmDialog;
