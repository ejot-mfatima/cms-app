export interface Article {
  id: string;
  title: string;
  author: string;
  status: 'published' | 'draft' | 'archived';
  category: string;
  updatedAt: string;
}

export interface CmsStats {
  totalArticles: number;
  published: number;
  drafts: number;
  authors: number;
}
