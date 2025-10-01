import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useQuiz} from '../context/QuizContext';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../types/navigation';

type OverallStatsScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'OverallStats'>;
};

const OverallStatsScreen = ({navigation}: OverallStatsScreenProps) => {
  const {
    overallTotalRight,
    overallTotalWrong,
    sessionRightAnswered,
    sessionWrongAnswered,
    resetCount,
    getOverallStatsByCategory
  } = useQuiz();

  const stats = getOverallStatsByCategory();
  // Overall includes both historical totals + current session
  const totalRight = overallTotalRight + sessionRightAnswered.length;
  const totalWrong = overallTotalWrong + sessionWrongAnswered.length;
  const totalAnswered = totalRight + totalWrong;
  const overallAccuracy = totalAnswered > 0
    ? Math.round((totalRight / totalAnswered) * 100)
    : 0;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Overall Stats</Text>
        <Text style={styles.subtitle}>
          Lifetime Performance • {resetCount} session{resetCount !== 1 ? 's' : ''} completed
        </Text>
      </View>

      <View style={styles.summary}>
        <View style={styles.mainStat}>
          <Text style={styles.mainStatValue}>{overallAccuracy}%</Text>
          <Text style={styles.mainStatLabel}>Overall Accuracy</Text>
        </View>

        <View style={styles.summaryStats}>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryValue}>{totalAnswered}</Text>
            <Text style={styles.summaryLabel}>Total Answered</Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={[styles.summaryValue, styles.correctValue]}>
              {totalRight}
            </Text>
            <Text style={styles.summaryLabel}>Correct</Text>
          </View>
          <View style={styles.summaryItem}>
            <Text style={[styles.summaryValue, styles.wrongValue]}>
              {totalWrong}
            </Text>
            <Text style={styles.summaryLabel}>Wrong</Text>
          </View>
        </View>
      </View>

      <ScrollView style={styles.content}>
        <Text style={styles.sectionTitle}>Category Performance</Text>
        {stats.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No overall data yet</Text>
            <Text style={styles.emptySubtext}>
              Complete a session to build your overall stats!
            </Text>
          </View>
        ) : (
          stats
            .sort((a, b) => b.percentComplete - a.percentComplete)
            .map(stat => (
              <View key={stat.category} style={styles.categoryCard}>
                <View style={styles.categoryHeader}>
                  <Text style={styles.categoryName}>
                    {stat.category.charAt(0).toUpperCase() + stat.category.slice(1)}
                  </Text>
                  <View style={styles.badges}>
                    <Text style={styles.accuracyBadge}>
                      {stat.percentRight}% accuracy
                    </Text>
                  </View>
                </View>

                <View style={styles.progressBar}>
                  <View
                    style={[styles.progressFillCorrect, {width: `${stat.percentRight}%`}]}
                  />
                </View>

                <View style={styles.detailsRow}>
                  <Text style={styles.detailText}>
                    {stat.percentComplete}% complete • {stat.right + stat.wrong} of {stat.total} questions
                  </Text>
                </View>

                <View style={styles.statsRow}>
                  <View style={styles.statItem}>
                    <Text style={[styles.statValue, styles.correctValue]}>
                      {stat.right}
                    </Text>
                    <Text style={styles.statLabel}>Correct</Text>
                  </View>
                  <View style={styles.statItem}>
                    <Text style={[styles.statValue, styles.wrongValue]}>
                      {stat.wrong}
                    </Text>
                    <Text style={styles.statLabel}>Wrong</Text>
                  </View>
                  <View style={styles.statItem}>
                    <Text style={styles.statValue}>
                      {stat.total - (stat.right + stat.wrong)}
                    </Text>
                    <Text style={styles.statLabel}>Remaining</Text>
                  </View>
                </View>
              </View>
            ))
        )}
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
    backgroundColor: '#8b5cf6',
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
  subtitle: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.9,
    marginTop: 4,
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
  mainStat: {
    alignItems: 'center',
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    marginBottom: 20,
  },
  mainStatValue: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#8b5cf6',
  },
  mainStatLabel: {
    fontSize: 16,
    color: '#666',
    marginTop: 8,
  },
  summaryStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  summaryItem: {
    alignItems: 'center',
  },
  summaryValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  summaryLabel: {
    fontSize: 12,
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
    textAlign: 'center',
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
    flex: 1,
  },
  badges: {
    flexDirection: 'row',
    gap: 8,
  },
  accuracyBadge: {
    backgroundColor: '#dcfce7',
    color: '#22c55e',
    fontSize: 12,
    fontWeight: '600',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#fee2e2',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 12,
  },
  progressFillCorrect: {
    height: '100%',
    backgroundColor: '#22c55e',
  },
  detailsRow: {
    marginBottom: 12,
  },
  detailText: {
    fontSize: 13,
    color: '#666',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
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
});

export default OverallStatsScreen;
