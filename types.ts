
export interface InspirationItem {
  id: string;
  url: string;
  title: string;
  category: Category;
  description: string;
  likes: number;
  isLiked: boolean;
  isSaved: boolean;
  colors: string[];
}

export enum Category {
  COLOR = '颜色',
  STYLE = '风格',
  HOME = '家装',
  COMMERCIAL = '商业'
}

export interface AppConfig {
  showTitles: boolean;
  gridGap: 'small' | 'medium' | 'large';
}
