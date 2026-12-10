import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Compass, RotateCcw, ArrowRight, CheckCircle2 } from 'lucide-react';
import { finderQuestions, recommendCourseId } from '../data/sections';
import { courses } from '../data/courses';
import Badge from './ui/Badge';
import Reveal from './ui/Reveal';

export default function CourseFinder() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});

  const isDone = step >= finderQuestions.length;
  const currentQ = finderQuestions[step];
  const recommendedId = isDone ? recommendCourseId(answers) : null;
  const recommended = courses.find((c) => c.id === recommendedId);

  const selectOption = (questionId, optionId) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionId }));
    setStep((s) => s + 1);
  };

  const reset = () => {
    setAnswers({});
    setStep(0);
  };

  return (
    <section className="finder" id="course-finder" aria-labelledby="finder-h">
      <div className="container">
        <Reveal>
          <div className="finder__box">
            <div className="finder__intro">
              <Badge variant="dark-accent">
                <Compass size={14} aria-hidden="true" /> 3-Step Course Finder
              </Badge>
              <h2 id="finder-h">Not sure which path fits you?</h2>
              <p>Answer three quick questions and get a personalised recommendation from our 7 career programs.</p>
              {!isDone && (
                <div className="finder__progress" aria-label={`Question ${step + 1} of ${finderQuestions.length}`}>
                  <div className="finder__bar">
                    <span style={{ width: `${((step + 1) / finderQuestions.length) * 100}%` }} />
                  </div>
                  <small>Step {step + 1} of {finderQuestions.length}</small>
                </div>
              )}
            </div>

            <div className="finder__panel">
              {!isDone ? (
                <div className="finder__quiz">
                  <h3>{currentQ.question}</h3>
                  <div className="finder__options" role="group" aria-label={currentQ.question}>
                    {currentQ.options.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        className="finder__opt"
                        onClick={() => selectOption(currentQ.id, opt.id)}
                      >
                        <span>{opt.label}</span>
                        <ArrowRight size={16} aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                  {step > 0 && (
                    <button type="button" className="finder__back" onClick={() => setStep((s) => s - 1)}>
                      ← Previous question
                    </button>
                  )}
                </div>
              ) : (
                <div className="finder__result" role="status" aria-live="polite">
                  <div className="finder__result-head">
                    <CheckCircle2 size={22} aria-hidden="true" />
                    <span>Recommended Program</span>
                  </div>
                  <h3>{recommended.title}</h3>
                  <p>{recommended.blurb}</p>
                  <div className="finder__result-meta">
                    <span>{recommended.duration}</span>
                    <span>•</span>
                    <span>{recommended.level}</span>
                    <span>•</span>
                    <span>{recommended.modules}</span>
                  </div>
                  <div className="finder__result-cta">
                    <Link className="btn btn--primary" to={recommended.route}>
                      Explore program <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                    <a className="btn btn--outline-light" href="#contact">
                      Book free demo
                    </a>
                    <button type="button" className="finder__reset" onClick={reset}>
                      <RotateCcw size={15} aria-hidden="true" /> Retake quiz
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
