import emailjs from "@emailjs/browser";
import { profile } from "@/data/profile";

// EmailJS public IDs (safe to ship in the browser; they only allow sending through this template).
const EMAILJS = {
  serviceId: "service_4ppqwia",
  templateId: "template_48gslxr",
  publicKey: "YAURfMwF3Fh1_zHpa",
};

export type Message = { name: string; email: string; subject: string; message: string };

/** Sends the contact form through EmailJS. Shared by every theme. Throws on failure. */
export async function sendMessage(m: Message) {
  await emailjs.send(
    EMAILJS.serviceId,
    EMAILJS.templateId,
    {
      from_name: m.name,
      from_email: m.email,
      subject: m.subject,
      message: m.message,
      to_name: `${profile.firstName} ${profile.lastName}`,
    },
    { publicKey: EMAILJS.publicKey },
  );
}
