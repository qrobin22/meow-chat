import React, { useState, useMemo } from 'react';
import {
  StyleSheet,
  View,
  FlatList,
  RefreshControl,
  Text,
  TouchableOpacity,
} from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import FilterChips from '../../src/components/FilterChips';
import { mockPosts } from '../../src/data/mock';
import { CatPost } from '../../src/types';

const EVENT_TYPE_FILTERS = [
  { key: 'all', label: '全部活动' },
  { key: 'adoption', label: '领养日' },
  { key: 'meetup', label: '猫友聚会' },
  { key: 'workshop', label: '工作坊' },
  { key: 'exhibition', label: '展览' },
];

const EVENT_TYPE_LABELS: Record<string, { label: string; bg: string; color: string }> = {
  adoption: { label: '领养日', bg: '#DFF9F0', color: '#00B894' },
  meetup: { label: '猫友聚会', bg: '#FFEAA7', color: '#F8B500' },
  workshop: { label: '工作坊', bg: '#FFE0E0', color: '#FF6B6B' },
  exhibition: { label: '展览', bg: '#DFE6FD', color: '#74B9FF' },
};

function EventCard({ post }: { post: CatPost }) {
  const router = useRouter();
  const typeInfo = EVENT_TYPE_LABELS[post.eventType || ''] || EVENT_TYPE_LABELS.adoption;

  const spotsLeft = post.maxAttendees && post.currentAttendees
    ? post.maxAttendees - post.currentAttendees
    : 0;

  return (
    <TouchableOpacity
      style={styles.eventCard}
      activeOpacity={0.85}
      onPress={() => router.push(`/post/${post.id}`)}
    >
      <Image
        source={{ uri: post.images[0] }}
        style={styles.eventImage}
        contentFit="cover"
        transition={200}
      />
      <View style={styles.eventBody}>
        <View style={styles.eventHeader}>
          <View style={[styles.eventTypeBadge, { backgroundColor: typeInfo.bg }]}>
            <Text style={[styles.eventTypeText, { color: typeInfo.color }]}>
              {typeInfo.label}
            </Text>
          </View>
          {spotsLeft <= 5 && spotsLeft > 0 && (
            <View style={styles.urgentBadge}>
              <Text style={styles.urgentText}>仅剩{spotsLeft}席</Text>
            </View>
          )}
        </View>
        <Text style={styles.eventTitle} numberOfLines={2}>
          {post.title}
        </Text>
        <View style={styles.eventMeta}>
          <View style={styles.eventMetaItem}>
            <Ionicons name="calendar-outline" size={14} color="#FF6B6B" />
            <Text style={styles.eventMetaText}>
              {post.eventDate} {post.eventTime}
            </Text>
          </View>
          <View style={styles.eventMetaItem}>
            <Ionicons name="location-outline" size={14} color="#FF6B6B" />
            <Text style={styles.eventMetaText} numberOfLines={1}>
              {post.eventLocation}
            </Text>
          </View>
        </View>
        <View style={styles.eventFooter}>
          <View style={styles.eventUser}>
            <Text style={styles.eventAvatar}>{post.user.avatar}</Text>
            <Text style={styles.eventUsername} numberOfLines={1}>
              {post.user.name}
            </Text>
          </View>
          <View style={styles.attendeeRow}>
            <Ionicons name="people-outline" size={14} color="#B2BEC3" />
            <Text style={styles.attendeeText}>
              {post.currentAttendees}/{post.maxAttendees}人
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

export default function EventsScreen() {
  const [selectedType, setSelectedType] = useState('all');
  const [refreshing, setRefreshing] = useState(false);

  const chips = EVENT_TYPE_FILTERS.map((c) => ({
    ...c,
    selected: c.key === selectedType,
  }));

  const filteredPosts = useMemo(() => {
    const events = mockPosts.filter((p) => p.category === 'event');
    if (selectedType === 'all') return events;
    return events.filter((p) => p.eventType === selectedType);
  }, [selectedType]);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 800);
  };

  return (
    <View style={styles.container}>
      <FilterChips chips={chips} onSelect={setSelectedType} />
      <FlatList
        data={filteredPosts}
        renderItem={({ item }) => <EventCard post={item} />}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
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
            <Text style={styles.emptyText}>暂无活动</Text>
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
  eventCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    marginBottom: 14,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  eventImage: {
    width: '100%',
    height: 170,
    backgroundColor: '#F5F5F5',
  },
  eventBody: {
    padding: 14,
  },
  eventHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  eventTypeBadge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 10,
  },
  eventTypeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  urgentBadge: {
    backgroundColor: '#FFF0F0',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  urgentText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#FF6B6B',
  },
  eventTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2D3436',
    lineHeight: 22,
    marginBottom: 10,
  },
  eventMeta: {
    gap: 6,
    marginBottom: 12,
  },
  eventMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  eventMetaText: {
    fontSize: 13,
    color: '#636E72',
    flex: 1,
  },
  eventFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#F0E6E0',
    paddingTop: 10,
  },
  eventUser: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  eventAvatar: {
    fontSize: 18,
  },
  eventUsername: {
    fontSize: 12,
    color: '#636E72',
  },
  attendeeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  attendeeText: {
    fontSize: 12,
    color: '#B2BEC3',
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
