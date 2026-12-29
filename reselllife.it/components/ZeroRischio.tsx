import { Wallet, MessageCircle, Bot } from "lucide-react";
import Link from "next/link";
import { QUIZ_URL } from "@/lib/config";

const POINTS = [
  {
    icon: Wallet,
    title: "Un solo pagamento",
    text: "Un solo pagamento. Nessun abbonamento, nessun costo nascosto.",
  },
  {
    icon: Bot,
    title: "Bot incluso",
    text: "L'accesso al Bot Resellife è compreso nell'Academy.",
  },
  {
    icon: MessageCircle,
    title: "Supporto diretto",
    text: "Ti rispondiamo su WhatsApp, non a un ticket anonimo.",
  },
];

export default function ZeroRischio() {
  return (
    <section id="zero-rischio" aria-labelledby="zero-rischio-h" className="py-14 lg:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <ul className="grid gap-4 md:grid-cols-3">
          {POINTS.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rl-card p-6">
              <div className="w-11 h-11 rounded-xl bg-viola/20 border border-viola/40 grid place-items-center mb-4">
                <Icon className="w-5 h-5 text-viola" aria-hidden />
              </div>
              <h3 className="font-anton text-xl uppercase text-white mb-2">{title}</h3>
              <p className="font-poppins text-sm text-white/75 leading-relaxed">{text}</p>
            </li>
          ))}
        </ul>

        <div className="mt-8 text-center">
          <Link
            href={QUIZ_URL}
            className="inline-block py-4 px-8 rounded-btn bg-viola text-white font-poppins font-bold text-base uppercase tracking-wide"
          >
            FAI IL QUIZ
          </Link>
        </div>
      </div>
    </section>
  );
}
