import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { getPostById, mockComments } from '../../src/data/mock';
import { CatPost, Comment } from '../../src/types';

const { width } = Dimensions.get('window');
const PRIMARY = '#FF6B6B';
const TEXT = '#2D3436';
const TEXT_SECONDARY = '#636E72';
const TEXT_TERTIARY = '#B2BEC3';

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

function TradingMeta({ post }: { post: CatPost }) {
  return (
    <View style={styles.metaCard}>
      <Text style={styles.metaTitle}>交易信息</Text>
      <View style={styles.metaGrid}>
        {post.price !== undefined && (
          <View style={styles.metaItem}>
            <Text style={styles.metaLabel}>价格</Text>
            <Text style={[styles.metaValue, { color: PRIMARY }]}>
              {post.price === 0 ? '免费领养' : `¥${post.price}`}
            </Text>
          </View>
        )}
        {post.catBreed && (
          <View style={styles.metaItem}>
            <Text style={styles.metaLabel}>品种</Text>
            <Text style={styles.metaValue}>{post.catBreed}</Text>
          </View>
        )}
        {post.catAge && (
          <View style={styles.metaItem}>
            <Text style={styles.metaLabel}>年龄</Text>
            <Text style={styles.metaValue}>{post.catAge}</Text>
          </View>
        )}
        {post.catGender && (
          <View style={styles.metaItem}>
            <Text style={styles.metaLabel}>性别</Text>
            <Text style={styles.metaValue}>
              {post.catGender === 'male' ? '公 ♂' : '母 ♀'}
            </Text>
          </View>
        )}
        {post.vaccinated !== undefined && (
          <View style={styles.metaItem}>
            <Text style={styles.metaLabel}>疫苗</Text>
            <Text style={[styles.metaValue, { color: '#00B894' }]}>
              {post.vaccinated ? '✓ 已接种' : '未接种'}
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}

function BreedingMeta({ post }: { post: CatPost }) {
  return (
    <View style={styles.metaCard}>
      <Text style={styles.metaTitle}>配种信息</Text>
      <View style={styles.metaGrid}>
        {post.catBreed && (
          <View style={styles.metaItem}>
            <Text style={styles.metaLabel}>品种</Text>
            <Text style={styles.metaValue}>{post.catBreed}</Text>
          </View>
        )}
        {post.breedingGender && (
          <View style={styles.metaItem}>
            <Text style={styles.metaLabel}>类型</Text>
            <Text style={styles.metaValue}>
              {post.breedingGender === 'male' ? '种公借配' : '种母求配'}
            </Text>
          </View>
        )}
        {post.breedingAge && (
          <View style={styles.metaItem}>
            <Text style={styles.metaLabel}>年龄</Text>
            <Text style={styles.metaValue}>{post.breedingAge}</Text>
          </View>
        )}
        {post.serviceType && (
          <View style={styles.metaItem}>
            <Text style={styles.metaLabel}>服务</Text>
            <Text style={styles.metaValue}>
              {post.serviceType === 'stud' ? '借配' : '求配'}
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}

function EventMeta({ post }: { post: CatPost }) {
  const spotsLeft = post.maxAttendees && post.currentAttendees
    ? post.maxAttendees - post.currentAttendees
    : 0;

  return (
    <View style={styles.metaCard}>
      <Text style={styles.metaTitle}>活动信息</Text>
      <View style={styles.metaGrid}>
        {post.eventDate && (
          <View style={styles.metaItem}>
            <Text style={styles.metaLabel}>日期</Text>
            <Text style={styles.metaValue}>{post.eventDate}</Text>
          </View>
        )}
        {post.eventTime && (
          <View style={styles.metaItem}>
            <Text style={styles.metaLabel}>时间</Text>
            <Text style={styles.metaValue}>{post.eventTime}</Text>
          </View>
        )}
        {post.eventLocation && (
          <View style={styles.metaItem}>
            <Text style={styles.metaLabel}>地点</Text>
            <Text style={styles.metaValue}>{post.eventLocation}</Text>
          </View>
        )}
        {post.maxAttendees !== undefined && (
          <View style={styles.metaItem}>
            <Text style={styles.metaLabel}>名额</Text>
            <Text style={styles.metaValue}>
              {post.currentAttendees}/{post.maxAttendees}人
              {spotsLeft <= 5 && spotsLeft > 0 && (
                <Text style={{ color: PRIMARY }}> （仅剩{spotsLeft}席）</Text>
              )}
            </Text>
          </View>
        )}
      </View>
      <TouchableOpacity style={styles.joinButton}>
        <Text style={styles.joinButtonText}>我要报名</Text>
      </TouchableOpacity>
    </View>
  );
}

function CommentItem({ comment }: { comment: Comment }) {
  return (
    <View style={styles.commentItem}>
      <Text style={styles.commentAvatar}>{comment.user.avatar}</Text>
      <View style={styles.commentBody}>
        <View style={styles.commentHeader}>
          <Text style={styles.commentName}>{comment.user.name}</Text>
          <Text style={styles.commentDate}>{comment.createdAt}</Text>
        </View>
        <Text style={styles.commentContent}>{comment.content}</Text>
        <View style={styles.commentActions}>
          <TouchableOpacity style={styles.commentAction}>
            <Ionicons name="heart-outline" size={13} color={TEXT_TERTIARY} />
            <Text style={styles.commentActionText}>{comment.likes}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.commentAction}>
            <Text style={styles.commentActionText}>回复</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

export default function PostDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const post = getPostById(id || '');
  const [liked, setLiked] = useState(post?.liked ?? false);
  const [saved, setSaved] = useState(post?.saved ?? false);
  const [likeCount, setLikeCount] = useState(post?.likes ?? 0);

  if (!post) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.notFoundText}>内容不存在</Text>
      </View>
    );
  }

  const cat = CATEGORY_LABELS[post.category] || { label: post.category, color: '#B2BEC3' };
  const comments = mockComments[post.id] || [];

  const toggleLike = () => {
    setLiked(!liked);
    setLikeCount((c) => (liked ? c - 1 : c + 1));
  };

  const MetaSection = () => {
    switch (post.category) {
      case 'trading': return <TradingMeta post={post} />;
      case 'breeding': return <BreedingMeta post={post} />;
      case 'event': return <EventMeta post={post} />;
      default: return null;
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Image */}
        <Image
          source={{ uri: post.images[0] }}
          style={styles.image}
          contentFit="cover"
        />

        {/* User Info */}
        <View style={styles.userSection}>
          <View style={styles.userRow}>
            <Text style={styles.userAvatar}>{post.user.avatar}</Text>
            <View style={styles.userInfo}>
              <Text style={styles.userName}>{post.user.name}</Text>
              <Text style={styles.postDate}>{post.createdAt}</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.followButton}>
            <Text style={styles.followButtonText}>+ 关注</Text>
          </TouchableOpacity>
        </View>

        {/* Content */}
        <View style={styles.content}>
          <View style={styles.titleRow}>
            <View style={[styles.categoryBadge, { backgroundColor: cat.color + '18' }]}>
              <Text style={[styles.categoryText, { color: cat.color }]}>
                {cat.label}
              </Text>
            </View>
            {post.location && (
              <View style={styles.locationRow}>
                <Ionicons name="location-outline" size={12} color={TEXT_TERTIARY} />
                <Text style={styles.locationText}>{post.location}</Text>
              </View>
            )}
          </View>

          <Text style={styles.title}>{post.title}</Text>
          <Text style={styles.description}>{post.description}</Text>

          {/* Category-specific meta */}
          <MetaSection />
        </View>

        {/* Comments */}
        <View style={styles.commentsSection}>
          <Text style={styles.commentsTitle}>
            评论 {comments.length > 0 ? `(${comments.length})` : ''}
          </Text>
          {comments.length === 0 ? (
            <Text style={styles.noComments}>暂无评论，快来抢沙发吧 🐾</Text>
          ) : (
            comments.map((c) => <CommentItem key={c.id} comment={c} />)
          )}
        </View>

        <View style={{ height: 80 }} />
      </ScrollView>

      {/* Bottom Bar */}
      <View style={styles.bottomBar}>
        <View style={styles.bottomActions}>
          <TouchableOpacity style={styles.actionButton} onPress={toggleLike}>
            <Ionicons
              name={liked ? 'heart' : 'heart-outline'}
              size={24}
              color={liked ? PRIMARY : TEXT}
            />
            <Text style={[styles.actionText, liked && { color: PRIMARY }]}>
              {formatCount(likeCount)}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="chatbubble-outline" size={22} color={TEXT} />
            <Text style={styles.actionText}>{post.comments}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => setSaved(!saved)}
          >
            <Ionicons
              name={saved ? 'bookmark' : 'bookmark-outline'}
              size={22}
              color={saved ? '#FFD93D' : TEXT}
            />
            <Text style={styles.actionText}>收藏</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="share-outline" size={22} color={TEXT} />
            <Text style={styles.actionText}>分享</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  image: {
    width: width,
    height: width * 0.8,
    backgroundColor: '#F5F5F5',
  },
  userSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0E6E0',
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  userAvatar: {
    fontSize: 32,
  },
  userInfo: {
    gap: 2,
  },
  userName: {
    fontSize: 15,
    fontWeight: '700',
    color: TEXT,
  },
  postDate: {
    fontSize: 12,
    color: TEXT_TERTIARY,
  },
  followButton: {
    backgroundColor: PRIMARY,
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 16,
  },
  followButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
  content: {
    padding: 16,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  categoryBadge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 10,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '700',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  locationText: {
    fontSize: 12,
    color: TEXT_TERTIARY,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: TEXT,
    lineHeight: 28,
    marginBottom: 8,
  },
  description: {
    fontSize: 15,
    color: TEXT_SECONDARY,
    lineHeight: 24,
  },
  metaCard: {
    backgroundColor: '#FFF5F0',
    borderRadius: 12,
    padding: 14,
    marginTop: 16,
  },
  metaTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: TEXT,
    marginBottom: 10,
  },
  metaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  metaItem: {
    width: '45%',
    marginBottom: 8,
  },
  metaLabel: {
    fontSize: 11,
    color: TEXT_TERTIARY,
    marginBottom: 2,
  },
  metaValue: {
    fontSize: 14,
    fontWeight: '600',
    color: TEXT,
  },
  joinButton: {
    backgroundColor: PRIMARY,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  joinButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  commentsSection: {
    paddingHorizontal: 16,
    paddingTop: 8,
    borderTopWidth: 8,
    borderTopColor: '#F5F5F5',
  },
  commentsTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: TEXT,
    marginBottom: 14,
  },
  noComments: {
    fontSize: 14,
    color: TEXT_TERTIARY,
    textAlign: 'center',
    paddingVertical: 24,
  },
  commentItem: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  commentAvatar: {
    fontSize: 24,
    marginTop: 2,
  },
  commentBody: {
    flex: 1,
  },
  commentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  commentName: {
    fontSize: 13,
    fontWeight: '600',
    color: TEXT,
  },
  commentDate: {
    fontSize: 11,
    color: TEXT_TERTIARY,
  },
  commentContent: {
    fontSize: 14,
    color: TEXT_SECONDARY,
    lineHeight: 20,
    marginBottom: 6,
  },
  commentActions: {
    flexDirection: 'row',
    gap: 16,
  },
  commentAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  commentActionText: {
    fontSize: 12,
    color: TEXT_TERTIARY,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F0E6E0',
    paddingHorizontal: 16,
    paddingVertical: 10,
    paddingBottom: 24,
  },
  bottomActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 6,
    paddingHorizontal: 10,
  },
  actionText: {
    fontSize: 13,
    color: TEXT_SECONDARY,
    fontWeight: '500',
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  notFoundText: {
    fontSize: 16,
    color: TEXT_TERTIARY,
  },
});
