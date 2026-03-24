export interface Comment {
  id: string;
  author: string;
  content: string;
  date: string;
}

export interface Post {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  image: string;
  featured?: boolean;
  comments: Comment[];
}

export type Category = 'Design' | 'Technology' | 'Lifestyle' | 'Culture' | 'Travel';
