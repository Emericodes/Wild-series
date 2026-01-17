import { useEffect, useState } from "react";
import "./programs.css";

interface Program {
  id: number;
  title: string;
  synopsis: string;
  poster: string;
  country: string;
  year: number;
}

function Programs() {
  const [programsList, setProgramsList] = useState<Program[]>([]);

  useEffect(() => {
    fetch("http://localhost:3310/api/programs")
      .then((response) => response.json())
      .then((data) => {
        setProgramsList(data);
      })
      .catch((error) => console.error("Erreur de récupération:", error));
  }, []);

  return (
    <div>
      <h1>Wild Series</h1>
      <ul>
        {programsList.map((program) => (
          <div key={program.id} className="program-card">
            <h2>{program.title}</h2>
            <p className="program-synopsis">{program.synopsis}</p>
            <img
              src={program.poster}
              alt={program.title}
              className="program-poster"
            />
            <p>{program.country}</p>
            <p> {program.year}</p>
          </div>
        ))}
      </ul>
    </div>
  );
}

export default Programs;
