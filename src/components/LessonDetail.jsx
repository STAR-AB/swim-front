import { useParams } from "react-router";
import { lessons } from "../data";

export default function LessonDetail() {
  // get the id from the url
  const { id } = useParams();
  // find the lessen id in the lessens array
  const lesson = lessons.find((less) => less.id === parseInt(id));
  if (!lesson) return <h1>the lesson not found</h1>;
  return (
    <div className="exercise-detail">
      <h1>{lesson.title}</h1>
      <p>
        <strong>content :</strong>
      </p>
      <pre className="expected">{lesson.content}</pre>
      <p>
        <strong>example :</strong>
      </p>
      <pre className="expected">{lesson.example}</pre>
    </div>
  );
}
