import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { CatPost } from '../types';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 36) / 2;

const PRIMARY = '#FF6B6B';
const TEXT = '#2D3436';
const TEXT_SECONDARY = '#636E72';
const TEXT_TERTIARY = '#B2BEC3';
const BORDER = '#F0E6E0';

const CATEGORY_LABELS: Record<string, { label: string; color: string }> = {
  trading: { label: '交易', color: '#00B894' },
  breeding: { label: '配种', color: '#E17055' },
  event: { label: '活动', color: '#74B9FF' },
};

function formatCount(n: number): string {
  if (n >= 10000) return `${(n / 10000).toFixed(1)}w`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return String(n);
}

export default function PostCard({ post }: { post: CatPost }) {
  const router = useRouter();
  const cat = CATEGORY_LABELS[post.category] || { label: post.category, color: '#B2BEC3' };

  const subtitle = () => {
    switch (post.category) {
      case 'trading':
        return post.price !== undefined
          ? post.price === 0
            ? '免费领养'
            : `¥${post.price}`
          : '';
      case 'breeding':
        return post.breedingGender === 'male' ? '🐱种公' : '🐱种母';
      case 'event':
        return post.eventDate || '';
      default:
        return '';
    }
  };

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.85}
      onPress={() => router.push(`/post/${post.id}`)}
    >
      <Image
        source={{ uri: post.images[0] }}
        style={styles.image}
        contentFit="cover"
        transition={200}
      />
      <View style={styles.badge}>
        <Text style={[styles.badgeText, { color: cat.color }]}>
          {cat.label}
        </Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>
          {post.title}
        </Text>
        <View style={styles.meta}>
          <View style={styles.userRow}>
            <Text style={styles.avatar}>{post.user.avatar}</Text>
            <Text style={styles.username} numberOfLines={1}>
              {post.user.name}
            </Text>
          </View>
          <View style={styles.stats}>
            <Ionicons name="heart-outline" size={13} color={TEXT_TERTIARY} />
            <Text style={styles.statText}>{formatCount(post.likes)}</Text>
          </View>
        </View>
        {(subtitle() !== '') && (
          <Text style={styles.subtitle} numberOfLines={1}>
            {subtitle()}
          </Text>
        )}
        {post.tags.length > 0 && (
          <View style={styles.tagsRow}>
            {post.tags.slice(0, 2).map((tag) => (
              <View key={tag} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
            {post.tags.length > 2 && (
              <Text style={styles.tagMore}>+{post.tags.length - 2}</Text>
            )}
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  image: {
    width: '100%',
    height: CARD_WIDTH * 1.1,
    backgroundColor: '#F5F5F5',
  },
  badge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: 'rgba(255,255,255,0.95)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  info: {
    padding: 10,
  },
  title: {
    fontSize: 13,
    fontWeight: '600',
    color: TEXT,
    lineHeight: 18,
    marginBottom: 6,
  },
  meta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    fontSize: 16,
    marginRight: 4,
  },
  username: {
    fontSize: 11,
    color: TEXT_SECONDARY,
    flex: 1,
  },
  stats: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  statText: {
    fontSize: 11,
    color: TEXT_TERTIARY,
  },
  subtitle: {
    fontSize: 12,
    fontWeight: '600',
    color: PRIMARY,
  },
  tagsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    gap: 4,
    flexWrap: 'wrap',
  },
  tag: {
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  tagText: {
    fontSize: 10,
    color: TEXT_SECONDARY,
    fontWeight: '500',
  },
  tagMore: {
    fontSize: 10,
    color: TEXT_TERTIARY,
  },
});
