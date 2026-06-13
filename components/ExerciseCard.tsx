import styles from "./ExerciseCard.module.css";

type ExerciseCardProps = {
  title: string;
  description: string;
  image: string;
};

export default function ExerciseCard({
  title,
  description,
  image,
}: ExerciseCardProps) {
  return (
    <article className={styles.exerciseCard}>
      <img className={styles.exerciseImage} src={image} alt={title} />

      <div className={styles.exerciseContent}>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>

      <span className={styles.exerciseArrow}>›</span>
    </article>
  );
}