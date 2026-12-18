import Image from 'next/image';
import groveImage from '../../../../../public/images/home/farmtoescape/canopy.png';
import estateImage from '../../../../../public/images/about/openchocolated3.png';
import craftImage from '../../../../../public/images/about/cocoacut.png';

import styles from './ExperienceProposalsSection.module.css';

const EXPERIENCES = [
  {
    id: 'cacao-grove',
    title: 'Walk in the Cacao Grove',
    experience:
      'Step beneath the estate canopy, meet cacao at the tree, and learn how soil, shade, and patience farming shape every harvest.',
    includes:
      'A guided farm walk, a close look at ripe cacao pods, seasonal farm stories, and a tasting of estate chocolate.',
    image: groveImage,
    alt: 'A ripe cacao pod growing in the Mallinas grove',
  },
  {
    id: 'chocolate-craft',
    title: 'Craft Your Own Chocolate',
    experience:
      'Follow cacao from roasted bean to finished bar as you temper, mould, and finish a chocolate creation of your own.',
    includes:
      'Hands-on guidance, ingredients and tools, a tasting flight, and your personally crafted chocolate to take home.',
    image: craftImage,
    alt: 'Handcrafted Mallinas chocolate bars arranged on a work table',
  },
  {
    id: 'estate-tasting',
    title: 'The Estate Tasting Table',
    experience:
      'Slow down for a guided tasting that reveals the aromas, textures, and changing character of cacao across each recipe.',
    includes:
      'A curated selection of bars and pralines, palate pairings, tasting notes, and conversation with the Mallinas team.',
    image: estateImage,
    alt: 'The green Mallinas estate surrounded by a tropical canopy',
  },
];

export default function ExperienceProposalsSection() {
  return (
    <section className={styles.section} aria-labelledby="experience-proposals-title">
      <div className={styles.inner}>
        <div className={styles.headingBlock}>
          <h2 id="experience-proposals-title" className={styles.title}>
            Discover Our Experiences
          </h2>

          <div className={styles.intro}>
            <div className={styles.introCopy}>
              <p>{EXPERIENCES.map((experience) => experience.experience).join(' ')}</p>
            </div>
          </div>
        </div>

        <div className={styles.gallery}>
          {EXPERIENCES.map((experience) => (
            <article className={styles.experience} key={experience.id}>
              <div className={styles.imageWrap}>
                <Image
                  src={experience.image}
                  alt={experience.alt}
                  fill
                  sizes="(max-width: 760px) 90vw, (max-width: 1100px) 45vw, 31vw"
                  className={styles.image}
                />
              </div>

              <div className={styles.experienceCopy}>
                <h3>{experience.title}</h3>
                <p className={styles.includes}>{experience.includes}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
