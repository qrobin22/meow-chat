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

const FILTER_CHIPS = [
  { key: 'all', label: '全部' },
  { key: 'trading', label: '猫咪交易' },
  { key: 'breeding', label: '猫咪配种' },
  { key: 'event', label: '线下活动' },
];

export default function HomeScreen() {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [refreshing, setRefreshing] = useState(false);

  const chips = FILTER_CHIPS.map((c) => ({
    ...c,
    selected: c.key === selectedFilter,
  }));

  const filteredPosts = useMemo(() => {
    if (selectedFilter === 'all') return mockPosts;
    return mockPosts.filter((p) => p.category === selectedFilter);
  }, [selectedFilter]);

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
      <FilterChips chips={chips} onSelect={setSelectedFilter} />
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
            <Text style={styles.emptyText}>暂无内容</Text>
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
