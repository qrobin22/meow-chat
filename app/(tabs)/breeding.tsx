import React, { useState, useMemo } from 'react';
import {
  StyleSheet,
  View,
  FlatList,
  RefreshControl,
  Text,
} from 'react-native';
import PostCard from '../../src/components/PostCard';
import FilterChips from '../../src/components/FilterChips';
import { mockPosts } from '../../src/data/mock';
import { CatPost } from '../../src/types';

const GENDER_FILTERS = [
  { key: 'all', label: '全部' },
  { key: 'male', label: '种公借配' },
  { key: 'female', label: '种母求配' },
];

export default function BreedingScreen() {
  const [selectedGender, setSelectedGender] = useState('all');
  const [refreshing, setRefreshing] = useState(false);

  const chips = GENDER_FILTERS.map((c) => ({
    ...c,
    selected: c.key === selectedGender,
  }));

  const filteredPosts = useMemo(() => {
    const breeding = mockPosts.filter((p) => p.category === 'breeding');
    if (selectedGender === 'all') return breeding;
    return breeding.filter((p) => p.breedingGender === selectedGender);
  }, [selectedGender]);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 800);
  };

  const renderItem = ({ item, index }: { item: CatPost; index: number }) => (
    <View
      style={[
        styles.cardWrapper,
        index % 2 === 0 ? styles.cardLeft : styles.cardRight,
      ]}
    >
      <PostCard post={item} />
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.banner}>
        <Text style={styles.bannerIcon}>💕</Text>
        <View>
          <Text style={styles.bannerTitle}>猫咪配种专区</Text>
          <Text style={styles.bannerSubtitle}>
            为爱宠找到合适的伴侣
          </Text>
        </View>
      </View>
      <FilterChips chips={chips} onSelect={setSelectedGender} />
      <FlatList
        data={filteredPosts}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.list}
        columnWrapperStyle={styles.columnWrapper}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#FF6B6B"
            colors={['#FF6B6B']}
          />
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>暂无配种信息</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF5F0',
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 12,
    marginTop: 12,
    marginBottom: 8,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FFDEE9',
  },
  bannerIcon: {
    fontSize: 28,
    marginRight: 12,
  },
  bannerTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#E17055',
  },
  bannerSubtitle: {
    fontSize: 12,
    color: '#636E72',
    marginTop: 2,
  },
  list: {
    padding: 12,
    paddingBottom: 24,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  cardWrapper: {
    width: '50%',
  },
  cardLeft: {
    paddingRight: 6,
  },
  cardRight: {
    paddingLeft: 6,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 100,
  },
  emptyText: {
    fontSize: 15,
    color: '#B2BEC3',
  },
});
