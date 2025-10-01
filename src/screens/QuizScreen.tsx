import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from 'react-native';
import {useQuiz} from '../context/QuizContext';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RouteProp} from '@react-navigation/native';
import {RootStackParamList} from '../types/navigation';

type QuizScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Quiz'>;
  route: RouteProp<RootStackParamList, 'Quiz'>;
};

const QuizScreen = ({navigation, route}: QuizScreenProps) => {
  const {category} = route.params;
  const {getQuizzesByCategory, answerQuestion} = useQuiz();

  const [quizzes, setQuizzes] = useState(getQuizzesByCategory(category));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [timer, setTimer] = useState(10);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const currentQuiz = quizzes[currentIndex];

  // Timer countdown
  useEffect(() => {
    if (timer === 0 && !isAnswered) {
      handleTimeout();
      return;
    }

    if (!isAnswered) {
      const interval = setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [timer, isAnswered]);

  const handleTimeout = () => {
    setIsAnswered(true);
    answerQuestion(currentQuiz.uuid, false);
    Alert.alert('Time\'s Up!', 'The question was marked as wrong.', [
      {text: 'Next', onPress: handleNext},
    ]);
  };

  const handleAnswerPress = (answer: string) => {
    if (isAnswered) return;

    setSelectedAnswer(answer);
    setIsAnswered(true);

    const isCorrect = answer === currentQuiz.answer;
    answerQuestion(currentQuiz.uuid, isCorrect);

    setTimeout(() => {
      Alert.alert(
        isCorrect ? 'Correct!' : 'Wrong!',
        isCorrect
          ? 'Great job!'
          : `The correct answer was: ${currentQuiz.answer}`,
        [{text: 'Next', onPress: handleNext}]
      );
    }, 300);
  };

  const handleNext = () => {
    if (currentIndex + 1 >= quizzes.length) {
      Alert.alert(
        'Category Complete!',
        'You\'ve completed all available questions in this category.',
        [{text: 'Back to Home', onPress: () => navigation.goBack()}]
      );
      return;
    }

    setCurrentIndex(prev => prev + 1);
    setTimer(10);
    setSelectedAnswer(null);
    setIsAnswered(false);
  };

  if (!currentQuiz) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No questions available</Text>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}>
            <Text style={styles.backButtonText}>Back to Home</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const getOptionStyle = (option: string) => {
    if (!isAnswered) return styles.option;

    if (option === currentQuiz.answer) {
      return [styles.option, styles.correctOption];
    }
    if (option === selectedAnswer && option !== currentQuiz.answer) {
      return [styles.option, styles.wrongOption];
    }
    return styles.option;
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backNav}>
          <Text style={styles.backNavText}>← Back</Text>
        </TouchableOpacity>
        <View style={styles.timerContainer}>
          <Text style={styles.timerLabel}>Time</Text>
          <Text
            style={[
              styles.timerValue,
              timer <= 3 && styles.timerWarning,
            ]}>
            {timer}s
          </Text>
        </View>
      </View>

      <View style={styles.content}>
        <View style={styles.questionContainer}>
          <Text style={styles.categoryLabel}>
            {category.toUpperCase()}
          </Text>
          <Text style={styles.questionNumber}>
            Question {currentIndex + 1} of {quizzes.length}
          </Text>
          <Text style={styles.question}>{currentQuiz.question}</Text>
          <Text style={styles.difficulty}>
            Difficulty: {currentQuiz.difficulty}/10
          </Text>
        </View>

        <View style={styles.optionsContainer}>
          {currentQuiz.options.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={getOptionStyle(option)}
              onPress={() => handleAnswerPress(option)}
              disabled={isAnswered}>
              <Text style={styles.optionText}>{option}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#6366f1',
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  backNav: {
    padding: 8,
  },
  backNavText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  timerContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    minWidth: 80,
  },
  timerLabel: {
    color: '#fff',
    fontSize: 12,
    opacity: 0.9,
  },
  timerValue: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
  },
  timerWarning: {
    color: '#fca5a5',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  questionContainer: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  categoryLabel: {
    color: '#6366f1',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 8,
    letterSpacing: 1,
  },
  questionNumber: {
    color: '#666',
    fontSize: 14,
    marginBottom: 12,
  },
  question: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
    lineHeight: 28,
  },
  difficulty: {
    color: '#888',
    fontSize: 12,
  },
  optionsContainer: {
    gap: 12,
  },
  option: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 18,
    borderWidth: 2,
    borderColor: '#e5e7eb',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  correctOption: {
    backgroundColor: '#dcfce7',
    borderColor: '#22c55e',
  },
  wrongOption: {
    backgroundColor: '#fee2e2',
    borderColor: '#ef4444',
  },
  optionText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  emptyText: {
    fontSize: 18,
    color: '#666',
    marginBottom: 24,
  },
  backButton: {
    backgroundColor: '#6366f1',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default QuizScreen;
