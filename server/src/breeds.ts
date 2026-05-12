// 服务端本地品种数据（与 ../src/data/breeds.ts 保持同步）
// 独立副本，避免跨目录 ESM/CJS 解析冲突

export interface EvaluationDimension {
  name: string;
  weight: number;
  score: number;
  comment: string;
}

export interface BreedInfo {
  id: string;
  name: string;
  nameEn: string;
  emoji: string;
  description: string;
  features: string[];
  temperament: string;
  origin: string;
  avgWeight: string;
  colors: string[];
  evaluationDimensions: EvaluationDimension[];
}

export interface ScanResult {
  breed: BreedInfo;
  confidence: number;
  dimensions: EvaluationDimension[];
  overallScore: number;
  imageUri: string;
}

export const breedDatabase: BreedInfo[] = [
  {
    id: 'ragdoll', name: '布偶猫', nameEn: 'Ragdoll', emoji: '🐱',
    description: '布偶猫是体型最大的家猫品种之一，以其蓝色眼睛、柔软的被毛和温顺粘人的性格闻名，被称为"小狗猫"。',
    features: ['蓝色杏仁形大眼', '半长毛，丝质柔软', '重点色图案（双色/手套/重点）', '体型大，肌肉发达', '尾巴蓬松长毛', '头部呈楔形，耳距宽'],
    temperament: '性格极其温顺，忍耐力强，喜欢跟随主人，适合有小孩的家庭。',
    origin: '美国', avgWeight: '4.5-9kg',
    colors: ['海豹双色', '蓝双色', '巧克力色', '丁香色', '火焰色', '奶油色'],
    evaluationDimensions: [
      { name: '头型与五官', weight: 0.25, score: 100, comment: '' },
      { name: '体型与骨量', weight: 0.20, score: 100, comment: '' },
      { name: '被毛与毛色', weight: 0.25, score: 100, comment: '' },
      { name: '尾巴', weight: 0.10, score: 100, comment: '' },
      { name: '整体气质', weight: 0.12, score: 100, comment: '' },
      { name: '健康状况', weight: 0.08, score: 100, comment: '' },
    ],
  },
  {
    id: 'british-shorthair', name: '英短', nameEn: 'British Shorthair', emoji: '🐈',
    description: '英国短毛猫以其圆润的体型、浓密的短被毛和沉静的性格著称。最经典的蓝色英短被称为"蓝猫"。',
    features: ['圆形大头，脸颊丰满', '圆而大的铜色或金色眼睛', '短而密的被毛，触感如绒毛', '体型紧凑，胸部宽阔', '耳朵小而圆，耳距宽', '尾巴粗短，尾尖圆钝'],
    temperament: '性格沉稳安静，不粘人但忠诚，适合公寓饲养。',
    origin: '英国', avgWeight: '4-8kg',
    colors: ['蓝色', '乳色', '银渐层', '金渐层', '三花', '纯白', '纯黑'],
    evaluationDimensions: [
      { name: '头型与脸颊', weight: 0.25, score: 100, comment: '' },
      { name: '眼型与眼色', weight: 0.15, score: 100, comment: '' },
      { name: '体型与骨量', weight: 0.20, score: 100, comment: '' },
      { name: '被毛质地', weight: 0.20, score: 100, comment: '' },
      { name: '耳朵', weight: 0.08, score: 100, comment: '' },
      { name: '整体协调性', weight: 0.12, score: 100, comment: '' },
    ],
  },
  {
    id: 'persian', name: '波斯猫', nameEn: 'Persian', emoji: '👑',
    description: '波斯猫是最古老的品种猫之一，以其扁平的脸部、浓密的长毛和优雅高贵的气质被誉为"猫中贵族"。',
    features: ['扁平圆脸（极端型），鼻梁短', '大而圆的铜色或蓝色眼睛', '浓密长毛，丝质柔软', '体型中等偏大，腿短粗壮', '小圆耳，耳距宽', '尾巴蓬松短粗'],
    temperament: '性格温和安静，喜欢安静环境，是典型的"沙发猫"。',
    origin: '伊朗（古波斯）', avgWeight: '3.5-7kg',
    colors: ['纯白', '纯黑', '蓝色', '奶油色', '红色', '三花', '烟色', '金色'],
    evaluationDimensions: [
      { name: '头型与鼻位', weight: 0.30, score: 100, comment: '' },
      { name: '眼型与眼色', weight: 0.15, score: 100, comment: '' },
      { name: '被毛与毛量', weight: 0.25, score: 100, comment: '' },
      { name: '体型与腿', weight: 0.12, score: 100, comment: '' },
      { name: '尾巴', weight: 0.08, score: 100, comment: '' },
      { name: '整体优雅度', weight: 0.10, score: 100, comment: '' },
    ],
  },
  {
    id: 'siamese', name: '暹罗猫', nameEn: 'Siamese', emoji: '😺',
    description: '暹罗猫是最著名的东方品种之一，以其修长的体型、重点色图案和独特的蓝眼睛闻名，性格活泼聪明。',
    features: ['楔形头部，大而立耳', '蓝色杏仁形眼睛', '修长体型，四肢纤细', '重点色图案', '短毛紧贴身体', '尾巴细长如鞭'],
    temperament: '非常聪明活泼，爱叫爱沟通，对主人忠诚，需要关注和互动。',
    origin: '泰国（古暹罗）', avgWeight: '2.5-5kg',
    colors: ['海豹重点色', '蓝重点色', '巧克力重点色', '丁香重点色'],
    evaluationDimensions: [
      { name: '头型与耳位', weight: 0.20, score: 100, comment: '' },
      { name: '眼型与眼色', weight: 0.20, score: 100, comment: '' },
      { name: '体型线条', weight: 0.25, score: 100, comment: '' },
      { name: '被毛与重点色', weight: 0.15, score: 100, comment: '' },
      { name: '尾巴', weight: 0.10, score: 100, comment: '' },
      { name: '整体优雅度', weight: 0.10, score: 100, comment: '' },
    ],
  },
  {
    id: 'maine-coon', name: '缅因猫', nameEn: 'Maine Coon', emoji: '🦁',
    description: '缅因猫是体型最大的家猫品种，原产美国缅因州。以其巨大的体型、蓬松的尾巴和友善的性格著称，被称为"温柔的巨人"。',
    features: ['大型体型，成年可达10kg+', '长方形头部，大而立耳', '椭圆形大眼，眼色多样', '长毛浓密，颈部有围脖状长毛', '尾巴极长且蓬松', '脚掌大而有趾间毛'],
    temperament: '性格温和友善如狗，聪明活泼，喜欢水，对家庭成员都很亲近。',
    origin: '美国', avgWeight: '5-11kg',
    colors: ['棕色虎斑', '红色', '银色', '蓝色', '奶油色', '三花', '玳瑁色'],
    evaluationDimensions: [
      { name: '头型与耳饰', weight: 0.20, score: 100, comment: '' },
      { name: '体型与骨量', weight: 0.28, score: 100, comment: '' },
      { name: '被毛与围脖', weight: 0.20, score: 100, comment: '' },
      { name: '尾巴', weight: 0.15, score: 100, comment: '' },
      { name: '脚掌', weight: 0.07, score: 100, comment: '' },
      { name: '整体体态', weight: 0.10, score: 100, comment: '' },
    ],
  },
  {
    id: 'american-shorthair', name: '美短', nameEn: 'American Shorthair', emoji: '🐯',
    description: '美国短毛猫以其结实的体型、清晰的虎斑纹和健康的体质著称。银虎斑是最经典的颜色。',
    features: ['圆形头部，脸颊饱满', '大而圆的眼睛，眼色多样', '肌肉发达，体型结实', '短而密的被毛', '经典虎斑纹/鱼骨纹', '尾巴中等长度，尾根粗壮'],
    temperament: '性格活泼开朗，聪明易训，适应力强。',
    origin: '美国', avgWeight: '3.5-7kg',
    colors: ['银虎斑', '棕虎斑', '红虎斑', '蓝虎斑', '纯白', '纯黑'],
    evaluationDimensions: [
      { name: '头型与脸颊', weight: 0.20, score: 100, comment: '' },
      { name: '眼型与眼色', weight: 0.15, score: 100, comment: '' },
      { name: '体型与肌肉', weight: 0.22, score: 100, comment: '' },
      { name: '被毛与斑纹', weight: 0.22, score: 100, comment: '' },
      { name: '耳朵', weight: 0.08, score: 100, comment: '' },
      { name: '整体健康感', weight: 0.13, score: 100, comment: '' },
    ],
  },
  {
    id: 'scottish-fold', name: '苏格兰折耳猫', nameEn: 'Scottish Fold', emoji: '🐱',
    description: '苏格兰折耳猫以其独特的向前折叠的耳朵和圆润可爱的外形著称。',
    features: ['耳朵向前折叠，紧贴头部', '圆形大头，脸颊丰满', '大而圆的眼睛', '体型中等，结实圆润', '短毛或长毛品种', '尾巴中等偏长，灵活'],
    temperament: '性格温和安静，适应力强，喜欢与人相处但不粘人，叫声轻柔。',
    origin: '苏格兰', avgWeight: '3-6kg',
    colors: ['蓝色', '纯白', '奶油色', '三花', '虎斑', '黑色'],
    evaluationDimensions: [
      { name: '耳型与耳位', weight: 0.30, score: 100, comment: '' },
      { name: '头型与脸颊', weight: 0.22, score: 100, comment: '' },
      { name: '眼型与眼色', weight: 0.15, score: 100, comment: '' },
      { name: '体型', weight: 0.15, score: 100, comment: '' },
      { name: '被毛', weight: 0.10, score: 100, comment: '' },
      { name: '整体甜美度', weight: 0.08, score: 100, comment: '' },
    ],
  },
  {
    id: 'devon-rex', name: '德文卷毛猫', nameEn: 'Devon Rex', emoji: '👽',
    description: '德文卷毛猫以其波浪状短卷毛、精灵般的大耳朵和大眼睛著称。',
    features: ['三角形头部，颧骨突出', '极大的蝙蝠耳，耳位低', '椭圆形大眼睛', '卷曲短被毛', '纤细优雅的体型', '尾巴细长覆卷毛'],
    temperament: '极其活泼顽皮，智商高，喜欢攀爬，对主人极度依赖。',
    origin: '英国', avgWeight: '2.5-4.5kg',
    colors: ['纯白', '黑色', '蓝色', '红色', '奶油色', '虎斑', '三花'],
    evaluationDimensions: [
      { name: '耳型与耳位', weight: 0.25, score: 100, comment: '' },
      { name: '头型', weight: 0.18, score: 100, comment: '' },
      { name: '被毛与卷度', weight: 0.25, score: 100, comment: '' },
      { name: '眼型', weight: 0.12, score: 100, comment: '' },
      { name: '体型', weight: 0.12, score: 100, comment: '' },
      { name: '整体精灵感', weight: 0.08, score: 100, comment: '' },
    ],
  },
  {
    id: 'exotic-shorthair', name: '异国短毛猫', nameEn: 'Exotic Shorthair', emoji: '😼',
    description: '异国短毛猫是波斯猫的短毛版本，拥有波斯猫的圆脸和体型，但被毛短密易打理。',
    features: ['扁平圆脸，鼻梁短', '大而圆的眼睛', '短而密的被毛', 'Cobby体型，腿短粗壮', '小圆耳', '尾巴短而蓬松'],
    temperament: '性格温和安静，比波斯猫更活泼一点。',
    origin: '美国', avgWeight: '3-6kg',
    colors: ['纯白', '蓝色', '奶油色', '三花', '虎斑', '烟色'],
    evaluationDimensions: [
      { name: '头型与鼻位', weight: 0.30, score: 100, comment: '' },
      { name: '眼型与眼色', weight: 0.15, score: 100, comment: '' },
      { name: '被毛质地', weight: 0.20, score: 100, comment: '' },
      { name: '体型', weight: 0.15, score: 100, comment: '' },
      { name: '耳朵', weight: 0.08, score: 100, comment: '' },
      { name: '整体协调性', weight: 0.12, score: 100, comment: '' },
    ],
  },
  {
    id: 'sphynx', name: '斯芬克斯无毛猫', nameEn: 'Sphynx', emoji: '🦇',
    description: '斯芬克斯猫是最知名的无毛猫品种，虽然看似无毛但实际有一层细绒毛。',
    features: ['全身几乎无毛，皮肤有褶皱', '楔形头部，颧骨突出', '极大的蝙蝠耳', '柠檬形大眼睛', '肌肉发达，腹部圆润', '尾巴细长如鞭'],
    temperament: '极其亲人粘人，好奇心强，精力旺盛，智商高。',
    origin: '加拿大', avgWeight: '2.5-5.5kg',
    colors: ['粉色', '灰色', '黑色（皮肤色）', '蓝色', '玳瑁', '虎斑（皮肤纹）'],
    evaluationDimensions: [
      { name: '头型与颧骨', weight: 0.20, score: 100, comment: '' },
      { name: '耳朵', weight: 0.22, score: 100, comment: '' },
      { name: '皮肤与褶皱', weight: 0.20, score: 100, comment: '' },
      { name: '眼型', weight: 0.13, score: 100, comment: '' },
      { name: '体型', weight: 0.15, score: 100, comment: '' },
      { name: '整体独特感', weight: 0.10, score: 100, comment: '' },
    ],
  },
  {
    id: 'bengal', name: '孟加拉豹猫', nameEn: 'Bengal', emoji: '🐆',
    description: '孟加拉豹猫是亚洲豹猫与家猫的杂交品种，拥有野性的豹纹/大理石纹被毛和健美的体型。',
    features: ['流线型健美体型', '独特的豹纹或大理石纹被毛', '头部相对小而圆', '大而圆的杏仁眼', '耳朵中等偏小', '尾巴粗中等长度'],
    temperament: '极其活跃好动，智商高，喜欢水，需要大量运动和攀爬空间。',
    origin: '美国', avgWeight: '4-8kg',
    colors: ['棕色豹纹', '雪色豹纹', '银色豹纹', '大理石纹', '木炭色'],
    evaluationDimensions: [
      { name: '被毛与斑纹', weight: 0.35, score: 100, comment: '' },
      { name: '头型', weight: 0.18, score: 100, comment: '' },
      { name: '体型与肌肉', weight: 0.22, score: 100, comment: '' },
      { name: '眼型', weight: 0.10, score: 100, comment: '' },
      { name: '尾巴', weight: 0.08, score: 100, comment: '' },
      { name: '整体野性美', weight: 0.07, score: 100, comment: '' },
    ],
  },
  {
    id: 'russian-blue', name: '俄罗斯蓝猫', nameEn: 'Russian Blue', emoji: '💙',
    description: '俄罗斯蓝猫以其独特的蓝灰色短被毛、翠绿色眼睛和优雅纤细的体型著称。',
    features: ['楔形头部，额头扁平', '翠绿色大而圆的杏仁眼', '蓝灰色短被毛，银色尖端', '体型修长优雅', '大而立耳', '尾巴细长'],
    temperament: '性格温和害羞，对陌生人警惕，但对家人极其忠诚温柔。',
    origin: '俄罗斯', avgWeight: '3-5.5kg',
    colors: ['蓝灰色（唯一认可色）'],
    evaluationDimensions: [
      { name: '被毛与银色光泽', weight: 0.30, score: 100, comment: '' },
      { name: '眼型与眼色', weight: 0.22, score: 100, comment: '' },
      { name: '头型', weight: 0.18, score: 100, comment: '' },
      { name: '体型线条', weight: 0.15, score: 100, comment: '' },
      { name: '耳朵', weight: 0.08, score: 100, comment: '' },
      { name: '整体优雅度', weight: 0.07, score: 100, comment: '' },
    ],
  },
  {
    id: 'norwegian-forest', name: '挪威森林猫', nameEn: 'Norwegian Forest Cat', emoji: '🌲',
    description: '挪威森林猫是北欧自然品种，拥有双层防水被毛和强壮的体型，适应寒冷气候。',
    features: ['大型体型，强壮有力', '三角形头部，侧面轮廓直', '杏仁形大眼', '双层被毛，外层防水', '耳朵大而有猞猁毛', '尾巴极长蓬松'],
    temperament: '性格独立但不冷漠，喜欢户外活动，善于攀爬，对家人温和。',
    origin: '挪威', avgWeight: '4-9kg',
    colors: ['棕色虎斑', '纯白', '黑色', '蓝色', '红色', '三花'],
    evaluationDimensions: [
      { name: '头型与profile', weight: 0.20, score: 100, comment: '' },
      { name: '体型与骨量', weight: 0.25, score: 100, comment: '' },
      { name: '被毛与防水层', weight: 0.22, score: 100, comment: '' },
      { name: '耳朵', weight: 0.12, score: 100, comment: '' },
      { name: '尾巴', weight: 0.12, score: 100, comment: '' },
      { name: '整体森林感', weight: 0.09, score: 100, comment: '' },
    ],
  },
  {
    id: 'domestic-shorthair', name: '中华田园猫', nameEn: 'Domestic Shorthair', emoji: '🐾',
    description: '中华田园猫是中国最常见的家猫，基因多样性丰富，体魄健康，适应力强。',
    features: ['体型中等，结实健康', '头型多样，脸颊适中', '眼色多样（黄/绿/蓝）', '短毛为主，被毛光滑', '耳朵大小适中', '尾巴灵活，长度适中'],
    temperament: '性格多样，普遍聪明机敏，独立性强，捕鼠能手，体质好不易生病。',
    origin: '中国', avgWeight: '3-6kg',
    colors: ['橘色', '狸花', '三花', '奶牛', '纯白', '纯黑', '玳瑁', '灰白'],
    evaluationDimensions: [
      { name: '头型与五官', weight: 0.20, score: 100, comment: '' },
      { name: '体型与体态', weight: 0.22, score: 100, comment: '' },
      { name: '被毛与色泽', weight: 0.18, score: 100, comment: '' },
      { name: '尾巴', weight: 0.10, score: 100, comment: '' },
      { name: '健康状况', weight: 0.18, score: 100, comment: '' },
      { name: '亲和力', weight: 0.12, score: 100, comment: '' },
    ],
  },
  {
    id: 'munchkin', name: '曼基康猫', nameEn: 'Munchkin', emoji: '🐱',
    description: '曼基康猫以其短短的腿和正常大小的身体著称，是猫界的"腊肠犬"。',
    features: ['极短的腿（特征性）', '正常大小的身体', '圆头圆脸', '大而圆的眼睛', '耳朵中等大小', '尾巴与身体等长'],
    temperament: '性格活泼好动，虽然腿短但速度不慢，好奇心强。',
    origin: '美国', avgWeight: '2.5-4kg',
    colors: ['各种颜色和花纹'],
    evaluationDimensions: [
      { name: '腿长与比例', weight: 0.30, score: 100, comment: '' },
      { name: '头型', weight: 0.18, score: 100, comment: '' },
      { name: '眼型', weight: 0.12, score: 100, comment: '' },
      { name: '体型', weight: 0.18, score: 100, comment: '' },
      { name: '被毛', weight: 0.10, score: 100, comment: '' },
      { name: '整体活力', weight: 0.12, score: 100, comment: '' },
    ],
  },
];

export const findBreed = (name: string): BreedInfo | undefined => {
  const q = name.toLowerCase().trim();
  return breedDatabase.find(
    (b) =>
      b.name.toLowerCase().includes(q) ||
      b.nameEn.toLowerCase().includes(q) ||
      b.id === q
  );
};
