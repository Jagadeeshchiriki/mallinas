import Image from 'next/image';
import Link from 'next/link';
import growingImage from '../../../public/images/farmtobar/Growing.jpg';
import harvestingImage from '../../../public/images/farmtobar/Harvesting.jpg';
import fermentationImage from '../../../public/images/farmtobar/Fermentation.jpg';
import roastingImage from '../../../public/images/farmtobar/Roasting.jpg';
import grindingImage from '../../../public/images/farmtobar/Grinding.png';
import mouldingImage from '../../../public/images/farmtobar/Moulding.jpg';

import styles from './farm-to-bar.module.css';

export const metadata = {
  title: "Farm to Bar | Mallina's Chocolates",
  description:
    "Follow Mallina's farm-to-bar journey from cacao grown in the Godavari canopy to carefully crafted artisan chocolate.",
};

const processSteps = [
  {
    title: 'Grown Beneath the Godavari Canopy',
    body: [
      'Natural farming is at the heart of Mallinas. From our own farm in Tanuku, West Godavari, Andhra Pradesh, 20-year-old cacao trees grow beneath coconut palms where fallen leaves decompose to nourish the soil.',
      'Flood-irrigated groves thrive naturally as hens forage, earthworms aerate the earth into vermicompost, and composted cow manure enriches every harvest.',
    ],
    image: growingImage,
    alt: 'Cacao trees growing beneath coconut palms at the Mallinas estate',
  },
  {
    title: 'Harvested at the Right Moment',
    body: [
      'Our main harvest runs from January to March, with pods ripening five to six months after pollination. We gently tap each pod and listen for a hollow sound before cutting it with a pruning knife.',
      'Each ripe pod is cracked open with a wooden stick to scoop out fresh cacao beans coated in sweet white mucilage.',
    ],
    image: harvestingImage,
    alt: 'Ripe cacao pods being harvested on the Mallinas farm',
  },
  {
    title: 'Fermented Slowly, Dried with Patience',
    body: [
      'Beans ferment for seven days in wooden boxes covered with banana leaves. Daily turning lets air in as yeasts and bacteria reach 45–50°C, developing deep chocolate notes.',
      'Once cut-tested for colour, beans are spread in thin layers inside an enclosed solar dryer and turned evenly, protected from rain, dust, and pests.',
    ],
    image: fermentationImage,
    alt: 'Fresh cacao beans fermenting and drying in small batches',
  },
  {
    title: 'Roasted for Flavour, Winnowed with Care',
    body: [
      'Sun-dried beans are roasted in small batches, tuning time and temperature to bring out the fruity notes of Godavari cacao before quick cooling crisps the shells.',
      'In our winnowing machine, air lifts away lighter shells while heavier nibs pass through four to five times until clean.',
    ],
    image: roastingImage,
    alt: 'Small-batch roasted cacao beans and nibs being winnowed',
  },
  {
    title: 'Refined for a Smooth Melt',
    body: [
      'Cocoa nibs are slowly ground between granite rollers in a stone melanger, releasing cocoa butter into cocoa mass until particles reach 18–20 microns over 72 hours.',
      'Gentle warmth and constant mixing during conching coat every particle, smoothing texture and letting sharp fermentation notes dissipate.',
    ],
    image: grindingImage,
    alt: 'Cocoa nibs being refined in a granite stone melanger',
  },
  {
    title: 'Tempered, Moulded and Finished by Hand',
    body: [
      'Using tabling, seeding, and cocoa butter silk, we temper chocolate for stable Form V crystals—giving each bar a glossy finish, clean snap, and smooth melt.',
      'Tempered chocolate is poured into polycarbonate moulds, vibrated to release air, and hand-sealed in airtight pouches to preserve aroma.',
    ],
    image: mouldingImage,
    alt: 'Tempered chocolate moulded and finished by hand',
    loading: 'eager',
  },
];

export default function FarmToBarPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <Image
          src="/images/farmtobar/farmhouse.png"
          alt="Aerial view of Mallina’s farm surrounded by the Godavari coconut canopy"
          fill
          priority
          sizes="100vw"
          className={styles.heroImage}
        />
        <div className={styles.heroShade} />
        <div className={styles.heroContent}>
          
          <h1>
            <span className={styles.headlineLine1}>From Our Farm</span>
            <span className={styles.headlineLine2}>Into Every Bar</span>
          </h1>
          <p>
            One place, one closely watched journey—from living cacao trees to chocolate
            made with a true sense of origin.
          </p>
        </div>
      </section>

      <section className={styles.intro} id="our-process">
        
        <h2>Where Nature Becomes Chocolate.</h2>
        <p>
          Farm to bar means knowing where flavour begins. At Mallina&apos;s, every stage is
          connected: the shaded grove, the ripe fruit, the patience transformation of the
          bean, and the final craft of the bar.
        </p>
      </section>

      <div className={styles.process}>
        {processSteps.map((step, index) => (
          <section
            className={`${styles.chapter} ${index % 2 === 1 ? styles.chapterReverse : ''}`}
            key={step.title}
          >
            <div className={styles.chapterImageWrap}>
              <Image
                src={step.image}
                alt={step.alt}
                fill
                loading={step.loading}
                sizes="(max-width: 760px) 100vw, 50vw"
                className={styles.chapterImage}
              />
            </div>
            <div className={styles.chapterCopy}>
              <h2>{step.title}</h2>
              {step.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className={styles.closing}>
        <div className={styles.closingInner}>
        
          <h2>The farm is present in every square.</h2>
          <p>
            Explore chocolate shaped by origin, thoughtful farming and careful craft in
            the Godavari region.
          </p>
          <Link href="/shop" className={styles.shopLink}>
            Explore our chocolate <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
