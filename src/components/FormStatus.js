import { AlertCircle, CheckCircle2 } from "lucide-react";
import { telHref, whatsappHref, business } from "@/lib/site";

export default function FormStatus({ status, message }) {
  if (status === "success")
    return (
      <p role="status" className="flex items-start gap-2 rounded-xl bg-emerald-50 p-3 text-sm font-medium text-emerald-800">
        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /> {message}
      </p>
    );
  if (status === "error")
    return (
      <div role="alert" className="flex items-start gap-2 rounded-xl bg-red-50 p-3 text-sm text-red-800">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <p>
          {message}{" "}
          <a href={telHref(0)} className="font-semibold underline">Call {business.phones[0].display}</a> or{" "}
          <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="font-semibold underline">WhatsApp us</a>.
        </p>
      </div>
    );
  return null;
}
