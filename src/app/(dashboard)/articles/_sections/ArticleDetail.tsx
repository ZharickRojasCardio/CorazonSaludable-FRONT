import { Article } from "@/domain/articles/models/article";
import { Alert, Button, TextField } from "@mui/material";
import ErrorIcon from "@mui/icons-material/Error";
import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { getArticleImage } from "../_core/queries/queries";
import Image from "next/image";

interface ArticleDetailProps {
  article: Article | null;
  onEditClick: () => void;
}

export default function ArticleDetail({
  article,
  onEditClick,
}: ArticleDetailProps) {
  const t = useTranslations("dashboard.articles.documents");
  const imageQuery = useQuery({
    queryKey: ["image", article?.getId()],
    queryFn: async () => {
      return await getArticleImage(article?.getId() ?? "");
    },
    enabled: article?.getId() !== undefined,
  });

  return (
    <div
      className={`border-2 border-gray-300 basis-2/4 border-l-0 overflow-auto ${
        !article ? "hidden" : ""
      }`}
    >
      <div className="flex justify-end px-4 pt-1">
        <Button
          variant="contained"
          size="small"
          onClick={onEditClick}
          style={{
            backgroundColor: "#6547da",
            textTransform: "none",
          }}
        >
          {t("actions.edit")}
        </Button>
      </div>
      <div className="flex flex-col min-h-0 gap-1 px-4">
        <Alert
          sx={{
            my: 2,
          }}
          icon={<ErrorIcon fontSize="inherit" />}
          severity="success"
        >
          {`Ultima vez editado: ${article?.getUpdatedAt()}`}
        </Alert>
        {imageQuery.data && (
          <div className="flex items-center justify-center">
            <Image
              className="w-auto h-auto"
              width={300}
              height={300}
              src={URL.createObjectURL(imageQuery.data)}
              alt="preview"
            />
          </div>
        )}
        <div>
          <TextField
            label={t("detail.name")}
            type="text"
            fullWidth
            focused
            size="small"
            margin="dense"
            multiline
            defaultValue={article?.getName()}
            slotProps={{ input: { readOnly: true } }}
          />
        </div>
        <div>
          <TextField
            label={t("detail.description")}
            type="text"
            fullWidth
            focused
            size="small"
            margin="dense"
            multiline
            defaultValue={article?.getDescription()}
            slotProps={{ input: { readOnly: true } }}
          />
        </div>
        <div>
          <TextField
            label={t("detail.content")}
            type="text"
            fullWidth
            focused
            size="small"
            margin="dense"
            multiline
            defaultValue={article?.getText()}
            slotProps={{ input: { readOnly: true } }}
          />
        </div>
        <div>
          <TextField
            label={t("detail.authors")}
            type="text"
            fullWidth
            focused
            size="small"
            margin="dense"
            multiline
            defaultValue={article?.getAuthor()}
            slotProps={{ input: { readOnly: true } }}
          />
        </div>
        <div>
          <TextField
            label={t("detail.references")}
            type="text"
            fullWidth
            focused
            size="small"
            margin="dense"
            multiline
            defaultValue={article?.getReferences()}
            slotProps={{ input: { readOnly: true } }}
          />
        </div>
      </div>
    </div>
  );
}
