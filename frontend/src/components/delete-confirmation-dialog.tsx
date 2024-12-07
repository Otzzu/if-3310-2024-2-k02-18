import { AlertTriangle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export function DeleteConfirmationDialog({
  onDelete,
  open,
  setOpen,
  title,
  desc,
  buttonText,
}: {
  onDelete: () => void;
  open: boolean;
  setOpen: (open: boolean) => void;
  title: string;
  desc: string;
  buttonText: string;
}) {
  const handleDelete = async () => {
    await onDelete();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-gray-900">
            {title}
          </DialogTitle>
        </DialogHeader>
        <div className="flex items-center gap-3 py-3">
          <AlertTriangle className="h-10 w-10 text-red-500" />
          <DialogDescription className="text-base text-gray-600">
            {desc}
          </DialogDescription>
        </div>
        <DialogFooter className="items-center">
          <Button
            type="button"
            variant="outline"
            onClick={() => setOpen(false)}
            className="w-full border-gray-300 bg-white text-gray-700 hover:bg-gray-50 sm:w-auto"
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={handleDelete}
            className="w-full bg-red-600 text-white hover:bg-red-700 sm:w-auto"
          >
            {buttonText}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
