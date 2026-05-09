import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import PostCard from '../src/components/PostCard';
import { mockPosts } from '../src/data/mock';

const PRIMARY = '#FF6B6B';
const TEXT = '#2D3436';
const TEXT_SECONDARY = '#636E72';
const TEXT_TERTIARY = '#B2BEC3';

const CURRENT_USER = {
  name: '猫奴小新',
  avatar: '😸',
  bio: '猫咪爱好者 | 家有2只英短',
  followers: 328,
  following: 156,
  posts: 23,
};

export default function ProfileScreen() {
  const router = useRouter();
  const userPosts = mockPosts.slice(0, 6); // Show first 6 posts as user's

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={styles.header}>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatar}>{CURRENT_USER.avatar}</Text>
          </View>
          <Text style={styles.name}>{CURRENT_USER.name}</Text>
          <Text style={styles.bio}>{CURRENT_USER.bio}</Text>

          {/* Stats */}
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{CURRENT_USER.posts}</Text>
              <Text style={styles.statLabel}>帖子</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{CURRENT_USER.followers}</Text>
              <Text style={styles.statLabel}>粉丝</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{CURRENT_USER.following}</Text>
              <Text style={styles.statLabel}>关注</Text>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.editButton}>
              <Text style={styles.editButtonText}>编辑资料</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.settingsButton}>
              <Ionicons name="settings-outline" size={18} color={TEXT_SECONDARY} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Menu */}
        <View style={styles.menuSection}>
          <TouchableOpacity style={styles.menuItem}>
            <Ionicons name="cart-outline" size={20} color="#00B894" />
            <Text style={styles.menuText}>我的交易</Text>
            <Ionicons name="chevron-forward" size={18} color={TEXT_TERTIARY} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem}>
            <Ionicons name="heart-outline" size={20} color="#E17055" />
            <Text style={styles.menuText}>我的配种</Text>
            <Ionicons name="chevron-forward" size={18} color={TEXT_TERTIARY} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem}>
            <Ionicons name="calendar-outline" size={20} color="#74B9FF" />
            <Text style={styles.menuText}>我的活动</Text>
            <Ionicons name="chevron-forward" size={18} color={TEXT_TERTIARY} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem}>
            <Ionicons name="bookmark-outline" size={20} color="#FFD93D" />
            <Text style={styles.menuText}>我的收藏</Text>
            <Ionicons name="chevron-forward" size={18} color={TEXT_TERTIARY} />
          </TouchableOpacity>
        </View>

        {/* User Posts */}
        <View style={styles.postsSection}>
          <Text style={styles.postsTitle}>我的发布</Text>
          <View style={styles.postsGrid}>
            {userPosts.map((post, index) => (
              <View
                key={post.id}
                style={[
                  styles.postWrapper,
                  index % 2 === 0 ? styles.postLeft : styles.postRight,
                ]}
              >
                <PostCard post={post} />
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF5F0',
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingTop: 24,
    paddingBottom: 20,
    alignItems: 'center',
    borderBottomWidth: 8,
    borderBottomColor: '#F5F5F5',
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FFE0E0',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    borderWidth: 3,
    borderColor: PRIMARY,
  },
  avatar: {
    fontSize: 40,
  },
  name: {
    fontSize: 20,
    fontWeight: '800',
    color: TEXT,
    marginBottom: 4,
  },
  bio: {
    fontSize: 13,
    color: TEXT_SECONDARY,
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  statItem: {
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  statNumber: {
    fontSize: 18,
    fontWeight: '800',
    color: TEXT,
  },
  statLabel: {
    fontSize: 12,
    color: TEXT_TERTIARY,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 20,
    backgroundColor: '#F0E6E0',
  },
  actionRow: {
    flexDirection: 'row',
    gap: 10,
  },
  editButton: {
    backgroundColor: '#F8F8F8',
    paddingHorizontal: 32,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#F0E6E0',
  },
  editButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: TEXT,
  },
  settingsButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F8F8F8',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#F0E6E0',
  },
  menuSection: {
    backgroundColor: '#FFFFFF',
    marginTop: 12,
    paddingHorizontal: 16,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
    gap: 12,
  },
  menuText: {
    flex: 1,
    fontSize: 15,
    color: TEXT,
    fontWeight: '500',
  },
  postsSection: {
    marginTop: 12,
    paddingHorizontal: 12,
    paddingBottom: 24,
  },
  postsTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: TEXT,
    marginBottom: 12,
  },
  postsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  postWrapper: {
    width: '50%',
  },
  postLeft: {
    paddingRight: 6,
  },
  postRight: {
    paddingLeft: 6,
  },
});
