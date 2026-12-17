import Image from "next/image";
import Link from "next/link";
import { logo } from "@/lib/media";
import { studio } from "@/lib/studio";

export function Brand() {
  return (
    <Link className="brand" href="/" aria-label={studio.name + " home"}>
      {logo ? (
        <Image src={logo} width={176} height={76} alt={studio.name} priority />
      ) : (
        <>
          <span>Premkatha</span>
          <small>Studio</small>
        </>
      )}
    </Link>
  );
}
