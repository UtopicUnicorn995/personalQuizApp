import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useQuiz} from '../context/QuizContext';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../types/navigation';

type SessionStatsScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'SessionStats'>;
};

const SessionStatsScreen = ({navigation}: SessionStatsScreenProps) => {
  const {sessionRightAnswered, sessionWrongAnswered, getSessionStatsByCategory, resetSession} = useQuiz();

  const stats = getSessionStatsByCategory();
  const totalAnswered = sessionRightAnswered.length + sessionWrongAnswered.length;

  const handleResetSession = () => {
    Alert.alert(
      'Reset Session',
      'This will clear your current session stats and start fresh. Overall stats will be preserved.',
      [
        {text: 'Cancel', style: 'cancel'},
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => {
            resetSession();
            Alert.alert('Session Reset', 'Your current session has been reset!', [
              {text: 'OK', onPress: () => navigation.goBack()},
            ]);
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Current Session</Text>
      </View>

      <View style={styles.summary}>
        <Text style={styles.summaryTitle}>Session Summary</Text>
        <View style={styles.summaryStats}>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryValue}>{totalAnswered}</Text>
            <Text style={styles.summaryLabel}>Total Answered</Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={[styles.summaryValue, styles.correctValue]}>
              {sessionRightAnswered.length}
            </Text>
            <Text style={styles.summaryLabel}>Correct</Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={[styles.summaryValue, styles.wrongValue]}>
              {sessionWrongAnswered.length}
            </Text>
            <Text style={styles.summaryLabel}>Wrong</Text>
          </View>
        </View>
      </View>

      <ScrollView style={styles.content}>
        <Text style={styles.sectionTitle}>Category Breakdown</Text>
        {stats.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No session data yet</Text>
            <Text style={styles.emptySubtext}>Start answering questions to see your stats!</Text>
          </View>
        ) : (
          stats.map(stat => (
            <View key={stat.category} style={styles.categoryCard}>
              <View style={styles.categoryHeader}>
                <Text style={styles.categoryName}>
                  {stat.category.charAt(0).toUpperCase() + stat.category.slice(1)}
                </Text>
                <Text style={styles.completionBadge}>{stat.percentComplete}% complete</Text>
              </View>

              <View style={styles.progressBar}>
                <View
                  style={[styles.progressFill, {width: `${stat.percentComplete}%`}]}
                />
              </View>

              <View style={styles.statsRow}>
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>
                    {stat.right}/{stat.right + stat.wrong}
                  </Text>
                  <Text style={styles.statLabel}>Answered</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={[styles.statValue, styles.correctValue]}>
                    {stat.percentRight}%
                  </Text>
                  <Text style={styles.statLabel}>Right</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={[styles.statValue, styles.wrongValue]}>
                    {stat.percentWrong}%
                  </Text>
                  <Text style={styles.statLabel}>Wrong</Text>
                </View>
              </View>
            </View>
          ))
        )}
      </ScrollView>

      {totalAnswered > 0 && (
        <View style={styles.footer}>
          <TouchableOpacity style={styles.resetButton} onPress={handleResetSession}>
            <Text style={styles.resetButtonText}>Reset Session</Text>
          </TouchableOpacity>
        </View>
      )}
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
    paddingTop: 8,
  },
  backButton: {
    padding: 8,
    marginBottom: 8,
  },
  backText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  summary: {
    backgroundColor: '#fff',
    margin: 16,
    padding: 20,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  summaryStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  summaryItem: {
    alignItems: 'center',
  },
  summaryValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#6366f1',
  },
  summaryLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  correctValue: {
    color: '#22c55e',
  },
  wrongValue: {
    color: '#ef4444',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  emptyContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 32,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    color: '#666',
    fontWeight: '600',
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
    marginTop: 8,
  },
  categoryCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  categoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  categoryName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  completionBadge: {
    backgroundColor: '#e0e7ff',
    color: '#6366f1',
    fontSize: 12,
    fontWeight: '600',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#e5e7eb',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 16,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#6366f1',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  footer: {
    padding: 16,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  resetButton: {
    backgroundColor: '#ef4444',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  resetButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default SessionStatsScreen;
