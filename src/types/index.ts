export type Category = 'trading' | 'breeding' | 'event';

export interface User {
  id: string;
  name: string;
  avatar: string;
  bio?: string;
  followers: number;
  following: number;
  posts: number;
}

export interface CatPost {
  id: string;
  title: string;
  description: string;
  category: Category;
  images: string[];
  tags: string[];
  user: User;
  likes: number;
  liked: boolean;
  comments: number;
  saved: boolean;
  createdAt: string;
  location?: string;
  // Trading
  price?: number;
  catBreed?: string;
  catAge?: string;
  catGender?: 'male' | 'female';
  vaccinated?: boolean;
  // Breeding
  breedingGender?: 'male' | 'female';
  breedingAge?: string;
  serviceType?: 'stud' | 'queen';
  // Event
  eventDate?: string;
  eventTime?: string;
  eventLocation?: string;
  eventType?: 'meetup' | 'exhibition' | 'workshop' | 'adoption';
  maxAttendees?: number;
  currentAttendees?: number;
}

export interface Comment {
  id: string;
  user: User;
  content: string;
  createdAt: string;
  likes: number;
}

export interface FilterOption {
  key: string;
  label: string;
  options: { value: string; label: string }[];
}

// ============== 品种识别 & 评估 ==============

export interface EvaluationDimension {
  name: string;          // 维度名称，如 "头型"
  weight: number;        // 权重 (0-1)
  score: number;         // 得分 (0-100)
  comment: string;       // 评语
}

export interface BreedInfo {
  id: string;
  name: string;           // 品种中文名
  nameEn: string;         // 品种英文名
  description: string;    // 简介
  features: string[];     // 外观特征
  temperament: string;    // 性格
  evaluationDimensions: EvaluationDimension[];  // 评估模板（预填满分标准）
  avgWeight: string;      // 平均体重
  origin: string;         // 原产地
  colors: string[];       // 常见毛色
  emoji: string;          // emoji表示
}

export interface ScanResult {
  breed: BreedInfo;            // 识别出的品种
  confidence: number;          // 置信度 (0-100)
  dimensions: EvaluationDimension[];  // 各维度评分
  overallScore: number;        // 综合得分
  imageUri: string;            // 照片 URI
}
