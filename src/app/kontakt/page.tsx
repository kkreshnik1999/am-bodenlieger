import { permanentRedirect } from "next/navigation";

export default function KontaktRedirectPage() {
  permanentRedirect("/contact");
}