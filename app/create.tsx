import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Category } from '../src/types';

const PRIMARY = '#FF6B6B';
const TEXT = '#2D3436';
const TEXT_SECONDARY = '#636E72';
const TEXT_TERTIARY = '#B2BEC3';

const CATEGORIES: { key: Category; label: string; icon: string; color: string }[] = [
  { key: 'trading', label: '猫咪交易', icon: 'cart-outline', color: '#00B894' },
  { key: 'breeding', label: '猫咪配种', icon: 'heart-outline', color: '#E17055' },
  { key: 'event', label: '线下活动', icon: 'calendar-outline', color: '#74B9FF' },
];

export default function CreatePostScreen() {
  const router = useRouter();
  const [category, setCategory] = useState<Category>('trading');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = () => {
    if (!title.trim()) {
      Alert.alert('提示', '请输入标题');
      return;
    }
    if (!description.trim()) {
      Alert.alert('提示', '请输入描述');
      return;
    }
    Alert.alert('发布成功', '你的内容已发布到喵友圈 🎉', [
      { text: '好的', onPress: () => router.back() },
    ]);
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        {/* Category Picker */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>选择分类</Text>
          <View style={styles.categoryRow}>
            {CATEGORIES.map((cat) => (
              <TouchableOpacity
                key={cat.key}
                style={[
                  styles.categoryOption,
                  category === cat.key && {
                    backgroundColor: cat.color + '14',
                    borderColor: cat.color,
                  },
                ]}
                onPress={() => setCategory(cat.key)}
                activeOpacity={0.7}
              >
                <Ionicons
                  name={cat.icon as any}
                  size={20}
                  color={category === cat.key ? cat.color : TEXT_TERTIARY}
                />
                <Text
                  style={[
                    styles.categoryLabel,
                    category === cat.key && { color: cat.color, fontWeight: '700' },
                  ]}
                >
                  {cat.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Image */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>添加图片</Text>
          <TouchableOpacity style={styles.imagePicker}>
            <Ionicons name="camera-outline" size={32} color={TEXT_TERTIARY} />
            <Text style={styles.imagePickerText}>拍照或从相册选择</Text>
            <Text style={styles.imagePickerHint}>最多9张 · 首张为封面</Text>
          </TouchableOpacity>
        </View>

        {/* Title */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>标题</Text>
          <TextInput
            style={styles.titleInput}
            placeholder="给内容起个吸引人的标题..."
            placeholderTextColor={TEXT_TERTIARY}
            value={title}
            onChangeText={setTitle}
            maxLength={60}
          />
          <Text style={styles.charCount}>{title.length}/60</Text>
        </View>

        {/* Description */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>详细描述</Text>
          <TextInput
            style={styles.descInput}
            placeholder={
              category === 'trading'
                ? '描述猫咪的品种、年龄、健康状况、价格等...'
                : category === 'breeding'
                ? '描述猫咪品种、性别、年龄、配种要求等...'
                : '描述活动时间、地点、内容、报名方式等...'
            }
            placeholderTextColor={TEXT_TERTIARY}
            value={description}
            onChangeText={setDescription}
            multiline
            textAlignVertical="top"
            maxLength={1000}
          />
          <Text style={styles.charCount}>{description.length}/1000</Text>
        </View>

        {/* Category-specific fields placeholder */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            {category === 'trading'
              ? '交易信息'
              : category === 'breeding'
              ? '配种信息'
              : '活动信息'}
          </Text>
          <View style={styles.extraFields}>
            <Text style={styles.extraHint}>
              更多字段可在后续版本中自定义添加（品种、价格、日期等）
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Submit */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Ionicons name="send" size={18} color="#FFFFFF" />
          <Text style={styles.submitText}>发布</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  section: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0E6E0',
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: TEXT,
    marginBottom: 12,
  },
  categoryRow: {
    flexDirection: 'row',
    gap: 10,
  },
  categoryOption: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#F0E6E0',
    backgroundColor: '#F8F8F8',
  },
  categoryLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: TEXT_SECONDARY,
  },
  imagePicker: {
    height: 140,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#F0E6E0',
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#FAFAFA',
  },
  imagePickerText: {
    fontSize: 14,
    color: TEXT_SECONDARY,
  },
  imagePickerHint: {
    fontSize: 12,
    color: TEXT_TERTIARY,
  },
  titleInput: {
    fontSize: 16,
    color: TEXT,
    paddingVertical: 10,
    paddingHorizontal: 14,
    backgroundColor: '#F8F8F8',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#F0E6E0',
  },
  descInput: {
    fontSize: 15,
    color: TEXT,
    paddingVertical: 10,
    paddingHorizontal: 14,
    backgroundColor: '#F8F8F8',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#F0E6E0',
    minHeight: 120,
    lineHeight: 22,
  },
  charCount: {
    fontSize: 11,
    color: TEXT_TERTIARY,
    textAlign: 'right',
    marginTop: 4,
  },
  extraFields: {
    backgroundColor: '#F8F8F8',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F0E6E0',
  },
  extraHint: {
    fontSize: 13,
    color: TEXT_TERTIARY,
    textAlign: 'center',
  },
  bottomBar: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingBottom: 24,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F0E6E0',
  },
  submitButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: PRIMARY,
    borderRadius: 14,
    paddingVertical: 14,
    shadowColor: PRIMARY,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  submitText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
