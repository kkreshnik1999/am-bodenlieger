import { permanentRedirect } from "next/navigation";

export default function UeberUnsRedirectPage() {
  permanentRedirect("/about");
}