import FadeIn from "../animations/FadeIn";
import styles from "./TeamCard.module.css";

export default function TeamCard({ member, index = 0 }) {
  return (
    <FadeIn delay={index * 0.1}>
      <div className={styles.card}>
        <div className={styles.imageWrap}>
          <img
            src={member.photo}
            alt={member.name}
            className={styles.image}
          />
        </div>
        <div className={styles.content}>
          <h3 className={styles.name}>{member.name}</h3>
          <p className={styles.position}>
            {member.position}
          </p>
          <p className={styles.bio}>{member.bio}</p>
        </div>
      </div>
    </FadeIn>
  );
}
