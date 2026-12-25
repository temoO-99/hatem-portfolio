import type { Metadata } from "next";
import { contact } from "@/data/content";
import Legal from "@/components/site/Legal";

export const metadata: Metadata = { title: "Privacy Policy" };
export default function Privacy() {
  return <Legal title="Privacy Policy" status="privacy" sub="Last updated: December 24, 2026" sections={[
    ["The short version", ["This is a personal portfolio. It has no analytics, no advertising and no tracking cookies."]],
    ["What is stored in your browser", ["If you change the site settings (smooth scroll, custom cursor or background animations), your choices are saved in your browser's local storage. They stay on your device, and you can remove them by clearing the site data."]],
    ["Hosting", ["The company hosting this site may process technical data, such as your IP address and browser type, to deliver pages and keep the service secure."]],
    ["When you contact me", ["If you write to me, I use your message and contact details to reply and to discuss the work. I don't sell them or use them for marketing."]],
    ["External links", ["This site links to services such as GitHub, LinkedIn and WhatsApp. They have their own privacy policies. The latest GitHub repository name in the status bar is fetched by the server, not by your browser."]],
    ["Questions", [`Write to ${contact.email} if you have a question, or want me to delete a message you sent.`]],
  ]} />;
}
