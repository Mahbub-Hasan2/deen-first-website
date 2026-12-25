import Image, { type StaticImageData } from "next/image";
import amal from "./screens/amal.png";
import prayer from "./screens/prayer.png";
import quran from "./screens/quran.png";

type Feature = { title: string; text: string; image: StaticImageData; alt: string };

const features: Feature[] = [
  {
    title: "Read the Quran, a little every day",
    text: "Unchanged Arabic text from Tanzil, ayah by ayah or in the lines of the Madinah Mushaf, with English and Bengali translations. Your place is kept, and a Khatm plan tells you how much to read today.",
    image: quran,
    alt: "The Quran reader in the app, on the page where sura Al-Kahf begins.",
  },
  {
    title: "Prayer times that explain themselves",
    text: "Calculated on your phone with the usual method of your country, and the page says which one. Reminders, a Qibla compass and a Ramadan timetable stand beside them.",
    image: prayer,
    alt: "The prayer times page in the app: a line from Fajr to Isha for Dhaka, with Fajr next.",
  },
  {
    title: "Your own Amal, counted calmly",
    text: "Make a list of what you want to keep up, with a counter you can use without looking at it. Pause whenever you need to. There is no streak to lose.",
    image: amal,
    alt: "The Amal page in the app: 40 of 100 Istighfar counted, Durood done, Morning Adhkar still open.",
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 sm:py-36">
      <div className="wrap">
        <h2 className="display max-w-[13ch] text-5xl sm:text-7xl">What you keep up, in one quiet place</h2>
        <ul className="mt-14 grid gap-x-10 gap-y-20 sm:mt-20 lg:grid-cols-3">
          {features.map((f, i) => (
            <li key={f.title} className={["", "lg:mt-24", "lg:mt-48"][i]}>
              <Image
                src={f.image}
                alt={f.alt}
                sizes="(min-width: 64rem) 22rem, (min-width: 40rem) 24rem, 80vw"
                className="mx-auto w-[min(100%,21rem)] rounded-[2rem] ring-8 ring-deep lg:mx-0"
              />
              <h3 className="mt-9 text-2xl leading-tight [font-stretch:88%] sm:text-3xl">{f.title}</h3>
              <p className="mt-3 max-w-[34rem] text-soft">{f.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
