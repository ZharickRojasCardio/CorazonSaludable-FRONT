import { Entity } from "@/domain/base/entity";
import { Article } from "./article";
import { EditThemeDTO } from "../dtos/editTheme.dto";

export class Theme extends Entity {
  private name: string;
  private description: string;
  private imageUrl: string;
  private articles: Article[];

  constructor(
    id: string,
    name: string,
    description: string,
    imageUrl: string,
    articles: Article[]
  ) {
    super(id);
    this.name = name;
    this.description = description;
    this.imageUrl = imageUrl;
    this.articles = articles;
  }

  public getFormObject(): Partial<EditThemeDTO> {
    return {
      name: this.name,
      description: this.description,
      imageURL: this.imageUrl,
    };
  }

  public getName(): string {
    return this.name;
  }

  public setName(name: string): void {
    this.name = name;
  }

  public getDescription(): string {
    return this.description;
  }

  public setDescription(description: string): void {
    this.description = description;
  }

  public getImageUrl(): string {
    return this.imageUrl;
  }

  public setImageUrl(imageUrl: string): void {
    this.imageUrl = imageUrl;
  }

  public getArticles(): Article[] {
    return this.articles;
  }

  public setArticles(articles: Article[]): void {
    this.articles = articles;
  }
}
