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

const BREED_FILTERS = [
  { key: 'all', label: '全部' },
  { key: '布偶猫', label: '布偶猫' },
  { key: '英短', label: '英短' },
  { key: '金渐层', label: '金渐层' },
  { key: '银渐层', label: '银渐层' },
  { key: '暹罗猫', label: '暹罗猫' },
  { key: '缅因猫', label: '缅因猫' },
  { key: '中华田园', label: '田园猫' },
];

export default function TradingScreen() {
  const [selectedBreed, setSelectedBreed] = useState('all');
  const [refreshing, setRefreshing] = useState(false);

  const chips = BREED_FILTERS.map((c) => ({
    ...c,
    selected: c.key === selectedBreed,
  }));

  const filteredPosts = useMemo(() => {
    const trading = mockPosts.filter((p) => p.category === 'trading');
    if (selectedBreed === 'all') return trading;
    return trading.filter((p) =>
      p.catBreed?.includes(selectedBreed)
    );
  }, [selectedBreed]);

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
      <FilterChips chips={chips} onSelect={setSelectedBreed} />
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
            <Text style={styles.emptyText}>暂无符合条件的猫咪</Text>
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
