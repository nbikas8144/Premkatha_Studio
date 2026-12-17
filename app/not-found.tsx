import Link from "next/link";
import { Banner } from "@/components/sections";
import { photos } from "@/lib/media";
export default function NotFound() {
  return (
    <>
      <Banner title="Page not found" label="404" photo={photos.courtyard} />
      <div className="center section">
        <Link className="btn" href="/">
          Back to Home
        </Link>
      </div>
    </>
  );
}
