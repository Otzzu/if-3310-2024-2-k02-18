import { Dialog } from "@headlessui/react";
import { Button } from "./button"; 
import React from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedContent: string) => void;
  content: string;
}

const Modal = ({ isOpen, onClose, onSave, content }: ModalProps) => {
  const [editedContent, setEditedContent] = React.useState(content);

  const handleSave = () => {
    onSave(editedContent);
    onClose();
  };

  return (
    <Dialog open={isOpen} onClose={onClose}>
      <div className="fixed inset-0 bg-black bg-opacity-30" />
      
      <Dialog.Panel className="fixed inset-1/4 bg-white p-6 rounded-lg w-1/2">
        <Dialog.Title className="text-xl font-semibold">Edit Post</Dialog.Title>
        <textarea
          value={editedContent}
          onChange={(e) => setEditedContent(e.target.value)}
          className="w-full mt-4 p-2 border border-gray-300 rounded-md"
        />
        <div className="mt-4 flex justify-end gap-2">
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button onClick={handleSave}>Save</Button>
        </div>
      </Dialog.Panel>
    </Dialog>
  );
};

export default Modal;
