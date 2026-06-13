import "./ExerciseCard.css";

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
    <article className="exercise-card">
      <img className="exercise-image" src={image} alt={title} />

      <div className="exercise-content">
        <h2>{title}</h2>
        <p>{description}</p>
      </div>

      <span className="exercise-arrow">›</span>
    </article>
  );
}