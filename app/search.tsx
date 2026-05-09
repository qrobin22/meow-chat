import React, { useState, useEffect, useCallback } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { searchPosts, getAllTags } from '../src/data/mock';
import { CatPost } from '../src/types';

const PRIMARY = '#FF6B6B';
const TEXT = '#2D3436';
const TEXT_SECONDARY = '#636E72';
const TEXT_TERTIARY = '#B2BEC3';

const CATEGORY_LABELS: Record<string, { label: string; color: string }> = {
  trading: { label: '交易', color: '#00B894' },
  breeding: { label: '配种', color: '#E17055' },
  event: { label: '活动', color: '#74B9FF' },
};

export default function SearchScreen() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<CatPost[]>([]);
  const [searching, setSearching] = useState(false);
  const hotTags = getAllTags().slice(0, 12);

  useEffect(() => {
    setSearching(true);
    const timer = setTimeout(() => {
      setResults(searchPosts(query));
      setSearching(false);
    }, 200);
    return () => clearTimeout(timer);
  }, [query]);

  const handleTagPress = useCallback((tag: string) => {
    setQuery(tag);
  }, []);

  const renderResult = ({ item }: { item: CatPost }) => {
    const cat = CATEGORY_LABELS[item.category] || { label: item.category, color: TEXT_TERTIARY };
    return (
      <TouchableOpacity
        style={styles.resultCard}
        activeOpacity={0.7}
        onPress={() => router.push(`/post/${item.id}`)}
      >
        <View style={styles.resultHeader}>
          <View style={[styles.categoryDot, { backgroundColor: cat.color }]} />
          <Text style={[styles.categoryLabel, { color: cat.color }]}>{cat.label}</Text>
          <Text style={styles.resultDate}>{item.createdAt}</Text>
        </View>
        <Text style={styles.resultTitle} numberOfLines={2}>
          {highlightMatch(item.title, query)}
        </Text>
        <Text style={styles.resultDesc} numberOfLines={2}>
          {highlightMatch(item.description, query)}
        </Text>
        <View style={styles.resultTags}>
          {item.tags.slice(0, 4).map((tag: string) => (
            <View
              key={tag}
              style={[
                styles.resultTag,
                query && tag.toLowerCase().includes(query.toLowerCase()) && styles.resultTagActive,
              ]}
            >
              <Text
                style={[
                  styles.resultTagText,
                  query && tag.toLowerCase().includes(query.toLowerCase()) && styles.resultTagTextActive,
                ]}
              >
                {tag}
              </Text>
            </View>
          ))}
        </View>
        <View style={styles.resultFooter}>
          <Text style={styles.resultUser}>{item.user.name}</Text>
          <View style={styles.resultStats}>
            <Ionicons name="heart-outline" size={12} color={TEXT_TERTIARY} />
            <Text style={styles.resultStatText}>{item.likes}</Text>
            <Ionicons name="chatbubble-outline" size={12} color={TEXT_TERTIARY} style={{ marginLeft: 8 }} />
            <Text style={styles.resultStatText}>{item.comments}</Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {/* Search bar */}
      <View style={styles.searchSection}>
        <View style={styles.searchBar}>
          <Ionicons name="search-outline" size={20} color={TEXT_TERTIARY} />
          <TextInput
            style={styles.searchInput}
            placeholder="搜索品种、标签、关键词..."
            placeholderTextColor={TEXT_TERTIARY}
            value={query}
            onChangeText={setQuery}
            autoFocus={false}
            returnKeyType="search"
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery('')}>
              <Ionicons name="close-circle" size={18} color={TEXT_TERTIARY} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {query.length === 0 ? (
        /* Hot tags */
        <View style={styles.hotSection}>
          <Text style={styles.sectionTitle}>🔥 热门标签</Text>
          <View style={styles.tagsGrid}>
            {hotTags.map((tag: { name: string; count: number }) => (
              <TouchableOpacity
                key={tag.name}
                style={styles.hotTag}
                onPress={() => handleTagPress(tag.name)}
                activeOpacity={0.7}
              >
                <Text style={styles.hotTagText}>{tag.name}</Text>
                <Text style={styles.hotTagCount}>{tag.count}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={[styles.sectionTitle, { marginTop: 24 }]}>📸 拍照识猫</Text>
          <TouchableOpacity
            style={styles.scanBanner}
            onPress={() => router.push('/scan')}
            activeOpacity={0.85}
          >
            <View style={styles.scanIconWrap}>
              <Ionicons name="camera" size={28} color="#FFFFFF" />
            </View>
            <View style={styles.scanInfo}>
              <Text style={styles.scanTitle}>拍照识别猫咪品种</Text>
              <Text style={styles.scanDesc}>拍一张猫咪照片，AI自动识别品种并评估品相</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={TEXT_TERTIARY} />
          </TouchableOpacity>
        </View>
      ) : (
        /* Results */
        <FlatList
          data={results}
          renderItem={renderResult}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.resultList}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <View style={styles.resultCount}>
              {searching ? (
                <ActivityIndicator color={PRIMARY} size="small" />
              ) : (
                <Text style={styles.resultCountText}>
                  找到 {results.length} 条结果
                </Text>
              )}
            </View>
          }
          ListEmptyComponent={
            !searching ? (
              <View style={styles.empty}>
                <Text style={styles.emptyIcon}>🔍</Text>
                <Text style={styles.emptyText}>没有找到相关内容</Text>
                <Text style={styles.emptyHint}>试试其他关键词</Text>
              </View>
            ) : null
          }
        />
      )}
    </View>
  );
}

/** Simple highlight: bold matched characters (rendered as colored segments) */
function highlightMatch(text: string, q: string): React.ReactNode {
  if (!q || q.length < 1) return text;
  const idx = text.toLowerCase().indexOf(q.toLowerCase());
  if (idx === -1) return text;
  const before = text.slice(0, idx);
  const match = text.slice(idx, idx + q.length);
  const after = text.slice(idx + q.length);
  return (
    <Text>
      {before}
      <Text style={{ backgroundColor: '#FFE0E0', fontWeight: '700', color: PRIMARY }}>{match}</Text>
      {after}
    </Text>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF5F0',
  },
  searchSection: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0E6E0',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 44,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: TEXT,
    paddingVertical: 0,
  },
  hotSection: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: TEXT,
    marginBottom: 12,
  },
  tagsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  hotTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#F0E6E0',
    gap: 6,
  },
  hotTagText: {
    fontSize: 13,
    fontWeight: '600',
    color: TEXT,
  },
  hotTagCount: {
    fontSize: 11,
    color: TEXT_TERTIARY,
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 8,
    overflow: 'hidden',
  },
  scanBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    gap: 14,
    borderWidth: 1,
    borderColor: '#F0E6E0',
  },
  scanIconWrap: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: PRIMARY,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scanInfo: {
    flex: 1,
  },
  scanTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: TEXT,
    marginBottom: 4,
  },
  scanDesc: {
    fontSize: 12,
    color: TEXT_SECONDARY,
    lineHeight: 17,
  },
  resultList: {
    padding: 12,
    paddingBottom: 24,
  },
  resultCount: {
    paddingVertical: 8,
    alignItems: 'center',
  },
  resultCountText: {
    fontSize: 13,
    color: TEXT_TERTIARY,
  },
  resultCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  resultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  categoryDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  categoryLabel: {
    fontSize: 11,
    fontWeight: '700',
    flex: 1,
  },
  resultDate: {
    fontSize: 11,
    color: TEXT_TERTIARY,
  },
  resultTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: TEXT,
    lineHeight: 21,
    marginBottom: 6,
  },
  resultDesc: {
    fontSize: 13,
    color: TEXT_SECONDARY,
    lineHeight: 19,
    marginBottom: 10,
  },
  resultTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 10,
  },
  resultTag: {
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  resultTagActive: {
    backgroundColor: '#FFE0E0',
  },
  resultTagText: {
    fontSize: 11,
    color: TEXT_SECONDARY,
    fontWeight: '500',
  },
  resultTagTextActive: {
    color: PRIMARY,
    fontWeight: '700',
  },
  resultFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#F0E6E0',
    paddingTop: 8,
  },
  resultUser: {
    fontSize: 12,
    color: TEXT_SECONDARY,
  },
  resultStats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  resultStatText: {
    fontSize: 11,
    color: TEXT_TERTIARY,
  },
  empty: {
    alignItems: 'center',
    paddingTop: 60,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  emptyText: {
    fontSize: 15,
    color: TEXT_SECONDARY,
    fontWeight: '600',
    marginBottom: 4,
  },
  emptyHint: {
    fontSize: 13,
    color: TEXT_TERTIARY,
  },
});
