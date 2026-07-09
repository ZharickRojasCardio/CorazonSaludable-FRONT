import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@mui/material";

interface ConfirmDeleteModalProps {
  open: boolean;
  title: string;
  onConfirm: () => void;
  onClose: () => void;
}

export default function ConfirmDeleteModal({
  open,
  title,
  onConfirm,
  onClose,
}: ConfirmDeleteModalProps) {
  return (
    <Dialog open={open}>
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>
        <div>{"Una vez eliminado, no se podrá recuperar."}</div>
      </DialogContent>
      <DialogActions>
        <Button
          variant="contained"
          size="small"
          color="warning"
          onClick={onClose}
          style={{
            textTransform: "none",
          }}
        >
          {"Cancelar"}
        </Button>
        <Button
          variant="contained"
          size="small"
          color="error"
          onClick={onConfirm}
          style={{
            textTransform: "none",
          }}
        >
          {"Eliminar"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
