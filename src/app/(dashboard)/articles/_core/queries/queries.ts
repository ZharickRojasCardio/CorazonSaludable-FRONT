import { Theme } from "@/domain/articles/models/theme";
import { Service } from "@/infrastructure/service";
import { HttpMethod } from "@/infrastructure/utils/httpMethods";
import { IArticle, ITheme } from "./interfaces";
import { Article } from "@/domain/articles/models/article";
import { AddThemeDTO } from "@/domain/articles/dtos/addTheme.dto";
import { AddArticleDTO } from "@/domain/articles/dtos/addArticle.dto";
import { EditArticleDTO } from "@/domain/articles/dtos/editArticle.dto";
import { EditThemeDTO } from "@/domain/articles/dtos/editTheme.dto";
import { sortBy } from "lodash";
import { DateTime } from "luxon";

export const getAllThemes = async (): Promise<Theme[]> => {
  const data = await Service.request<ITheme[]>({
    method: HttpMethod.GET,
    url: "/theme",
  });

  const themes = data.map((theme) => {
    return new Theme(
      theme.id.toString(),
      theme.name,
      theme.description,
      theme.imageUrl,
      []
    );
  });

  return sortBy(themes, (theme) => theme.getName());
};

export const deleteTheme = async (themeId: string): Promise<void> => {
  return Service.request({
    method: HttpMethod.DELETE,
    url: `/theme/${themeId}`,
  });
};

export const getAllArticlesByTheme = async (
  themeId: string
): Promise<Article[]> => {
  const data = await Service.request<IArticle[]>({
    method: HttpMethod.GET,
    url: `/article/byTheme/${themeId}`,
  });

  const articles = data.map((article) => {
    return new Article(
      article.id,
      article.name,
      article.imageURL,
      article.subtitle,
      DateTime.fromISO(article.createdDate).toJSDate(),
      article.author,
      article.text,
      article.description,
      article.references,
      article.status,
      DateTime.fromISO(article.updatedAt).toJSDate()
    );
  });

  return sortBy(articles, (article) => article.getName());
};

export const createTheme = async (themeDto: AddThemeDTO): Promise<void> => {
  const newTheme: { id: string } = await Service.request({
    method: HttpMethod.POST,
    url: "/theme",
    body: themeDto,
  });

  const form = new FormData();
  form.append("image", themeDto.imageFile);

  await Service.request({
    method: HttpMethod.POST,
    url: `/theme/${newTheme.id}/image`,
    headers: {
      "Content-Type": "multipart/form-data",
    },
    body: form,
  });
};

export const getThemeImage = async (themeId: string): Promise<File> => {
  const res = await Service.request({
    method: HttpMethod.GET,
    url: `/theme/${themeId}/image`,
    responseType: "arraybuffer",
  });

  const base64 = btoa(
    new Uint8Array(res as ArrayBuffer).reduce(
      (data, byte) => data + String.fromCharCode(byte),
      ""
    )
  );

  const base64Response = await fetch(`data:image/jpeg;base64,${base64}`);
  const blob = await base64Response.blob();

  return new File([blob], "image.jpg", { type: "image/jpeg" });
};

export const editTheme = async (
  themeId: string,
  editThemeDto: EditThemeDTO
): Promise<void> => {
  const textEditPromise = Service.request({
    method: HttpMethod.PUT,
    url: `theme/${themeId}`,
    body: editThemeDto,
  });

  const form = new FormData();
  form.append("image", editThemeDto.imageFile!);

  const imageEditPromise = Service.request({
    method: HttpMethod.PUT,
    url: `/theme/${themeId}/image`,
    headers: {
      "Content-Type": "multipart/form-data",
    },
    body: form,
  });

  await Promise.all([textEditPromise, imageEditPromise]);
};

export const createArticle = async (
  articleDto: AddArticleDTO,
  themeId: string
): Promise<void> => {
  const newArticle: { id: string } = await Service.request({
    method: HttpMethod.POST,
    url: "/article",
    body: {
      theme: themeId,
      ...articleDto,
      subtitle: ".",
    },
  });

  const form = new FormData();
  form.append("image", articleDto.imageFile);

  await Service.request({
    method: HttpMethod.POST,
    url: `/article/${newArticle.id}/image`,
    headers: {
      "Content-Type": "multipart/form-data",
    },
    body: form,
  });
};

export const updateArticle = async (
  articleId: string,
  themeId: string,
  articleDto: EditArticleDTO
): Promise<void> => {
  Service.request({
    method: HttpMethod.PUT,
    url: `/article/${articleId}`,
    body: {
      theme: themeId,
      ...articleDto,
      subtitle: ".",
    },
  });

  const form = new FormData();
  form.append("image", articleDto.imageFile!);

  await Service.request({
    method: HttpMethod.PUT,
    url: `/article/${articleId}/image`,
    headers: {
      "Content-Type": "multipart/form-data",
    },
    body: form,
  });
};

export const deletArticle = async (articleId: string): Promise<void> => {
  return Service.request({
    method: HttpMethod.DELETE,
    url: `/article/${articleId}`,
  });
};

export const getArticleImage = async (articleId: string): Promise<File> => {
  const res = await Service.request({
    method: HttpMethod.GET,
    url: `/article/${articleId}/image`,
    responseType: "arraybuffer",
  });

  const base64 = btoa(
    new Uint8Array(res as ArrayBuffer).reduce(
      (data, byte) => data + String.fromCharCode(byte),
      ""
    )
  );

  const base64Response = await fetch(`data:image/jpeg;base64,${base64}`);
  const blob = await base64Response.blob();

  return new File([blob], "image.jpg", { type: "image/jpeg" });
};
