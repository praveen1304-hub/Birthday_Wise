import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gamepad2, Sparkles, Trophy, RotateCcw, ArrowRight, CheckCircle2, Laugh } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/quizQuestions';

/**
 * Screen 6 — Cute Pastel Friendship Game Zone.
 */
export default function FriendshipQuiz({ onQuizAnswerSound, onQuizCompleteSound }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentQ = QUIZ_QUESTIONS[currentIndex];
  const hasAnswered = selectedOption !== null;
  const isCorrect = hasAnswered && selectedOption === currentQ.correctIndex;

  const handleSelectOption = (optionIdx) => {
    if (hasAnswered) return;
    setSelectedOption(optionIdx);
    const right = optionIdx === currentQ.correctIndex;
    if (right) {
      setScore((prev) => prev + 1);
    }
    onQuizAnswerSound?.(right);
  };

  const handleNext = () => {
    if (currentIndex + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
      onQuizCompleteSound?.();
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <section id="quiz" className="universe-section">
      <div
        className="aurora-orb"
        style={{
          width: 440,
          height: 440,
          background: 'radial-gradient(circle, rgba(255,192,221,0.55), transparent 70%)',
          bottom: '12%',
          left: '-6%',
        }}
      />

      <div className="section-inner" style={{ maxWidth: 780 }}>
        <div className="section-header">
          <div className="glass-pill">
            <Gamepad2 size={14} />
            <span>Friendship Game Zone</span>
          </div>
          <h2 className="section-title text-gradient-magic">
            HOW WELL DO WE KNOW US?
          </h2>
          <p className="section-subtitle">
            Let’s settle the eternal best-friend truths with a cute playful challenge! 🎀
          </p>
        </div>

        <div className="glass-panel" style={{ padding: '30px 26px', position: 'relative' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              marginBottom: 22,
              flexWrap: 'wrap',
            }}
          >
            <span style={{ fontSize: '0.88rem', color: '#8f3b74', fontWeight: 700 }}>
              {finished
                ? 'Quiz Completed ✨'
                : `Question ${currentIndex + 1} of ${QUIZ_QUESTIONS.length}`}
            </span>

            <motion.div
              key={score}
              initial={{ scale: 1.24 }}
              animate={{ scale: 1 }}
              className="glass-pill"
              style={{ padding: '5px 14px' }}
            >
              <Trophy size={14} color="#e28450" />
              <span>
                Score: {score} / {QUIZ_QUESTIONS.length}
              </span>
            </motion.div>
          </div>

          <AnimatePresence mode="wait">
            {!finished ? (
              <motion.div
                key={currentQ.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h3
                  className="font-display"
                  style={{
                    fontSize: 'clamp(1.22rem, 2.5vw, 1.55rem)',
                    color: '#482158',
                    fontWeight: 800,
                    marginBottom: 20,
                    lineHeight: 1.35,
                  }}
                >
                  {currentQ.id}. {currentQ.question}
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {currentQ.options.map((opt, idx) => {
                    const isPicked = selectedOption === idx;
                    const isOptionCorrect = idx === currentQ.correctIndex;

                    let borderColor = '#ffd5e6';
                    let bg = '#ffffff';
                    if (hasAnswered) {
                      if (isOptionCorrect) {
                        borderColor = '#e25f95';
                        bg = 'linear-gradient(135deg, #ffeaf3, #fff5d6)';
                      } else if (isPicked) {
                        borderColor = '#c6a7f7';
                        bg = '#f6edff';
                      }
                    }

                    return (
                      <motion.button
                        key={idx}
                        type="button"
                        whileHover={!hasAnswered ? { scale: 1.015, x: 4 } : {}}
                        whileTap={!hasAnswered ? { scale: 0.99 } : {}}
                        onClick={() => handleSelectOption(idx)}
                        disabled={hasAnswered}
                        style={{
                          textAlign: 'left',
                          padding: '15px 18px',
                          borderRadius: 16,
                          border: `1.5px solid ${borderColor}`,
                          background: bg,
                          color: '#482158',
                          fontSize: '0.96rem',
                          fontWeight: 700,
                          cursor: hasAnswered ? 'default' : 'pointer',
                          transition: 'all 0.22s ease',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 12,
                          boxShadow: '0 4px 12px rgba(224, 134, 178, 0.1)',
                        }}
                      >
                        <span>{opt}</span>
                        {hasAnswered && isOptionCorrect && (
                          <CheckCircle2 size={18} color="#d64f8a" />
                        )}
                      </motion.button>
                    );
                  })}
                </div>

                <AnimatePresence>
                  {hasAnswered && (
                    <motion.div
                      initial={{ opacity: 0, y: 12, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      style={{
                        marginTop: 22,
                        padding: '16px 18px',
                        borderRadius: 18,
                        background: isCorrect
                          ? 'linear-gradient(135deg, #fff1f7, #fff7dd)'
                          : '#f9f2ff',
                        border: isCorrect
                          ? '1.5px solid #ff9bc3'
                          : '1.5px solid #d4b8ff',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 12,
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        {isCorrect ? (
                          <Sparkles size={20} color="#e25f95" />
                        ) : (
                          <Laugh size={20} color="#8b5fc7" />
                        )}
                        <strong style={{ color: isCorrect ? '#c94682' : '#7b4bb7' }}>
                          {isCorrect ? 'Nailed It! ✨' : 'Haha Caught You! 😜'}
                        </strong>
                      </div>
                      <p style={{ color: '#5c376c', fontWeight: 600, fontSize: '0.95rem' }}>
                        {isCorrect ? currentQ.correctReaction : currentQ.wrongReaction}
                      </p>
                      <div>
                        <button
                          type="button"
                          onClick={handleNext}
                          className="magic-btn magic-btn-gold"
                          style={{ padding: '11px 22px', fontSize: '0.84rem' }}
                        >
                          <span>
                            {currentIndex + 1 < QUIZ_QUESTIONS.length
                              ? 'Next Question'
                              : 'See Final Result'}
                          </span>
                          <ArrowRight size={16} />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div
                key="quiz-done"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{ textAlign: 'center', padding: '18px 8px' }}
              >
                <div
                  className="animate-float-gentle"
                  style={{
                    width: 82,
                    height: 82,
                    borderRadius: '50%',
                    margin: '0 auto 18px',
                    background: 'linear-gradient(135deg, #ffe3ef, #fff1c2)',
                    border: '2px solid #ffb8d2',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <Trophy size={36} color="#e25f95" />
                </div>

                <h3
                  className="font-display text-gradient-magic"
                  style={{ fontSize: 'clamp(1.7rem, 4vw, 2.5rem)', marginBottom: 10 }}
                >
                  Best Friends Forever! 💜
                </h3>

                <p className="font-sans" style={{ fontSize: '1.08rem', color: '#6b477a', fontWeight: 700, marginBottom: 12 }}>
                  You scored {score} out of {QUIZ_QUESTIONS.length} — and 1000/10 in being the sweetest bestie ever!
                </p>

                <p className="font-hand" style={{ fontSize: '1.6rem', color: '#c94682', fontWeight: 700, marginBottom: 24 }}>
                  Score evlo irundhaalum sari, namma vibe eppovum unbeatable dhaan! ✨
                </p>

                <button type="button" onClick={handleRestart} className="magic-btn magic-btn-ghost">
                  <RotateCcw size={16} />
                  <span>Play Quiz Again</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
