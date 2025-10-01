import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useQuiz} from '../context/QuizContext';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../types/navigation';

type HomeScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Home'>;
};

const HomeScreen = ({navigation}: HomeScreenProps) => {
  const {score, categories, getQuizzesByCategory} = useQuiz();

  const handleCategoryPress = (category: string) => {
    const quizzes = getQuizzesByCategory(category);
    if (quizzes.length === 0) {
      Alert.alert('No Questions', `No more questions available in ${category}`);
      return;
    }
    navigation.navigate('Quiz', {category});
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Quiz App</Text>
        <View style={styles.scoreContainer}>
          <Text style={styles.scoreLabel}>Your Score</Text>
          <Text style={styles.scoreValue}>{score}</Text>
        </View>

        <View style={styles.statsButtons}>
          <TouchableOpacity
            style={styles.statsButton}
            onPress={() => navigation.navigate('SessionStats')}>
            <Text style={styles.statsButtonText}>📊 Session Stats</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.statsButton, styles.statsButtonSecondary]}
            onPress={() => navigation.navigate('OverallStats')}>
            <Text style={styles.statsButtonText}>📈 Overall Stats</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.categoriesContainer}>
        <Text style={styles.sectionTitle}>Select a Category</Text>
        {categories.map(category => {
          const availableCount = getQuizzesByCategory(category).length;
          return (
            <TouchableOpacity
              key={category}
              style={styles.categoryCard}
              onPress={() => handleCategoryPress(category)}>
              <View style={styles.categoryContent}>
                <Text style={styles.categoryName}>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </Text>
                <Text style={styles.categoryCount}>
                  {availableCount} question{availableCount !== 1 ? 's' : ''} available
                </Text>
              </View>
              <Text style={styles.arrow}>→</Text>
            </TouchableOpacity>
          );
        })}
        <View/>
      </ScrollView>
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
    padding: 24,
    paddingTop: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
  },
  scoreContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  scoreLabel: {
    color: '#fff',
    fontSize: 14,
    opacity: 0.9,
  },
  scoreValue: {
    color: '#fff',
    fontSize: 36,
    fontWeight: 'bold',
    marginTop: 4,
  },
  categoriesContainer: {
    flex: 1,
    padding: 16,
    paddingBottom: 40
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  categoryCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  categoryContent: {
    flex: 1,
  },
  categoryName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  categoryCount: {
    fontSize: 14,
    color: '#666',
  },
  arrow: {
    fontSize: 24,
    color: '#6366f1',
    marginLeft: 12,
  },
  statsButtons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },
  statsButton: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  statsButtonSecondary: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
  },
  statsButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default HomeScreen;
