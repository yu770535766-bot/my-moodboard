
import { InspirationItem, Category } from './types.ts';

export const INITIAL_DATA: InspirationItem[] = [
  {
    id: '1',
    url: 'https://picsum.photos/seed/c1/800/1200',
    title: '高级灰调空间',
    category: Category.COLOR,
    description: '极致的灰色美学',
    likes: 45,
    isLiked: false,
    isSaved: false,
    colors: ['#8E8E8E']
  },
  {
    id: '2',
    url: 'https://picsum.photos/seed/s1/800/1000',
    title: '法式复古风',
    category: Category.STYLE,
    description: '浪漫的法式线条',
    likes: 88,
    isLiked: false,
    isSaved: false,
    colors: ['#F5F5DC']
  },
  {
    id: '3',
    url: 'https://picsum.photos/seed/h1/800/800',
    title: '现代客厅设计',
    category: Category.HOME,
    description: '开放式布局方案',
    likes: 120,
    isLiked: false,
    isSaved: false,
    colors: ['#FFFFFF']
  },
  {
    id: '4',
    url: 'https://picsum.photos/seed/b1/800/1100',
    title: '精品店橱窗',
    category: Category.COMMERCIAL,
    description: '商业陈列灵感',
    likes: 67,
    isLiked: false,
    isSaved: false,
    colors: ['#000000']
  },
  {
    id: '5',
    url: 'https://picsum.photos/seed/c2/800/1300',
    title: '莫兰迪色系',
    category: Category.COLOR,
    description: '温柔舒缓的视觉感',
    likes: 93,
    isLiked: false,
    isSaved: false,
    colors: ['#B5C0D0']
  }
];
