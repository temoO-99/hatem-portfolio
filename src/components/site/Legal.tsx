import { PageHeader } from "./ui";

export default function Legal({ title, sub, status, sections }: { title: string; sub: string; status: string; sections: [string, string[]][] }) {
  return (
    <>
      <PageHeader title={title} sub={sub} status={status} />
      <div className="legal">{sections.map(([h, ps]) => <section key={h}><h2>{h}</h2>{ps.map((p) => <p key={p}>{p}</p>)}</section>)}</div>
    </>
  );
}
