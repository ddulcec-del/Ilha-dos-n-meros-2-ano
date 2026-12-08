/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { CurriculumModal } from './components/modals/CurriculumModal';
import { EndSummaryModal, PauseModal } from './components/modals/GameModals';
import { PlayScreen } from './components/screens/PlayScreen';
import { TitleScreen } from './components/screens/TitleScreen';
import { generateSessionQuestions } from './engine/questionGenerator';
import {
  AnswerFeedback,
  DifficultyMode,
  DomainId,
  DomainProgress,
  ExpeditionMode,
  GameState,
  Question
} from './types/game';
import { soundEngine } from './utils/sound';

const MAX_SHIELDS = 3;

function createEmptyDomainStats(): Record<DomainId, DomainProgress> {
  return {
    numeros: { answered: 0, correct: 0 },
    operacoes: { answered: 0, correct: 0 },
    geometria: { answered: 0, correct: 0 },
    dados: { answered: 0, correct: 0 }
  };
}

export default function App() {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [selectedMode, setSelectedMode] = useState<ExpeditionMode>('todas');
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyMode>('explorador');
  const [isMuted, setIsMuted] = useState(false);
  const [isCurriculumOpen, setIsCurriculumOpen] = useState(false);

  // Active session state
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [shields, setShields] = useState(MAX_SHIELDS);
  const [hintTier, setHintTier] = useState(0);
  const [feedback, setFeedback] = useState<AnswerFeedback | null>(null);
  const [shakeBoard, setShakeBoard] = useState(false);
  const [domainStats, setDomainStats] = useState<Record<DomainId, DomainProgress>>(createEmptyDomainStats);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      soundEngine.setMuted(next);
      if (!next) soundEngine.playClick();
      return next;
    });
  }, []);

  const startSession = useCallback(
    (modeOverride?: ExpeditionMode) => {
      const modeToUse = modeOverride ?? selectedMode;
      soundEngine.playClick();
      const generated = generateSessionQuestions(modeToUse);
      setQuestions(generated);
      setCurrentIndex(0);
      setScore(0);
      setStreak(0);
      setBestStreak(0);
      setCorrectCount(0);
      setShields(MAX_SHIELDS);
      setHintTier(0);
      setFeedback(null);
      setShakeBoard(false);
      setDomainStats(createEmptyDomainStats());
      setGameState('PLAYING');
    },
    [selectedMode]
  );

  const evaluateAnswer = useCallback(
    (isCorrect: boolean) => {
      if (feedback) return;
      const currentQ = questions[currentIndex];
      if (!currentQ) return;

      setDomainStats((prev) => ({
        ...prev,
        [currentQ.domain]: {
          answered: prev[currentQ.domain].answered + 1,
          correct: prev[currentQ.domain].correct + (isCorrect ? 1 : 0)
        }
      }));

      if (isCorrect) {
        const nextStreak = streak + 1;
        const hintPenalty = hintTier * 15;
        const streakBonus = Math.min(nextStreak - 1, 5) * 15;
        const modeBonus = selectedDifficulty === 'desafio' ? 20 : 0;
        const pointsAwarded = Math.max(40, 100 - hintPenalty + streakBonus + modeBonus);

        soundEngine.playCorrect(nextStreak);
        setScore((s) => s + pointsAwarded);
        setStreak(nextStreak);
        setBestStreak((b) => Math.max(b, nextStreak));
        setCorrectCount((c) => c + 1);
        setFeedback({
          isCorrect: true,
          message: nextStreak >= 3 ? `Fantástico! Série de ${nextStreak}!` : 'Resposta Certa!',
          explanation: currentQ.explanation,
          pointsAwarded
        });
      } else {
        soundEngine.playWrong();
        setStreak(0);
        setShakeBoard(true);
        setTimeout(() => setShakeBoard(false), 260);

        if (selectedDifficulty === 'desafio') {
          setShields((prev) => Math.max(0, prev - 1));
        }

        setFeedback({
          isCorrect: false,
          message: 'Quase! Vê a explicação:',
          explanation: currentQ.explanation,
          pointsAwarded: 0
        });
      }
    },
    [currentIndex, feedback, hintTier, questions, selectedDifficulty, streak]
  );

  const handleChoiceSubmit = useCallback(
    (selectedIndex: number) => {
      const currentQ = questions[currentIndex];
      if (!currentQ || currentQ.interaction.type !== 'choice') return;
      evaluateAnswer(selectedIndex === currentQ.interaction.correctIndex);
    },
    [currentIndex, evaluateAnswer, questions]
  );

  const handleRequestHint = useCallback(() => {
    if (feedback || hintTier >= 2) return;
    soundEngine.playHint();
    setHintTier((h) => Math.min(2, h + 1));
  }, [feedback, hintTier]);

  const handleNextQuestion = useCallback(() => {
    soundEngine.playClick();
    if (selectedDifficulty === 'desafio' && shields <= 0) {
      setGameState('GAME_OVER');
      return;
    }

    if (currentIndex + 1 >= questions.length) {
      soundEngine.playVictory();
      setGameState('ROUND_SUMMARY');
      return;
    }

    setCurrentIndex((i) => i + 1);
    setHintTier(0);
    setFeedback(null);
  }, [currentIndex, questions.length, selectedDifficulty, shields]);

  return (
    <>
      {gameState === 'TITLE_MENU' && (
        <TitleScreen
          isModalOpen={isCurriculumOpen}
          selectedMode={selectedMode}
          selectedDifficulty={selectedDifficulty}
          isMuted={isMuted}
          onSelectMode={(m) => {
            soundEngine.playClick();
            setSelectedMode(m);
          }}
          onSelectDifficulty={(d) => {
            soundEngine.playClick();
            setSelectedDifficulty(d);
          }}
          onToggleMute={toggleMute}
          onStartGame={() => startSession()}
          onOpenCurriculum={() => {
            soundEngine.playClick();
            setIsCurriculumOpen(true);
          }}
        />
      )}

      {(gameState === 'PLAYING' || gameState === 'PAUSED' || gameState === 'ROUND_SUMMARY' || gameState === 'GAME_OVER') &&
        questions[currentIndex] && (
          <PlayScreen
            isActive={gameState === 'PLAYING'}
            questions={questions}
            currentIndex={currentIndex}
            difficulty={selectedDifficulty}
            score={score}
            streak={streak}
            shields={shields}
            maxShields={MAX_SHIELDS}
            hintTier={hintTier}
            feedback={feedback}
            isMuted={isMuted}
            shakeBoard={shakeBoard}
            onRequestHint={handleRequestHint}
            onSubmitChoice={handleChoiceSubmit}
            onSubmitDirect={evaluateAnswer}
            onNextQuestion={handleNextQuestion}
            onToggleMute={toggleMute}
            onPause={() => {
              soundEngine.playClick();
              setGameState('PAUSED');
            }}
          />
        )}

      {gameState === 'PAUSED' && (
        <PauseModal
          onResume={() => {
            soundEngine.playClick();
            setGameState('PLAYING');
          }}
          onRestart={() => startSession()}
          onExitToTitle={() => {
            soundEngine.playClick();
            setGameState('TITLE_MENU');
          }}
        />
      )}

      {(gameState === 'ROUND_SUMMARY' || gameState === 'GAME_OVER') && (
        <EndSummaryModal
          gameState={gameState}
          score={score}
          bestStreak={bestStreak}
          totalQuestions={questions.length}
          correctCount={correctCount}
          domainStats={domainStats}
          onPlayAgain={() => startSession()}
          onExitToTitle={() => {
            soundEngine.playClick();
            setGameState('TITLE_MENU');
          }}
        />
      )}

      <CurriculumModal
        isOpen={isCurriculumOpen}
        onClose={() => {
          soundEngine.playClick();
          setIsCurriculumOpen(false);
        }}
      />
    </>
  );
}
