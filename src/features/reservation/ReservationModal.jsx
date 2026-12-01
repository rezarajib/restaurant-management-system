import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Modal, Button } from "../../components/common";
import { useReservationData } from "../../hooks/useReservationData";
import ReservationForm from "./components/ReservationForm";

export default function ReservationModal({ isOpen, onClose }) {
  const [confirmed, setConfirmed] = useState(null);
  const { data } = useReservationData();

  const handleClose = () => {
    setConfirmed(null);
    onClose?.();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      subtitle={data?.subtitle || "Miro Dining"}
      title={confirmed ? "Table Reserved" : data?.title || "Book A Table"}
    >
      {confirmed ? (
        <div className="space-y-4 text-center">
          <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-700" />
          <p className="text-sm text-stone-700">
            Thank you, <span className="font-semibold">{confirmed.name}</span>! Your table for{" "}
            <span className="font-semibold">{confirmed.guests} guests</span> is reserved.
          </p>
          <Button variant="dark" onClick={handleClose}>Done</Button>
        </div>
      ) : (
        <ReservationForm
          guestOptions={data?.guestOptions}
          submitLabel={data?.submitLabel}
          onSuccess={(d) => setConfirmed(d)}
        />
      )}
    </Modal>
  );
}