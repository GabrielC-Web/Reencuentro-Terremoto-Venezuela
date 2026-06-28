"use client";

import { useState } from "react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Alert from "@/components/ui/Alert";
import { dict } from "@/lib/i18n/config";

/**
 * Inline identity-verification request shown on minor case detail pages.
 * On submit it hides the form and confirms the request (mocked).
 */
export default function MinorRestrictionGate() {
  const [requested, setRequested] = useState(false);

  if (requested) {
    return <Alert variant="success">{dict.detail.minorForm.successMessage}</Alert>;
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setRequested(true);
      }}
      className="space-y-4 rounded-[var(--radius-card)] border border-line bg-surface-2 p-4"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Input required label={dict.detail.minorForm.firstName} />
        <Input required label={dict.detail.minorForm.lastName} />
        <Input required label={dict.detail.minorForm.idNumber} />
        <Input required type="email" label={dict.detail.minorForm.email} />
      </div>
      <Button type="submit">{dict.detail.minorForm.submit}</Button>
    </form>
  );
}
