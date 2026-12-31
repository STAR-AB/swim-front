import { steps } from "../data";
import { Link } from "react-router";
export default function Home() {
  return (
    <div className="home">
      <h1>How to become a student at 1337</h1>

      <div className="steps">
        {/* One card per step of the roadmap */}
        {steps.map((step) => (
          <div key={step.id} className="step">
            <h2>
              {step.position}. {step.title}
            </h2>
            <p>{step.content}</p>
          </div>
        ))}
      </div>
      <Link to="/exercises" className="button">
        Start Practicing
      </Link>
    </div>
  );
}
