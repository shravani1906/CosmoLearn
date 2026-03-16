import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useDispatch } from "react-redux";
import { addXP } from "../redux/xpSlice";

import Space3D from "../components/Space3D";
import { planets } from "../utils/planetsData";
import { planetQuizzes } from "../utils/planetQuizzes";
import { getAPOD } from "../services/nasaService";

function PlanetLearning() {
  const dispatch = useDispatch();

  const [selected, setSelected] = useState(planets[0]);
  const [quizActive, setQuizActive] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [feedback, setFeedback] = useState("");

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const quiz = planetQuizzes[selected.name];
  const currentQ = quiz?.[questionIndex];

  useEffect(() => {
    async function fetchAPOD() {
      try {
        const apod = await getAPOD();
        setData(apod);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchAPOD();
  }, []);

  useEffect(() => {
    setQuizActive(false);
    setQuestionIndex(0);
    setFeedback("");
  }, [selected]);

  function checkAnswer(i) {
    if (i === currentQ.correct) {
      setFeedback("✅ Correct +10 XP");
      dispatch(addXP(10));
    } else {
      setFeedback("❌ Wrong answer");
    }
  }

  function nextQ() {
    if (questionIndex < quiz.length - 1) {
      setQuestionIndex(questionIndex + 1);
      setFeedback("");
    }
  }

  function prevQ() {
    if (questionIndex > 0) {
      setQuestionIndex(questionIndex - 1);
      setFeedback("");
    }
  }

  return (
    <div className="planet-learning">
      <div className="planet-left">
        <h1 className="planet-title">Planet Explorer</h1>

        <select
          className="planet-dropdown"
          value={selected.name}
          onChange={(e) => {
            const p = planets.find((pl) => pl.name === e.target.value);
            setSelected(p);
          }}
        >
          {planets.map((p) => (
            <option key={p.name}>{p.name}</option>
          ))}
        </select>

        {loading && <p>Loading NASA discovery...</p>}

        {data && (
          <div className="apod glass">
            <h3>{data.title}</h3>
            <p>{data.explanation.slice(0, 200)}...</p>
          </div>
        )}

        <div className="planet-info">
          <h2>{selected.name}</h2>
          <p>{selected.description}</p>

          <button className="quiz-btn" onClick={() => setQuizActive(true)}>
            Start Quiz
          </button>
        </div>

        <AnimatePresence>
          {quizActive && currentQ && (
            <motion.div
              className="quiz glass"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <h3>{selected.name} Quiz</h3>

              <p>{currentQ.question}</p>

              <div className="quiz-options">
                {currentQ.options.map((opt, i) => (
                  <button key={i} onClick={() => checkAnswer(i)}>
                    {opt}
                  </button>
                ))}
              </div>

              {feedback && <p>{feedback}</p>}

              <div className="quiz-nav">
                <button onClick={prevQ}>⬅</button>
                <button onClick={nextQ}>➡</button>
              </div>

              <button
                className="close-quiz"
                onClick={() => setQuizActive(false)}
              >
                Close
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <Space3D selected={selected} />
    </div>
  );
}

export default PlanetLearning;
