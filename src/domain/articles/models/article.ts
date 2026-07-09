import { Entity } from "@/domain/base/entity";
import { EditArticleDTO } from "../dtos/editArticle.dto";

export enum ArticleStatus {
  DRAFT = "DRAFT",
  PUBLISHED = "PUBLISHED",
  ARCHIVED = "ARCHIVED",
}

export class Article extends Entity {
  private name: string;
  private imageUrl: string;
  private subtitle: string;
  private createdDate: Date;
  private author: string;
  private text: string;
  private description: string;
  private references: string;
  private status: ArticleStatus;
  private updatedAt: Date;

  constructor(
    id: string,
    name: string,
    imageUrl: string,
    subtitle: string,
    createdDate: Date,
    author: string,
    text: string,
    description: string,
    references: string,
    status: ArticleStatus,
    updatedAt: Date
  ) {
    super(id);
    this.name = name;
    this.imageUrl = imageUrl;
    this.subtitle = subtitle;
    this.createdDate = createdDate;
    this.author = author;
    this.text = text;
    this.description = description;
    this.references = references;
    this.status = status;
    this.updatedAt = updatedAt;
  }

  public getUpdatedAt(): Date {
    return this.updatedAt;
  }

  public getFormObject(): Partial<EditArticleDTO> {
    return {
      name: this.name,
      imageURL: this.imageUrl,
      subtitle: this.subtitle,
      text: this.text,
      author: this.author,
      description: this.description,
      references: this.references,
      status: this.status,
    };
  }

  public getStatus(): ArticleStatus {
    return this.status;
  }

  public setStatus(status: ArticleStatus): void {
    this.status = status;
  }

  public getName(): string {
    return this.name;
  }

  public setName(name: string): void {
    this.name = name;
  }

  public getImageUrl(): string {
    return this.imageUrl;
  }

  public setImageUrl(imageUrl: string): void {
    this.imageUrl = imageUrl;
  }

  public getSubtitle(): string {
    return this.subtitle;
  }

  public setSubtitle(subtitle: string): void {
    this.subtitle = subtitle;
  }

  public getCreatedDate(): Date {
    return this.createdDate;
  }

  public setCreatedDate(createdDate: Date): void {
    this.createdDate = createdDate;
  }

  public getAuthor(): string {
    return this.author;
  }

  public setAuthor(author: string): void {
    this.author = author;
  }

  public getText(): string {
    return this.text;
  }

  public setText(text: string): void {
    this.text = text;
  }

  public getDescription(): string {
    return this.description;
  }

  public setDescription(description: string): void {
    this.description = description;
  }

  public getReferences(): string {
    return this.references;
  }

  public setReferences(references: string): void {
    this.references = references;
  }

  public isDraft(): boolean {
    return this.status === ArticleStatus.DRAFT;
  }
}
