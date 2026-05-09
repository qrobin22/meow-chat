import React, { useState, useRef, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  Animated,
  Easing,
  Dimensions,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { Image } from 'expo-image';
import { breedDatabase, findBreed } from '../src/data/breeds';
import { BreedInfo, EvaluationDimension, ScanResult } from '../src/types';

const { width } = Dimensions.get('window');
const PRIMARY = '#FF6B6B';
const TEXT = '#2D3436';
const TEXT_SECONDARY = '#636E72';
const TEXT_TERTIARY = '#B2BEC3';

/**
 * 模拟品种识别：
 * 从品种库中随机选一个品种，然后对其评估维度做随机打分（偏向中高分）。
 */
function simulateRecognition(imageUri: string): Promise<ScanResult> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const breed = breedDatabase[Math.floor(Math.random() * breedDatabase.length)];
      const confidence = 65 + Math.floor(Math.random() * 30); // 65-95

      const dimensions: EvaluationDimension[] = breed.evaluationDimensions.map((dim) => {
        const baseScore = 55 + Math.floor(Math.random() * 40); // 55-95
        const score = Math.min(100, Math.max(40, baseScore));
        const comments = [
          '品相优秀，接近品种标准',
          '表现良好，稍有提升空间',
          '符合品种特征，中上水平',
          '该维度表现突出',
          '基本达标，可继续优化',
        ];
        return {
          ...dim,
          score,
          comment: comments[Math.floor(Math.random() * comments.length)],
        };
      });

      const overallScore = Math.round(
        dimensions.reduce((sum, d) => sum + d.score * d.weight, 0)
      );

      resolve({
        breed,
        confidence,
        dimensions,
        overallScore,
        imageUri,
      });
    }, 1800 + Math.random() * 1200);
  });
}

export default function ScanScreen() {
  const router = useRouter();
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const scanAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  // Scanning animation
  useEffect(() => {
    if (analyzing) {
      const anim = Animated.loop(
        Animated.sequence([
          Animated.timing(scanAnim, {
            toValue: 1,
            duration: 1500,
            easing: Easing.linear,
            useNativeDriver: true,
          }),
          Animated.timing(scanAnim, {
            toValue: 0,
            duration: 1500,
            easing: Easing.linear,
            useNativeDriver: true,
          }),
        ])
      );
      anim.start();

      const pulse = Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.08,
            duration: 600,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 600,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ])
      );
      pulse.start();

      return () => {
        anim.stop();
        pulse.stop();
      };
    }
  }, [analyzing]);

  const handlePickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('需要权限', '请允许访问相册来选择猫咪照片');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.8,
      allowsEditing: true,
      aspect: [4, 3],
    });

    if (!result.canceled && result.assets[0]) {
      const uri = result.assets[0].uri;
      setImageUri(uri);
      startAnalysis(uri);
    }
  };

  const handleTakePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('需要权限', '请允许使用相机来拍摄猫咪照片');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      quality: 0.8,
      allowsEditing: true,
      aspect: [4, 3],
    });

    if (!result.canceled && result.assets[0]) {
      const uri = result.assets[0].uri;
      setImageUri(uri);
      startAnalysis(uri);
    }
  };

  const startAnalysis = async (uri: string) => {
    setAnalyzing(true);
    try {
      const result = await simulateRecognition(uri);
      router.replace({
        pathname: '/scan-result',
        params: { result: JSON.stringify(result) },
      });
    } catch {
      Alert.alert('识别失败', '请重试');
      setAnalyzing(false);
    }
  };

  return (
    <View style={styles.container}>
      {!imageUri ? (
        /* Select photo */
        <View style={styles.pickSection}>
          <View style={styles.pickIconWrap}>
            <Ionicons name="camera-outline" size={64} color={PRIMARY} />
          </View>
          <Text style={styles.pickTitle}>拍照识别猫咪</Text>
          <Text style={styles.pickDesc}>
            拍摄或选择一张猫咪照片，AI将自动识别品种{'\n'}
            并依据 CFA/TICA 猫赛标准进行多维度评估
          </Text>
          <View style={styles.pickButtons}>
            <TouchableOpacity
              style={styles.pickButton}
              onPress={handleTakePhoto}
              activeOpacity={0.8}
            >
              <Ionicons name="camera" size={22} color="#FFFFFF" />
              <Text style={styles.pickButtonText}>拍照</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.pickButton, styles.pickButtonOutline]}
              onPress={handlePickImage}
              activeOpacity={0.8}
            >
              <Ionicons name="images-outline" size={22} color={PRIMARY} />
              <Text style={[styles.pickButtonText, { color: PRIMARY }]}>从相册选择</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.tipsBox}>
            <Text style={styles.tipsTitle}>💡 拍摄建议</Text>
            <Text style={styles.tipsText}>• 光线充足，避免背光</Text>
            <Text style={styles.tipsText}>• 尽量拍摄猫咪正面或侧面全身</Text>
            <Text style={styles.tipsText}>• 确保猫咪面部和体态清晰可见</Text>
            <Text style={styles.tipsText}>• 背景简洁可提高识别准确率</Text>
          </View>
        </View>
      ) : (
        /* Analyzing */
        <View style={styles.analyzeSection}>
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: imageUri }}
              style={styles.previewImage}
              contentFit="cover"
            />
            <Animated.View
              style={[
                styles.scanOverlay,
                { transform: [{ scale: pulseAnim }] },
              ]}
            >
              <Animated.View
                style={[
                  styles.scanLine,
                  {
                    transform: [
                      {
                        translateY: scanAnim.interpolate({
                          inputRange: [0, 1],
                          outputRange: [-120, 120],
                        }),
                      },
                    ],
                  },
                ]}
              />
            </Animated.View>
          </View>
          <View style={styles.analyzeInfo}>
            <ActivityIndicator size="large" color={PRIMARY} />
            <Text style={styles.analyzeTitle}>AI 正在分析中...</Text>
            <Text style={styles.analyzeDesc}>
              正在识别猫咪品种、分析外观特征{'\n'}
              依据大赛标准进行评估打分
            </Text>
            <View style={styles.analyzeSteps}>
              <View style={styles.stepItem}>
                <Ionicons name="checkmark-circle" size={16} color="#00B894" />
                <Text style={styles.stepText}>检测猫咪特征点</Text>
              </View>
              <View style={styles.stepItem}>
                <Ionicons name="checkmark-circle" size={16} color="#00B894" />
                <Text style={styles.stepText}>匹配品种数据库</Text>
              </View>
              <Animated.View style={[styles.stepItem, { opacity: pulseAnim }]}>
                <ActivityIndicator size="small" color={PRIMARY} />
                <Text style={styles.stepText}>多维度评估打分</Text>
              </Animated.View>
            </View>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  pickSection: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  pickIconWrap: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#FFF0F0',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  pickTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: TEXT,
    marginBottom: 10,
  },
  pickDesc: {
    fontSize: 14,
    color: TEXT_SECONDARY,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 32,
  },
  pickButtons: {
    flexDirection: 'row',
    gap: 14,
    marginBottom: 32,
  },
  pickButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: PRIMARY,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 14,
    flex: 1,
  },
  pickButtonOutline: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: PRIMARY,
  },
  pickButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  tipsBox: {
    backgroundColor: '#FFF5F0',
    borderRadius: 12,
    padding: 16,
    width: '100%',
  },
  tipsTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: TEXT,
    marginBottom: 8,
  },
  tipsText: {
    fontSize: 13,
    color: TEXT_SECONDARY,
    lineHeight: 22,
  },
  analyzeSection: {
    flex: 1,
  },
  imageContainer: {
    width: width,
    height: width * 0.85,
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  previewImage: {
    width: '100%',
    height: '100%',
    opacity: 0.5,
  },
  scanOverlay: {
    position: 'absolute',
    width: 240,
    height: 240,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: 'rgba(255,107,107,0.5)',
    overflow: 'hidden',
  },
  scanLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: PRIMARY,
    shadowColor: PRIMARY,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 6,
    elevation: 4,
  },
  analyzeInfo: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 32,
    paddingHorizontal: 32,
  },
  analyzeTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: TEXT,
    marginTop: 20,
    marginBottom: 8,
  },
  analyzeDesc: {
    fontSize: 14,
    color: TEXT_SECONDARY,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },
  analyzeSteps: {
    gap: 12,
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepText: {
    fontSize: 14,
    color: TEXT_SECONDARY,
  },
});
