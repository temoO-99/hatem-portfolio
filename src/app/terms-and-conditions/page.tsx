import type { Metadata } from "next";
import { contact } from "@/data/content";
import Legal from "@/components/site/Legal";

export const metadata: Metadata = { title: "Terms and Conditions" };
export default function Terms() {
  return <Legal title="Terms and Conditions" status="terms" sub="Last updated: December 24, 2026" sections={[
    ["About this site", ["This site presents the work, services and writing of Hatem Mohamed. The information is general and can change."]],
    ["Projects shown here", ["Some projects were built for employers or clients, and their names and trademarks belong to their owners. The landing pages are concept demos for fictional businesses. Their names, reviews and contact details are samples."]],
    ["Services", ["Nothing on this site is a binding offer. Any work is covered by a separate written agreement that sets out scope, price and ownership."]],
    ["Articles and code", ["Code in the articles is an illustration. Review and test it before you use it in your own system. Public repositories follow the license stated in each one."]],
    ["External links", ["I'm not responsible for the content or availability of other websites linked from here."]],
    ["Contact", [`Questions about these terms can be sent to ${contact.email}.`]],
  ]} />;
}
