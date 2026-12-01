import { permanentRedirect } from "next/navigation";

export default function LeistungenRedirectPage() {
  permanentRedirect("/services");
}