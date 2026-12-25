import Link from "next/link";
import { PageHeader } from "@/components/site/ui";

export default function NotFound() {
  return (
    <>
      <PageHeader title="404" status="not_found" sub="There's no page at this address. It may have moved, or the link may be wrong." />
      <div className="section lost"><div className="container row"><Link className="btn btn--primary" href="/">Go home</Link><Link className="btn" href="/portfolio">See my work</Link></div></div>
    </>
  );
}
