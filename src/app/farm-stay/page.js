import Image from 'next/image';

import stayImage from '../../../public/images/farmstay/stay.png';
import poolImage from '../../../public/images/farmstay/pool.png';
import hallImage from '../../../public/images/farmstay/functionhall.png';
import farmImage from '../../../public/images/farmstay/explorefarm1.png';
import chocolateImage from '../../../public/images/farmstay/chocolatemaking1.png';

import Reveal from './Reveal';
import styles from './farm-stay.module.css';

export const metadata = {
  title: "Farm Stay | Mallina's Chocolates",
  description:
    "Stay, relax, celebrate, explore the cocoa farm, and experience chocolate making at Mallina's farm stay.",
};

const experiences = [
  {
    id: 'stay',
    title: 'A Peaceful Farm Stay',
    description:
      'Relax in thoughtfully designed rooms with modern comforts and serene views of the cocoa farm, where nature keeps you company at every moment.',
    image: stayImage,
    alt: 'Comfortable room at the Mallinas farm stay',
  },
  {
    id: 'pool',
    title: 'Refresh, Relax & Rejuvenate',
    description:
      'Take a refreshing dip, unwind by the poolside, and enjoy the calm green surroundings of the farm.',
    image: poolImage,
    alt: 'Swimming pool surrounded by greenery at the farm stay',
  },
  {
    id: 'hall',
    title: 'Celebrate Life’s Special Moments',
    description:
      'A spacious, air-conditioned hall for reunions, family gatherings, corporate meets, and special celebrations within the farm setting.',
    image: hallImage,
    alt: 'Function hall prepared for a celebration',
  },
  {
    id: 'farm',
    title: 'Explore Our Cocoa Farm',
    description:
      'Walk among the cacao trees, learn about natural farming, and see how fine cocoa beans begin their journey to become chocolate.',
    image: farmImage,
    alt: 'Cacao pods growing on trees at the Mallinas farm',
  },
  {
    id: 'chocolate',
    title: 'Craft Your Own Chocolate',
    description:
      'Join the chocolate-making process, from roasting and grinding to tempering and moulding, and discover the craft behind every bar.',
    image: chocolateImage,
    alt: 'A child learning chocolate making at Mallinas',
  },
];

export default function FarmStayPage() {
  return (
    <div className={styles.page}>
      <section className={styles.intro}>
        <h1>Stay, Explore &amp; Experience</h1>
        <p>
          A farm stay that brings together comfort, nature, celebrations, the cocoa farm,
          and the joy of making chocolate—all in one place.
        </p>
      </section>

      <div className={styles.experiences}>
        {experiences.map((experience, index) => {
          const imageFirst = index % 2 === 0;

          return (
            <section
              className={`${styles.experience} ${imageFirst ? styles.imageFirst : styles.imageLast}`}
              key={experience.id}
            >
              <Reveal
                className={styles.revealFrame}
                direction={imageFirst ? 'left' : 'right'}
                delay={`${index * 70}ms`}
              >
                <div className={styles.visual}>
                  <Image
                    src={experience.image}
                    alt={experience.alt}
                    fill
                    preload={index === 0}
                    sizes="(max-width: 800px) 100vw, 58vw"
                    className={styles.experienceImage}
                  />
                </div>
              </Reveal>

              <div className={styles.copy}>
                <h2>{experience.title}</h2>
                <p>{experience.description}</p>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
