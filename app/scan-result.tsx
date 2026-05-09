import React, { useMemo } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Image } from 'expo-image';
import { ScanResult } from '../src/types';

const { width } = Dimensions.get('window');
const PRIMARY = '#FF6B6B';
const TEXT = '#2D3436';
const TEXT_SECONDARY = '#636E72';
const TEXT_TERTIARY = '#B2BEC3';

function ScoreBar({ label, score, weight, comment }: {
  label: string;
  score: number;
  weight: number;
  comment: string;
}) {
  const barColor =
    score >= 85 ? '#00B894' :
    score >= 70 ? '#74B9FF' :
    score >= 55 ? '#F8B500' : '#FF6B6B';

  return (
    <View style={styles.dimItem}>
      <View style={styles.dimHeader}>
        <Text style={styles.dimLabel}>{label}</Text>
        <View style={styles.dimMeta}>
          <Text style={styles.dimWeight}>权重 {(weight * 100).toFixed(0)}%</Text>
          <Text style={[styles.dimScore, { color: barColor }]}>{score}分</Text>
        </View>
      </View>
      <View style={styles.barTrack}>
        <View style={[styles.barFill, { width: `${score}%`, backgroundColor: barColor }]} />
      </View>
      <Text style={styles.dimComment}>{comment}</Text>
    </View>
  );
}

function getGrade(score: number): { label: string; color: string; emoji: string } {
  if (score >= 90) return { label: '赛级品质', color: '#FFD700', emoji: '🏆' };
  if (score >= 80) return { label: '优秀', color: '#00B894', emoji: '⭐' };
  if (score >= 70) return { label: '良好', color: '#74B9FF', emoji: '👍' };
  if (score >= 60) return { label: '一般', color: '#F8B500', emoji: '😊' };
  return { label: '待提升', color: '#FF6B6B', emoji: '💪' };
}

export default function ScanResultScreen() {
  const router = useRouter();
  const { result: resultJson } = useLocalSearchParams<{ result: string }>();

  const scanResult: ScanResult | null = useMemo(() => {
    try {
      return resultJson ? JSON.parse(resultJson) : null;
    } catch {
      return null;
    }
  }, [resultJson]);

  if (!scanResult) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.notFoundText}>结果数据异常</Text>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>返回</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const { breed, confidence, dimensions, overallScore, imageUri } = scanResult;
  const grade = getGrade(overallScore);

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Image & breed header */}
        <View style={styles.heroSection}>
          <Image
            source={{ uri: imageUri }}
            style={styles.heroImage}
            contentFit="cover"
          />
          <View style={styles.heroOverlay}>
            <Text style={styles.breedEmoji}>{breed.emoji}</Text>
            <Text style={styles.breedName}>{breed.name}</Text>
            <Text style={styles.breedNameEn}>{breed.nameEn}</Text>
          </View>
        </View>

        {/* Score circle */}
        <View style={styles.scoreSection}>
          <View style={styles.scoreCircle}>
            <Text style={[styles.scoreNumber, { color: grade.color }]}>{overallScore}</Text>
            <Text style={styles.scoreUnit}>分</Text>
          </View>
          <Text style={[styles.gradeLabel, { color: grade.color }]}>
            {grade.emoji} {grade.label}
          </Text>
          <Text style={styles.confidenceText}>
            置信度 {confidence}% · 识别结果仅供参考
          </Text>
        </View>

        {/* Breed info */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>品种信息</Text>
          <Text style={styles.infoDesc}>{breed.description}</Text>
          <View style={styles.infoGrid}>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>原产地</Text>
              <Text style={styles.infoValue}>{breed.origin}</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>平均体重</Text>
              <Text style={styles.infoValue}>{breed.avgWeight}</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>性格</Text>
              <Text style={styles.infoValue}>{breed.temperament}</Text>
            </View>
          </View>
          <Text style={styles.infoSubTitle}>外观特征</Text>
          <View style={styles.featureList}>
            {breed.features.map((f, i) => (
              <View key={i} style={styles.featureItem}>
                <Text style={styles.featureDot}>•</Text>
                <Text style={styles.featureText}>{f}</Text>
              </View>
            ))}
          </View>
          <Text style={styles.infoSubTitle}>常见毛色</Text>
          <View style={styles.colorTags}>
            {breed.colors.map((c, i) => (
              <View key={i} style={styles.colorTag}>
                <Text style={styles.colorTagText}>{c}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Evaluation dimensions */}
        <View style={styles.evalCard}>
          <Text style={styles.evalTitle}>
            📋 CFA / TICA 大赛标准评估
          </Text>
          <Text style={styles.evalSubtitle}>
            以国际猫赛裁判标准为框架，对该猫咪各维度进行品相评估
          </Text>
          {dimensions.map((dim, i) => (
            <ScoreBar
              key={i}
              label={dim.name}
              score={dim.score}
              weight={dim.weight}
              comment={dim.comment}
            />
          ))}
        </View>

        {/* Actions */}
        <View style={styles.actionSection}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => router.back()}
            activeOpacity={0.8}
          >
            <Ionicons name="camera-reverse-outline" size={18} color="#FFFFFF" />
            <Text style={styles.actionButtonText}>重新拍照</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionButton, styles.actionOutline]}
            onPress={() =>
              router.replace({
                pathname: '/search',
                params: { q: breed.name },
              })
            }
            activeOpacity={0.8}
          >
            <Ionicons name="search-outline" size={18} color={PRIMARY} />
            <Text style={[styles.actionButtonText, { color: PRIMARY }]}>
              查看相关帖子
            </Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  heroSection: {
    width: width,
    height: width * 0.7,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
    backgroundColor: '#F5F5F5',
  },
  heroOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  breedEmoji: {
    fontSize: 36,
    marginBottom: 4,
  },
  breedName: {
    fontSize: 26,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  breedNameEn: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },
  scoreSection: {
    alignItems: 'center',
    paddingVertical: 24,
    backgroundColor: '#FFF5F0',
  },
  scoreCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
    marginBottom: 10,
    flexDirection: 'row',
    gap: 0,
  },
  scoreNumber: {
    fontSize: 36,
    fontWeight: '900',
  },
  scoreUnit: {
    fontSize: 14,
    color: TEXT_TERTIARY,
    marginTop: 8,
  },
  gradeLabel: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 6,
  },
  confidenceText: {
    fontSize: 12,
    color: TEXT_TERTIARY,
  },
  infoCard: {
    margin: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#F0E6E0',
  },
  infoTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: TEXT,
    marginBottom: 10,
  },
  infoDesc: {
    fontSize: 14,
    color: TEXT_SECONDARY,
    lineHeight: 22,
    marginBottom: 14,
  },
  infoGrid: {
    gap: 8,
    marginBottom: 14,
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  infoLabel: {
    fontSize: 13,
    color: TEXT_TERTIARY,
  },
  infoValue: {
    fontSize: 13,
    color: TEXT,
    fontWeight: '600',
    flex: 1,
    textAlign: 'right',
    marginLeft: 12,
  },
  infoSubTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: TEXT,
    marginBottom: 8,
    marginTop: 4,
  },
  featureList: {
    gap: 4,
    marginBottom: 14,
  },
  featureItem: {
    flexDirection: 'row',
    gap: 6,
  },
  featureDot: {
    fontSize: 13,
    color: PRIMARY,
    lineHeight: 20,
  },
  featureText: {
    fontSize: 13,
    color: TEXT_SECONDARY,
    lineHeight: 20,
    flex: 1,
  },
  colorTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  colorTag: {
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  colorTagText: {
    fontSize: 12,
    color: TEXT_SECONDARY,
    fontWeight: '500',
  },
  evalCard: {
    marginHorizontal: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#F0E6E0',
  },
  evalTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: TEXT,
    marginBottom: 6,
  },
  evalSubtitle: {
    fontSize: 12,
    color: TEXT_TERTIARY,
    lineHeight: 18,
    marginBottom: 18,
  },
  dimItem: {
    marginBottom: 16,
  },
  dimHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  dimLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: TEXT,
  },
  dimMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  dimWeight: {
    fontSize: 11,
    color: TEXT_TERTIARY,
  },
  dimScore: {
    fontSize: 15,
    fontWeight: '800',
  },
  barTrack: {
    height: 6,
    backgroundColor: '#F0E6E0',
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 4,
  },
  barFill: {
    height: '100%',
    borderRadius: 3,
  },
  dimComment: {
    fontSize: 12,
    color: TEXT_SECONDARY,
    lineHeight: 17,
  },
  actionSection: {
    flexDirection: 'row',
    gap: 12,
    paddingHorizontal: 16,
    marginTop: 20,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: PRIMARY,
    paddingVertical: 14,
    borderRadius: 14,
  },
  actionOutline: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: PRIMARY,
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    gap: 16,
  },
  notFoundText: {
    fontSize: 16,
    color: TEXT_TERTIARY,
  },
  backButton: {
    backgroundColor: PRIMARY,
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 12,
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
});
