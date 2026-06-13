import ExerciseCard from "./ExerciseCard";
import "./ExercisePanel.css";

const exercises = [
  {
    title: "Puxada frontal",
    description: "3 séries x 12 repetições",
    image: "/image1.png",
  },
  {
    title: "Remada curvada",
    description: "3 séries x 12 repetições",
    image: "/image2.png",
  },
  {
    title: "Remada unilateral",
    description: "3 séries x 12 repetições",
    image: "/image3.png",
  },
  {
    title: "Levantamento terra",
    description: "3 séries x 12 repetições",
    image: "/image4.png",
  },
];

export default function ExercisePanel() {
  return (
    <section className="exercise-panel">
      <p className="panel-info">info</p>

      <div className="panel-header">
        <h1>Exercícios</h1>
        <span>{exercises.length}</span>
      </div>

      <div className="cards-container">
        {exercises.map((exercise) => (
          <ExerciseCard
            key={exercise.title}
            title={exercise.title}
            description={exercise.description}
            image={exercise.image}
          />
        ))}
      </div>
    </section>
  );
}