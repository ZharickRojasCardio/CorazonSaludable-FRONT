import { ArticleStatus } from "@/domain/articles/models/article";

export interface ITheme {
  id: number;
  name: string;
  description: string;
  imageUrl: string;
}

export interface IArticle {
  id: string;
  name: string;
  imageURL: string;
  subtitle: string;
  author: string;
  text: string;
  description: string;
  references: string;
  status: ArticleStatus;
  createdDate: string;
  updatedAt: string;
}
