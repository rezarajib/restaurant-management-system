import { useState } from "react";
import { Button, InputField, SelectField } from "../../../components/common";

const DEFAULT_GUESTS = [
  { value: "2", label: "2 Guests" },
  { value: "4", label: "4 Guests" },
];

export default function ReservationForm({
  guestOptions = DEFAULT_GUESTS,
  submitLabel = "Confirm Reservation",
  onSuccess,
}) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    guests: guestOptions[0]?.value || "2",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    onSuccess?.(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <InputField
        id="name"
        label="Full Name"
        placeholder="Enter your name"
        required
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <InputField
        id="phone"
        label="Phone Number"
        type="tel"
        placeholder="+880 1700-000000"
        required
        value={form.phone}
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <InputField
          id="date"
          label="Preferred Date"
          type="date"
          required
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />
        <SelectField
          id="guests"
          label="Guests"
          options={guestOptions}
          value={form.guests}
          onChange={(e) => setForm({ ...form, guests: e.target.value })}
        />
      </div>
      <Button type="submit" variant="dark" className="w-full justify-between">
        {submitLabel}
      </Button>
    </form>
  );
}