import { notFound } from "next/navigation";

// renders the translated 404 per request, so its scripts get the CSP nonce (the static /_not-found cannot)
export default function CatchAll() {
  notFound();
}
