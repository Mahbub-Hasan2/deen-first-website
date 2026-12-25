import Image from "next/image";
import type { Content } from "@/content/en";
import amal from "./screens/amal.png";
import amalBn from "./screens/amal-bn.png";
import prayer from "./screens/prayer.png";
import prayerBn from "./screens/prayer-bn.png";
import quran from "./screens/quran.png";
import quranBn from "./screens/quran-bn.png";

const screens = { en: { quran, prayer, amal }, bn: { quran: quranBn, prayer: prayerBn, amal: amalBn } };

export function Features({ t }: { t: Content }) {
  const shown = screens[t.lang as keyof typeof screens];
  const list = (["quran", "prayer", "amal"] as const).map((name) => ({ ...t.features[name], image: shown[name] }));

  return (
    <section id="features" className="py-24 sm:py-36">
      <div className="wrap">
        <h2 className="display max-w-[13ch] bn:max-w-[17ch] text-5xl sm:text-7xl bn:text-[2.6rem] bn:sm:text-[3.75rem]">{t.features.title}</h2>
        <ul className="mt-14 grid gap-x-10 gap-y-20 sm:mt-20 lg:grid-cols-3">
          {list.map((f, i) => (
            <li key={f.title} className={["", "lg:mt-24", "lg:mt-48"][i]}>
              <Image
                src={f.image}
                alt={f.alt}
                sizes="(min-width: 64rem) 22rem, (min-width: 40rem) 24rem, 80vw"
                className="mx-auto w-[min(100%,21rem)] rounded-[2rem] ring-8 ring-deep lg:mx-0"
              />
              <h3 className="mt-9 text-2xl leading-tight [font-stretch:88%] sm:text-3xl bn:leading-snug">{f.title}</h3>
              <p className="mt-3 max-w-[34rem] text-soft">{f.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
