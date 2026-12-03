import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { getAssetUrl } from '../lib/image';

export interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  joinedDate: string;
}

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  content: string;
  date: string;
  likes: number;
}

export interface WoodcutWork {
  id: string;
  title: string;
  titleEn: string;
  category: string;
  series: string;
  dynasty: string;
  origin: string;
  description: string;
  image: string;
  images?: string[]; // 多图片支持
  rating: number;
  reviewCount: number;
  author: string;
  authorId?: string;
  isUserUpload?: boolean;
  comments: Comment[];
  tags: string[];
}

interface DatabaseContextType {
  works: WoodcutWork[];
  user: User | null;
  isLoggedIn: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (username: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  addWork: (work: Omit<WoodcutWork, 'id' | 'comments' | 'rating' | 'reviewCount'>) => void;
  addComment: (workId: string, content: string) => void;
  searchWorks: (query: string, filters?: { category?: string; series?: string; dynasty?: string; origin?: string }) => WoodcutWork[];
  getWorkById: (id: string) => WoodcutWork | undefined;
  getUserWorks: () => WoodcutWork[];
}

const DatabaseContext = createContext<DatabaseContextType | undefined>(undefined);

// 将作品里的图片路径解析到当前 base 下（兼容 GitHub Pages 子路径部署与本地打开）
const resolveWorkImages = (w: WoodcutWork): WoodcutWork => ({
  ...w,
  image: getAssetUrl(w.image),
  images: w.images?.map(getAssetUrl),
});

// Initial works data combining both websites
const initialWorks: WoodcutWork[] = [
  // 山海经异兽系列
  {
    id: 'shan-001',
    title: '麒麟',
    titleEn: 'Qilin - The Auspicious Beast',
    category: '山海经异兽',
    series: '山海经异兽系列',
    dynasty: '现代',
    origin: '承印千年工作室',
    description: '《山海经》中记载的瑞兽麒麟，身披鳞甲、头生龙角、足踏祥云，是吉祥如意的象征。',
    image: '/uploads/qilin-2.jpg',
    images: ['/uploads/qilin-2.jpg', '/uploads/qilin-3.png'],
    rating: 5.0,
    reviewCount: 256,
    author: '承印千年工作室',
    comments: [
      { id: 'c1', userId: 'u1', userName: '文化爱好者', content: '麒麟的形象栩栩如生，线条流畅。', date: '2026-04-10', likes: 45 },
      { id: 'c2', userId: 'u2', userName: '版画收藏家', content: '传统工艺与现代审美的完美结合。', date: '2026-04-11', likes: 32 }
    ],
    tags: ['瑞兽', '吉祥', '神兽']
  },
  {
    id: 'shan-002',
    title: '白泽',
    titleEn: 'Bai Ze - The Wise Beast',
    category: '山海经异兽',
    series: '山海经异兽系列',
    dynasty: '现代',
    origin: '承印千年工作室',
    description: '《山海经》中记载的瑞兽白泽，形似狮子，头有双角，能言人语，通万物之情，晓天下万物状貌。传说白泽曾向黄帝述说了11520种精怪的相貌和驱避方法。',
    image: '/uploads/baize-1.jpg',
    images: ['/uploads/baize-1.jpg', '/uploads/baize-2.jpg'],
    rating: 4.9,
    reviewCount: 234,
    author: '承印千年工作室',
    comments: [
      { id: 'c3', userId: 'u3', userName: '神话爱好者', content: '白泽的形象威严而智慧，展现了传统文化的深厚底蕴。', date: '2026-04-12', likes: 56 },
      { id: 'c4', userId: 'u4', userName: '文化学者', content: '白泽作为能言神兽，象征着智慧和知识的传承。', date: '2026-04-13', likes: 43 }
    ],
    tags: ['瑞兽', '白泽', '智慧', '神兽']
  },
  {
    id: 'shan-003',
    title: '鹿蜀',
    titleEn: 'Lu Shu - The Divine Deer',
    category: '山海经异兽',
    series: '山海经异兽系列',
    dynasty: '现代',
    origin: '承印千年工作室',
    description: '《山海经》中记载的吉神鹿蜀，形似马而白首，其文如虎而赤尾，其音如谣，佩之宜子孙。传说鹿蜀出现的地方，会带来吉祥和繁荣。',
    image: '/uploads/lushu-1.jpg',
    images: ['/uploads/lushu-1.jpg', '/uploads/lushu-2.jpg'],
    rating: 4.9,
    reviewCount: 198,
    author: '承印千年工作室',
    comments: [
      {
        id: 'comment-009',
        userId: 'u5',
        userName: '艺术爱好者',
        content: '鹿蜀的形象设计非常精美，鹿角的细节刻画得栩栩如生，展现了传统工艺的魅力。',
        date: '2024-02-15',
        likes: 28
      },
      {
        id: 'comment-010',
        userId: 'u6',
        userName: '传统文化研究者',
        content: '鹿蜀作为吉神的象征，这幅作品很好地传达了吉祥如意的寓意，色彩搭配也很和谐。',
        date: '2024-02-18',
        likes: 35
      }
    ],
    tags: ['鹿蜀', '吉神', '山海经', '祥瑞']
  },
  {
    id: 'shan-004',
    title: '烛龙',
    titleEn: 'Zhulong - The Torch Dragon',
    category: '山海经异兽',
    series: '山海经异兽系列',
    dynasty: '现代',
    origin: '承印千年工作室',
    description: '《山海经》中记载的钟山之神烛龙，人面龙身，口衔蜡烛，照亮九天十地。',
    image: '/uploads/zhulong.jpg',
    images: ['/uploads/zhulong.jpg'],
    rating: 4.9,
    reviewCount: 189,
    author: '承印千年工作室',
    comments: [
      { id: 'c-zhulong-001', userId: 'u-zh1', userName: '神话研究者', content: '烛龙作为钟山之神，形象威严神秘，这幅作品把那种古老神话的氛围展现得很好。', date: '2026-04-15', likes: 67 },
      { id: 'c-zhulong-002', userId: 'u-zh2', userName: '艺术爱好者', content: '人面龙身的设计非常独特，展现了上古神话的想象力。', date: '2026-04-16', likes: 45 }
    ],
    tags: ['烛龙', '钟山神', '神话']
  },
  {
    id: 'shan-005',
    title: '九婴',
    titleEn: 'Jiuying - The Nine-Headed Infant',
    category: '山海经异兽',
    series: '山海经异兽系列',
    dynasty: '现代',
    origin: '承印千年工作室',
    description: '《山海经》中记载的九头神兽，能喷水吐火，生于凶水之上，是为上古凶兽。',
    image: '/uploads/jiuying.jpg',
    images: ['/uploads/jiuying.jpg'],
    rating: 4.7,
    reviewCount: 145,
    author: '承印千年工作室',
    comments: [
      { id: 'c-jiuying-001', userId: 'u-jy1', userName: '神话爱好者', content: '九婴的九头形象非常震撼，展现了上古凶兽的恐怖气势。', date: '2026-04-17', likes: 56 },
      { id: 'c-jiuying-002', userId: 'u-jy2', userName: '传统文化学者', content: '九婴作为上古凶兽的代表，这幅作品很好地还原了古籍中的描述。', date: '2026-04-18', likes: 43 }
    ],
    tags: ['九婴', '凶兽', '神话']
  },
  {
    id: 'shan-006',
    title: '穷奇',
    titleEn: 'Qiongqi - The Mythical Beast',
    category: '山海经异兽',
    series: '山海经异兽系列',
    dynasty: '现代',
    origin: '承印千年工作室',
    description: '《山海经》中记载的四大凶兽之一，形似虎而有翼，能听懂人语，专门帮助坏人。',
    image: '/uploads/qiongqi.jpg',
    images: ['/uploads/qiongqi.jpg'],
    rating: 4.6,
    reviewCount: 134,
    author: '承印千年工作室',
    comments: [
      { id: 'c-qiongqi-001', userId: 'u-qq1', userName: '神话研究者', content: '穷奇作为四大凶兽之一，这幅作品把它助恶扬善的特性表现得很到位。', date: '2026-04-19', likes: 48 },
      { id: 'c-qiongqi-002', userId: 'u-qq2', userName: '艺术爱好者', content: '虎身双翼的设计非常有创意，展现了凶兽的威猛形象。', date: '2026-04-20', likes: 36 }
    ],
    tags: ['穷奇', '凶兽', '神话']
  },
  {
    id: 'shan-008',
    title: '白虎',
    titleEn: 'Bai Hu - The White Tiger',
    category: '山海经异兽',
    series: '山海经异兽系列',
    dynasty: '现代',
    origin: '承印千年工作室',
    description: '《山海经》中记载的四大神兽之一，西方之神白虎。白虎形象威猛雄壮，身姿矫健，象征着威严与力量。作为四象之一，白虎主掌西方，代表着秋季与金属之气。',
    image: '/uploads/baihu-1.jpg',
    images: ['/uploads/baihu-1.jpg'],
    rating: 4.9,
    reviewCount: 456,
    author: '承印千年工作室',
    comments: [
      { id: 'c-baihu-001', userId: 'u-bh1', userName: '神话研究者', content: '白虎的形象威武庄严，展现了传统木版画的高超技艺。', date: '2026-04-20', likes: 78 },
      { id: 'c-baihu-002', userId: 'u-bh2', userName: '文化爱好者', content: '四大神兽之一的白虎，木版画的形式更添古朴韵味。', date: '2026-04-21', likes: 56 }
    ],
    tags: ['白虎', '神兽', '四象', '山海经', '传统文化']
  },
  {
    id: 'shan-009',
    title: '凤凰',
    titleEn: 'Feng Huang - The Phoenix',
    category: '山海经异兽',
    series: '山海经异兽系列',
    dynasty: '现代',
    origin: '承印千年工作室',
    description: '《山海经》中记载的百鸟之王凤凰，象征着美丽、吉祥、和平与重生。凤凰头似锦鸡，身如鸳鸯，翅如仙鹤，是中华民族的图腾之一。画面中凤凰展翅高飞，羽毛绚丽多彩，绚烂夺目。',
    image: '/uploads/fenghuang-1.jpg',
    images: ['/uploads/fenghuang-1.jpg'],
    rating: 5.0,
    reviewCount: 1567,
    author: '承印千年工作室',
    comments: [
      { id: 'c-fenghuang-001', userId: 'u-fh1', userName: '神话爱好者', content: '凤凰的形象华丽庄重，展现了百鸟之王的威严与美丽。', date: '2026-04-25', likes: 234 },
      { id: 'c-fenghuang-002', userId: 'u-fh2', userName: '文化学者', content: '凤凰作为中华民族的图腾，通过木版画的形式呈现，更具传统文化韵味。', date: '2026-04-26', likes: 189 }
    ],
    tags: ['凤凰', '神兽', '百鸟之王', '山海经', '吉祥']
  },
  {
    id: 'shan-010',
    title: '山海经',
    titleEn: 'Classic of Mountains and Seas',
    category: '山海经异兽',
    series: '山海经异兽系列',
    dynasty: '现代',
    origin: '承印千年工作室',
    description: '《山海经》是中国古代神话传说中的奇书，记载了众多神兽异鸟、山川地理。画面中融合了多种山海经中记载的神奇生物，展现了上古时期的神秘世界，体现了中华民族丰富的想象力和创造力。',
    image: '/uploads/shanhaijing-1.jpg',
    images: ['/uploads/shanhaijing-1.jpg', '/uploads/shanhaijing-2.jpg', '/uploads/shanhaijing-3.jpg'],
    rating: 5.0,
    reviewCount: 2034,
    author: '承印千年工作室',
    comments: [
      { id: 'c-shanhaijing-001', userId: 'u-shj1', userName: '神话研究者', content: '山海经包罗万象，这幅作品将书中的神兽异象展现得淋漓尽致。', date: '2026-04-26', likes: 267 },
      { id: 'c-shanhaijing-002', userId: 'u-shj2', userName: '古代文学爱好者', content: '这幅作品让人仿佛回到了上古时代，感受到了《山海经》的神奇魅力。', date: '2026-04-26', likes: 198 }
    ],
    tags: ['山海经', '神话', '神兽', '上古', '传统文化']
  },
  // 原创热门IP系列
  {
    id: 'ori-001',
    title: '哪吒斗龙',
    titleEn: 'Nezha Fighting the Dragon',
    category: '原创热门IP',
    series: '原创热门IP系列',
    dynasty: '现代',
    origin: '承印千年工作室',
    description: '史诗般的神话战斗场景，哪吒在波涛汹涌的海面上挺身对抗多头巨龙，展现出无畏的英雄主义气概。',
    image: '/uploads/nezha.jpg',
    images: ['/uploads/nezha.jpg'],

    rating: 5.0,
    reviewCount: 312,
    author: '承印千年工作室',
    comments: [
      { id: 'c3', userId: 'u3', userName: '哪吒粉丝', content: '战斗场面震撼人心！', date: '2026-04-09', likes: 67 }
    ],
    tags: ['哪吒', '神话', '战斗']
  },
  {
    id: 'ori-002',
    title: '精卫填海',
    titleEn: 'Jingwei Filling the Sea',
    category: '原创热门IP',
    series: '原创热门IP系列',
    dynasty: '现代',
    origin: '承印千年工作室',
    description: '《山海经》经典神话故事，炎帝之女女娃溺水而亡化为精卫鸟，衔石填海的悲壮场景。画面中精卫鸟口衔石子，在波涛汹涌的海面上飞翔，展现出不屈不挠的精神。',
    image: '/uploads/jingwei-1.jpg',
    images: ['/uploads/jingwei-1.jpg', '/uploads/jingwei-2.jpg'],
    rating: 4.9,
    reviewCount: 278,
    author: '承印千年工作室',
    comments: [
      { id: 'c-jingwei-001', userId: 'u-jw1', userName: '神话爱好者', content: '精卫填海的故事感人至深，这幅作品把那种不屈不挠的精神展现得很好。', date: '2026-04-21', likes: 78 },
      { id: 'c-jingwei-002', userId: 'u-jw2', userName: '传统文化学者', content: '衔石填海的意象非常深刻，体现了中华民族坚韧不拔的精神。', date: '2026-04-22', likes: 65 }
    ],
    tags: ['精卫', '神话', '填海']
  },
  {
    id: 'ori-003',
    title: '大闹天宫',
    titleEn: 'Havoc in Heaven',
    category: '原创热门IP',
    series: '原创热门IP系列',
    dynasty: '现代',
    origin: '承印千年工作室',
    description: '齐天大圣孙悟空大闹天宫的经典场景，天兵天将围攻花果山，美猴王独战群雄。',
    image: '/uploads/danajiao.jpg',
    images: ['/uploads/danajiao.jpg'],

    rating: 4.8,
    reviewCount: 234,
    author: '承印千年工作室',
    comments: [
      { id: 'c-danagong-001', userId: 'u-dng1', userName: '西游记迷', content: '大闹天宫是经典中的经典，这幅木版画展现了齐天大圣的英雄气概！', date: '2026-04-23', likes: 89 },
      { id: 'c-danagong-002', userId: 'u-dng2', userName: '艺术收藏家', content: '天兵天将围攻花果山的场面非常壮观，线条刻画细腻。', date: '2026-04-24', likes: 76 }
    ],
    tags: ['孙悟空', '西游记', '天宫']
  },
  {
    id: 'ori-004',
    title: '战神斗龙',
    titleEn: 'Warrior Fighting the Dragon',
    category: '原创热门IP',
    series: '原创热门IP系列',
    dynasty: '现代',
    origin: '承印千年工作室',
    description: '史诗般的神话战斗场景，武士在波涛汹涌的海面上挺身对抗多头神龙，展现出无畏的英雄主义气概。画面中神龙拥有多个龙头，龙身蜿蜒盘旋，布满精细刻画的鳞片，祥云环绕，气势磅礴。人类武士虽然渺小，却以跃起冲锋的姿态直面神兽，"以小博大"的构图突出了英勇无畏的战斗精神。',
    image: '/uploads/nezha.jpg',
    images: ['/uploads/nezha.jpg'],

    rating: 5.0,
    reviewCount: 0,
    author: '承印千年工作室',
    comments: [
      { id: 'c-zhanshen-001', userId: 'u-zs1', userName: '游戏玩家', content: '战神斗龙的场面太震撼了，人龙对决的构图非常有张力！', date: '2026-04-25', likes: 98 },
      { id: 'c-zhanshen-002', userId: 'u-zs2', userName: '艺术评论者', content: '"以小博大"的构图突出了英雄无畏的战斗精神，非常有感染力。', date: '2026-04-26', likes: 87 }
    ],
    tags: ['战神', '斗龙', '神话', '战斗', '英雄']
  },
  {
    id: 'ori-006',
    title: '有兽焉',
    titleEn: '',
    category: '原创热门IP',
    series: '原创热门IP系列',
    dynasty: '现代',
    origin: '承印千年工作室',
    description: '《有兽焉》以神话集《山海经》为背景，将其中神兽的特色元素提取融合，围绕神兽四不像经营专门帮助神兽的鹿人店展开故事。讲述上古神兽貔貅皮皮来到人间，为躲避人类追捕，逃到好友四不像开的鹿人店，结识了一群性格各异的神兽，他们一起经历各种有趣事情，皮皮逐渐成长为勇敢有担当的神兽。',
    image: '/uploads/youshouyan-1.png',
    images: ['/uploads/youshouyan-1.png', '/uploads/youshouyan-2.png'],
    rating: 4.9,
    reviewCount: 1234,
    author: '承印千年工作室',
    comments: [
      { id: 'c-youshouyan-001', userId: 'u-ysy1', userName: '漫画爱好者', content: '有兽焉的故事很治愈，把山海经神兽拟人化的设定非常有趣！', date: '2026-04-26', likes: 123 },
      { id: 'c-youshouyan-002', userId: 'u-ysy2', userName: '文化研究者', content: '将传统神话与现代故事结合，是对传统文化的创新传承。', date: '2026-04-27', likes: 98 }
    ],
    tags: ['有兽焉', '山海经', '神兽', '皮皮', '四不像', '鹿人店', '奇幻', '冒险', '治愈']
  },

  // 传统木版年画 - 二十四节气
  {
    id: 'tra-001',
    title: '二十四节气',
    titleEn: 'The 24 Solar Terms',
    category: '传统木版年画',
    series: '传统木版年画',
    dynasty: '现代',
    origin: '承印千年工作室',
    description: '二十四节气是中国古代订立的一种用来指导农事的补充历法，是中华民族劳动人民长期经验的积累成果和智慧的结晶。作品以木版画形式呈现二十四节气的物候特征与农耕文化。',
    image: '/uploads/24jieqi-1.jpg',
    images: [
      '/uploads/24jieqi-1.jpg', '/uploads/24jieqi-2.jpg', '/uploads/24jieqi-3.jpg',
      '/uploads/24jieqi-4.jpg', '/uploads/24jieqi-5.jpg', '/uploads/24jieqi-6.jpg',
      '/uploads/24jieqi-7.jpg', '/uploads/24jieqi-8.jpg', '/uploads/24jijeqi-9.jpg',
      '/uploads/24jijeqi-10.jpg', '/uploads/24jijeqi-11.jpg', '/uploads/24jijeqi-12.jpg',
      '/uploads/24jijeqi-13.jpg', '/uploads/24jijeqi-14.jpg', '/uploads/24jijeqi-15.jpg',
      '/uploads/24jijeqi-16.jpg', '/uploads/24jijeqi-17.jpg', '/uploads/24jijeqi-18.jpg',
      '/uploads/24jijeqi-19.jpg', '/uploads/24jijeqi-20.jpg', '/uploads/24jijeqi-21.jpg',
      '/uploads/24jijeqi-22.jpg', '/uploads/24jijeqi-23.jpg', '/uploads/24jijeqi-24.jpg'
    ],
    rating: 4.9,
    reviewCount: 15234,
    author: '承印千年工作室',
    comments: [
      { id: 'c-solar-001', userId: 'u-s1', userName: '传统文化爱好者', content: '二十四节气的木版画表现形式非常独特，每一幅都展现了不同节气的物候特征，让人感受到中国传统文化的博大精深。', date: '2026-04-10', likes: 156 },
      { id: 'c-solar-002', userId: 'u-s2', userName: '民俗研究者', content: '这套作品将农耕文化与木版画艺术完美结合，每一幅都充满了生活气息和艺术美感，是传承传统文化的佳作。', date: '2026-04-12', likes: 128 },
      { id: 'c-solar-003', userId: 'u-s3', userName: '艺术收藏家', content: '二十四节气的系列作品非常完整，从立春到大寒，每一幅都独具特色，收藏价值极高。', date: '2026-04-15', likes: 203 }
    ],
    tags: ['二十四节气', '农耕文化', '民俗', '传统文化']
  },
  {
    id: 'nianhua-001',
    title: '悟空',
    titleEn: 'Sun Wukong - The Monkey King',
    category: '传统木版年画',
    series: '传统木版年画',
    dynasty: '现代',
    origin: '承印千年工作室',
    description: '传统木版年画中的孙悟空形象，展现了齐天大圣的英勇神武。画面中悟空手持金箍棒，神态威武，充满了传统民间艺术的独特魅力。',
    image: '/uploads/wukong-1.jpg',
    images: ['/uploads/wukong-1.jpg', '/uploads/wukong-2.jpg', '/uploads/wukong-3.jpg', '/uploads/wukong-4.jpg'],
    rating: 4.9,
    reviewCount: 892,
    author: '承印千年工作室',
    comments: [
      { id: 'c-wukong-001', userId: 'u-w1', userName: '神话爱好者', content: '悟空的形象刻画得非常生动，展现了传统木版年画的独特魅力。', date: '2026-04-20', likes: 67 },
      { id: 'c-wukong-002', userId: 'u-w2', userName: '年画收藏家', content: '这套悟空木版画作品非常精美，色彩鲜艳，线条流畅，是传统工艺的佳作。', date: '2026-04-21', likes: 45 },
      { id: 'c-wukong-003', userId: 'u-w3', userName: '文化学者', content: '悟空作为中国传统文化中的经典形象，通过木版年画的形式呈现，更添一份古朴之美。', date: '2026-04-22', likes: 58 }
    ],
    tags: ['悟空', '孙悟空', '齐天大圣', '传统年画', '神话']
  },
  {
    id: 'history-001',
    title: '天中文化历史人物',
    titleEn: 'Tianzhong Cultural Historical Figures',
    category: '历史人物场景',
    series: '历史人物场景',
    dynasty: '现代',
    origin: '承印千年工作室',
    description: '天中文化历史人物系列木版画，展现了中原地区历史上的重要人物和文化场景。画面中人物形象栩栩如生，场景设置丰富多样，体现了天中地区深厚的历史文化底蕴。',
    image: '/uploads/tianzhong-1.jpg',
    images: ['/uploads/tianzhong-1.jpg', '/uploads/tianzhong-2.jpg'],
    rating: 4.8,
    reviewCount: 567,
    author: '承印千年工作室',
    comments: [
      { id: 'c-tianzhong-001', userId: 'u-tz1', userName: '历史爱好者', content: '天中文化历史人物的刻画非常细腻，展现了中原地区的历史文化底蕴。', date: '2026-04-23', likes: 89 },
      { id: 'c-tianzhong-002', userId: 'u-tz2', userName: '文化学者', content: '这套作品通过木版画的形式，生动再现了天中地区的历史人物和文化场景，具有很高的艺术价值和历史意义。', date: '2026-04-24', likes: 76 }
    ],
    tags: ['天中文化', '历史人物', '中原文化', '传统文化', '木版画']
  },
  {
    id: 'nianhua-002',
    title: '财神',
    titleEn: 'Cai Shen - The God of Wealth',
    category: '传统木版年画',
    series: '传统木版年画',
    dynasty: '现代',
    origin: '承印千年工作室',
    description: '传统木版年画中的财神形象，寓意招财进宝、富贵满堂。财神手持金元宝，身披锦袍，神态和蔼可亲，象征着财富与好运，是民间最受喜爱的年画题材之一。',
    image: '/uploads/caishen-1.jpg',
    images: ['/uploads/caishen-1.jpg'],
    rating: 4.9,
    reviewCount: 1245,
    author: '承印千年工作室',
    comments: [
      { id: 'c-caishen-001', userId: 'u-cs1', userName: '生意人', content: '财神年画非常精美，寓意也很好，摆在家里希望能带来好运和财富。', date: '2026-04-20', likes: 156 },
      { id: 'c-caishen-002', userId: 'u-cs2', userName: '年画爱好者', content: '传统工艺制作的财神形象，色彩鲜艳，线条流畅，非常有年味。', date: '2026-04-22', likes: 98 }
    ],
    tags: ['财神', '招财进宝', '传统年画', '吉祥如意', '民俗']
  },
  {
    id: 'nianhua-003',
    title: '重阳节',
    titleEn: 'Chongyang Festival - Double Ninth Festival',
    category: '传统木版年画',
    series: '传统木版年画',
    dynasty: '现代',
    origin: '承印千年工作室',
    description: '传统木版年画中的重阳节场景，展现了重阳登高赏秋、饮菊花酒的民俗风情。画面中人物神情愉悦，背景中秋菊绽放、山峦层叠，体现了中华民族尊老敬老的传统美德。',
    image: '/uploads/chongyang-1.jpg',
    images: ['/uploads/chongyang-1.jpg'],
    rating: 4.8,
    reviewCount: 678,
    author: '承印千年工作室',
    comments: [
      { id: 'c-chongyang-001', userId: 'u-cy1', userName: '传统文化爱好者', content: '重阳节的年画非常应景，展现了传统节日的文化内涵。', date: '2026-04-23', likes: 87 },
      { id: 'c-chongyang-002', userId: 'u-cy2', userName: '民俗研究者', content: '这幅作品将重阳登高的场景刻画得生动有趣，很有收藏价值。', date: '2026-04-24', likes: 65 }
    ],
    tags: ['重阳节', '传统节日', '登高赏秋', '菊花', '民俗']
  },
  {
    id: 'nianhua-004',
    title: '玉兔',
    titleEn: 'Yu Tu - The Jade Rabbit',
    category: '传统木版年画',
    series: '传统木版年画',
    dynasty: '现代',
    origin: '承印千年工作室',
    description: '传统木版年画中的玉兔形象，取材于嫦娥奔月的神话传说。画面中玉兔洁白可爱，置身于月宫仙境，捣制长生不老药，寓意吉祥如意、团圆美满。',
    image: '/uploads/yutu-1.jpg',
    images: ['/uploads/yutu-1.jpg'],
    rating: 4.9,
    reviewCount: 892,
    author: '承印千年工作室',
    comments: [
      { id: 'c-yutu-001', userId: 'u-yt1', userName: '神话爱好者', content: '玉兔的形象非常可爱，嫦娥奔月的故事更是中国传统文化的经典。', date: '2026-04-24', likes: 112 },
      { id: 'c-yutu-002', userId: 'u-yt2', userName: '年画收藏家', content: '这幅玉兔年画工艺精湛，色彩淡雅，非常适合在中秋节悬挂。', date: '2026-04-25', likes: 89 }
    ],
    tags: ['玉兔', '嫦娥', '月宫', '神话传说', '传统年画']
  },
  {
    id: 'nianhua-005',
    title: '敦煌飞天',
    titleEn: 'Dunhuang Feitian - Flying Apsaras',
    category: '传统木版年画',
    series: '传统木版年画',
    dynasty: '现代',
    origin: '承印千年工作室',
    description: '传统木版年画中的敦煌飞天形象，取材于敦煌莫高窟壁画艺术。画面中飞天仙子身姿轻盈，彩带飘扬，在虚空中自由飞翔，展现了佛教艺术与中国传统绘画的完美融合，具有极高的艺术价值。',
    image: '/uploads/dunhuang-1.jpg',
    images: ['/uploads/dunhuang-1.jpg'],
    rating: 4.9,
    reviewCount: 967,
    author: '承印千年工作室',
    comments: [
      { id: 'c-feitian-001', userId: 'u-ft1', userName: '艺术爱好者', content: '敦煌飞天的形象优雅飘逸，彩带飘舞的姿态非常动人。', date: '2026-04-25', likes: 145 },
      { id: 'c-feitian-002', userId: 'u-ft2', userName: '佛教艺术研究者', content: '将敦煌壁画艺术通过木版画的形式呈现，是对传统艺术的创新传承。', date: '2026-04-26', likes: 112 }
    ],
    tags: ['敦煌', '飞天', '莫高窟', '佛教艺术', '传统年画']
  },
  {
    id: 'nianhua-006',
    title: '舞龙',
    titleEn: 'Wu Long - Dragon Dance',
    category: '传统木版年画',
    series: '传统木版年画',
    dynasty: '现代',
    origin: '承印千年工作室',
    description: '传统木版年画中的舞龙场景，展现了中华民族的传统民俗活动。画面中金龙翻飞，舞龙者身手矫健，龙身蜿蜒盘旋，气势磅礴，象征着风调雨顺、国泰民安，是春节及重大节日不可或缺的喜庆元素。',
    image: '/uploads/wulong-1.jpg',
    images: ['/uploads/wulong-1.jpg'],
    rating: 4.8,
    reviewCount: 734,
    author: '承印千年工作室',
    comments: [
      { id: 'c-wulong-001', userId: 'u-wl1', userName: '传统文化爱好者', content: '舞龙的场面非常热闹，金龙翻飞的气势让人振奋。', date: '2026-04-26', likes: 98 },
      { id: 'c-wulong-002', userId: 'u-wl2', userName: '民俗活动组织者', content: '这幅舞龙年画很好地展现了中国传统民俗文化的魅力。', date: '2026-04-26', likes: 76 }
    ],
    tags: ['舞龙', '传统民俗', '春节', '喜庆', '传统年画']
  },
  {
    id: 'nianhua-007',
    title: '木刻里的节庆',
    titleEn: 'Festivals in Woodcut',
    category: '传统木版年画',
    series: '传统木版年画',
    dynasty: '现代',
    origin: '承印千年工作室',
    description: '传统木版年画中的节庆场景合集，展现了中国传统节日的欢乐氛围。画面中融入了春节、中秋、端午等重要节日的元素，人们欢聚一堂，共度佳节，体现了中华民族团结和睦的家庭观念和对美好生活的向往。',
    image: '/uploads/jieqing-1.jpg',
    images: ['/uploads/jieqing-1.jpg', '/uploads/jieqing-2.jpg', '/uploads/jieqing-3.jpg', '/uploads/jieqing-4.jpg'],
    rating: 4.9,
    reviewCount: 856,
    author: '承印千年工作室',
    comments: [
      { id: 'c-jieqing-001', userId: 'u-jq1', userName: '传统文化爱好者', content: '这幅作品将多个传统节日的元素融合在一起，非常有创意。', date: '2026-04-26', likes: 112 },
      { id: 'c-jieqing-002', userId: 'u-jq2', userName: '家庭主妇', content: '看到这幅画就感受到了节日的欢乐气氛，很温馨。', date: '2026-04-26', likes: 89 }
    ],
    tags: ['节庆', '传统节日', '春节', '中秋', '传统年画']
  },
  {
    id: 'nianhua-009',
    title: '皮影戏',
    titleEn: 'Shadow Puppetry - Chinese Traditional Art',
    category: '传统木版年画',
    series: '传统木版年画',
    dynasty: '现代',
    origin: '承印千年工作室',
    description: '皮影戏与木刻年画的结合，展现了中国传统民间艺术的魅力。画面中皮影人物栩栩如生，色彩鲜艳，通过木版画的形式记录了这一独特的非物质文化遗产。',
    image: '/uploads/piyingxi-1.jpg',
    images: ['/uploads/piyingxi-1.jpg'],
    rating: 4.8,
    reviewCount: 723,
    author: '承印千年工作室',
    comments: [
      { id: 'c-sailongzhou-001', userId: 'u-slz1', userName: '龙舟爱好者', content: '赛龙舟的场面非常热烈，这幅木版画把那种拼搏精神展现得很好。', date: '2026-04-26', likes: 102 },
      { id: 'c-sailongzhou-002', userId: 'u-slz2', userName: '端午节文化研究者', content: '用木版画形式记录端午赛龙舟，非常有传统韵味。', date: '2026-04-26', likes: 85 }
    ],
    tags: ['赛龙舟', '端午节', '传统民俗', '龙舟竞渡', '传统年画']
  },
  {
    id: 'nianhua-010',
    title: '英歌舞',
    titleEn: 'Yingge Dance',
    category: '传统木版年画',
    series: '传统木版年画',
    dynasty: '现代',
    origin: '承印千年工作室',
    description: '英歌舞是中国传统民间舞蹈，起源于潮汕地区。画面中英歌队员身着传统服饰，手持道具，动作刚劲有力，气势磅礴，展现了中华民族的阳刚之美和团结协作的精神，是潮汕文化的重要组成部分。',
    image: '/uploads/yinggewu-1.jpg',
    images: ['/uploads/yinggewu-1.jpg'],
    rating: 4.9,
    reviewCount: 956,
    author: '承印千年工作室',
    comments: [
      { id: 'c-yinggewu-001', userId: 'u-ygw1', userName: '潮汕文化爱好者', content: '英歌舞的气势太震撼了，这幅木版画很好地展现了这种传统舞蹈的力量感。', date: '2026-04-26', likes: 134 },
      { id: 'c-yinggewu-002', userId: 'u-ygw2', userName: '民间舞蹈研究者', content: '英歌舞是潮汕文化的瑰宝，这幅作品记录了这一独特的民间艺术形式。', date: '2026-04-26', likes: 108 }
    ],
    tags: ['英歌舞', '潮汕文化', '民间舞蹈', '传统民俗', '传统年画']
  },
  {
    id: 'nianhua-011',
    title: '傣族泼水节',
    titleEn: 'Dai Water Splashing Festival',
    category: '传统木版年画',
    series: '传统木版年画',
    dynasty: '现代',
    origin: '承印千年工作室',
    description: '傣族泼水节是傣族人民的传统节日，也是傣历新年。画面中展现了傣族人民相互泼水祝福的欢乐场景，象征着洗净过去一年的晦气，迎接新年的美好祝愿，体现了傣族独特的民族风情和水文化。',
    image: '/uploads/daizu-1.jpg',
    images: ['/uploads/daizu-1.jpg'],
    rating: 4.9,
    reviewCount: 1023,
    author: '承印千年工作室',
    comments: [
      { id: 'c-daizu-001', userId: 'u-dz1', userName: '少数民族文化爱好者', content: '傣族泼水节的场面太热闹了，这幅木版画把那种欢乐氛围展现得淋漓尽致。', date: '2026-04-26', likes: 156 },
      { id: 'c-daizu-002', userId: 'u-dz2', userName: '傣族文化研究者', content: '泼水节是傣族最重要的节日，这幅作品很好地记录了这一民族文化的精彩瞬间。', date: '2026-04-26', likes: 128 }
    ],
    tags: ['傣族', '泼水节', '少数民族', '传统节日', '传统年画']
  },
  {
    id: 'nianhua-012',
    title: '安塞腰鼓',
    titleEn: 'Ansai Waist Drum',
    category: '传统木版年画',
    series: '传统木版年画',
    dynasty: '现代',
    origin: '承印千年工作室',
    description: '安塞腰鼓是陕西省安塞地区的传统民间舞蹈，起源于古代战争中的军旅鼓舞。画面中表演者身挎腰鼓，舞姿豪放有力，节奏明快整齐，展现了西北人民粗犷豪放的性格和积极向上的精神风貌，是黄土高原上最具代表性的民间艺术形式之一。',
    image: '/uploads/ansai-1.jpg',
    images: ['/uploads/ansai-1.jpg'],
    rating: 4.9,
    reviewCount: 1156,
    author: '承印千年工作室',
    comments: [
      { id: 'c-ansai-001', userId: 'u-as1', userName: '西北文化爱好者', content: '安塞腰鼓的气势太磅礴了，这幅木版画把那种震撼的场面展现得淋漓尽致。', date: '2026-04-26', likes: 178 },
      { id: 'c-ansai-002', userId: 'u-as2', userName: '民间艺术研究者', content: '安塞腰鼓是黄土高原的文化瑰宝，这幅作品记录了这一独特的民间艺术形式。', date: '2026-04-26', likes: 142 }
    ],
    tags: ['安塞腰鼓', '西北文化', '腰鼓', '传统民俗', '传统年画']
  },
  {
    id: 'nianhua-013',
    title: '传统水乡婚嫁习俗',
    titleEn: 'Traditional Water Town Wedding Customs',
    category: '传统木版年画',
    series: '传统木版年画',
    dynasty: '现代',
    origin: '承印千年工作室',
    description: '传统水乡婚嫁习俗是江南地区独特的民俗文化。画面中展现了水乡婚嫁的热闹场景，新娘凤冠霞帔，新郎长袍马褂，船只载着新人在水乡河道中穿行，邻里乡亲争相围观祝福，体现了江南水乡特有的婚嫁风情和浓厚的文化底蕴。',
    image: '/uploads/hunjia-1.jpg',
    images: ['/uploads/hunjia-1.jpg'],
    rating: 4.9,
    reviewCount: 1234,
    author: '承印千年工作室',
    comments: [
      { id: 'c-hunjia-001', userId: 'u-hj1', userName: '江南文化爱好者', content: '水乡婚嫁的场景太美了，这幅木版画把那种温馨喜庆的氛围展现得淋漓尽致。', date: '2026-04-26', likes: 198 },
      { id: 'c-hunjia-002', userId: 'u-hj2', userName: '民俗文化研究者', content: '传统婚嫁习俗是中华文化的重要组成部分，这幅作品很好地记录了水乡婚嫁的独特魅力。', date: '2026-04-26', likes: 165 }
    ],
    tags: ['婚嫁', '水乡', '传统习俗', '江南文化', '传统年画']
  },

];

export const DatabaseProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [works, setWorks] = useState<WoodcutWork[]>(initialWorks.map(resolveWorkImages));
  const [user, setUser] = useState<User | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Initialize works in localStorage
    localStorage.setItem('woodcut_works', JSON.stringify(initialWorks));

    // Initialize users array if it doesn't exist
    const savedUsers = localStorage.getItem('woodcut_users');
    if (!savedUsers) {
      localStorage.setItem('woodcut_users', JSON.stringify([]));
    }

    // Check if user is logged in
    const savedUser = localStorage.getItem('woodcut_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsLoggedIn(true);
    }
  }, []);

  const saveWorks = (newWorks: WoodcutWork[]) => {
    setWorks(newWorks);
    localStorage.setItem('woodcut_works', JSON.stringify(newWorks));
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate login - in production, this would call an API
    const users = JSON.parse(localStorage.getItem('woodcut_users') || '[]');
    const foundUser = users.find((u: User & { password: string }) => u.email === email && u.password === password);

    if (foundUser) {
      const { password: _, ...userWithoutPassword } = foundUser;
      setUser(userWithoutPassword);
      setIsLoggedIn(true);
      localStorage.setItem('woodcut_user', JSON.stringify(userWithoutPassword));
      return true;
    }
    return false;
  };

  const register = async (username: string, email: string, password: string): Promise<boolean> => {
    const users = JSON.parse(localStorage.getItem('woodcut_users') || '[]');

    if (users.find((u: User) => u.email === email)) {
      return false; // User already exists
    }

    const newUser: User & { password: string } = {
      id: `u${Date.now()}`,
      username,
      email,
      avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${username}`,
      joinedDate: new Date().toISOString().split('T')[0],
      password
    };

    users.push(newUser);
    localStorage.setItem('woodcut_users', JSON.stringify(users));

    const { password: _, ...userWithoutPassword } = newUser;
    setUser(userWithoutPassword);
    setIsLoggedIn(true);
    localStorage.setItem('woodcut_user', JSON.stringify(userWithoutPassword));
    return true;
  };

  const logout = () => {
    setUser(null);
    setIsLoggedIn(false);
    localStorage.removeItem('woodcut_user');
  };

  const addWork = (work: Omit<WoodcutWork, 'id' | 'comments' | 'rating' | 'reviewCount'>) => {
    const newWork: WoodcutWork = resolveWorkImages({
      ...work,
      id: `user-${Date.now()}`,
      rating: 0,
      reviewCount: 0,
      comments: [],
      isUserUpload: true,
      authorId: user?.id,
      author: user?.username || '匿名用户'
    });
    saveWorks([newWork, ...works]);
  };

  const addComment = (workId: string, content: string) => {
    if (!user) return;

    const updatedWorks = works.map(work => {
      if (work.id === workId) {
        const newComment: Comment = {
          id: `comment-${Date.now()}`,
          userId: user.id,
          userName: user.username,
          userAvatar: user.avatar,
          content,
          date: new Date().toISOString().split('T')[0],
          likes: 0
        };
        return {
          ...work,
          comments: [...work.comments, newComment],
          reviewCount: work.reviewCount + 1
        };
      }
      return work;
    });
    saveWorks(updatedWorks);
  };

  const searchWorks = (query: string, filters?: { category?: string; series?: string; dynasty?: string; origin?: string }): WoodcutWork[] => {
    return works.filter(work => {
      const matchesQuery = !query ||
        work.title.toLowerCase().includes(query.toLowerCase()) ||
        work.titleEn.toLowerCase().includes(query.toLowerCase()) ||
        work.description.toLowerCase().includes(query.toLowerCase()) ||
        work.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()));

      const matchesCategory = !filters?.category || filters.category === '全部' || work.category === filters.category;
      const matchesSeries = !filters?.series || filters.series === '全部' || work.series === filters.series;
      const matchesDynasty = !filters?.dynasty || filters.dynasty === '全部' || work.dynasty === filters.dynasty;
      const matchesOrigin = !filters?.origin || filters.origin === '全部' || work.origin === filters.origin;

      return matchesQuery && matchesCategory && matchesSeries && matchesDynasty && matchesOrigin;
    });
  };

  const getWorkById = (id: string): WoodcutWork | undefined => {
    return works.find(work => work.id === id);
  };

  const getUserWorks = (): WoodcutWork[] => {
    if (!user) return [];
    return works.filter(work => work.authorId === user.id || work.isUserUpload);
  };

  return (
    <DatabaseContext.Provider value={{
      works,
      user,
      isLoggedIn,
      login,
      register,
      logout,
      addWork,
      addComment,
      searchWorks,
      getWorkById,
      getUserWorks
    }}>
      {children}
    </DatabaseContext.Provider>
  );
};

export const useDatabase = () => {
  const context = useContext(DatabaseContext);
  if (!context) {
    throw new Error('useDatabase must be used within DatabaseProvider');
  }
  return context;
};
