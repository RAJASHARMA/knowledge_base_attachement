class UserDto {
  constructor(user) {
    this.id = user.id;
    this.name = user.name;
    this.email = user.email;
    this.createdAt = user.createdAt;
    this.updatedAt = user.updatedAt;
  }
}

class CollectionDto {
  constructor(collection) {
    this.id = collection.id;
    this.userId = collection.user_id;
    this.name = collection.name;
    this.description = collection.description;
    this.createdAt = collection.createdAt;
    this.updatedAt = collection.updatedAt;
    this.deletedAt = collection.deletedAt ?? null;
  }
}

class ArticleDto {
  constructor(article) {
    this.id = article.id;
    this.collectionId = article.collectionId || article.collection_id;
    this.title = article.title;
    this.content = article.content;
    this.wordCount = article.wordCount || article.word_count;
    this.attachmentCount = article.attachmentCount || article.attachment_count;
    this.createdAt = article.createdAt;
    this.updatedAt = article.updatedAt;
  }
}

class AttachmentDto {
  constructor(attachment) {
    this.id = attachment.id;
    this.articleId = attachment.articleId || attachment.article_id;
    this.filename = attachment.filename;
    this.size = attachment.size;
    this.mimeType = attachment.mimeType || attachment.mime_type;
    this.storagePath = attachment.storage_path;
    this.uploadedAt = attachment.uploaded_at;
  }
}

class ArticleProcessingJobDto {
  constructor(job) {
    this.id = job.id;
    this.articleId = job.article_id;
    this.status = job.status;
    this.wordCount = job.wordCount || job.word_count;
    this.attachmentCount = job.attachmentCount || job.attachment_count;
    this.errorMessage = job.errorMessage || job.error_message;
    this.createdAt = job.createdAt;
    this.startedAt = job.startedAt;
    this.completedAt = job.completedAt;
    this.updatedAt = job.updatedAt;
  }
}

class RegisterDto {
  constructor({ name, email, password } = {}) {
    this.name = typeof name === "string" ? name.trim() : "";
    this.email = typeof email === "string" ? email.trim().toLowerCase() : "";
    this.password = typeof password === "string" ? password : "";
  }
}

class LoginDto {
  constructor({ email, password } = {}) {
    this.email = typeof email === "string" ? email.trim().toLowerCase() : "";
    this.password = typeof password === "string" ? password : "";
  }
}

class CreateCollectionDto {
  constructor({ name, description } = {}) {
    this.name = typeof name === "string" ? name.trim() : "";
    this.description =
      typeof description === "string" ? description : undefined;
  }
}

class UpdateCollectionDto {
  constructor({ name, description } = {}) {
    this.name = typeof name === "string" ? name.trim() : undefined;
    this.description =
      typeof description === "string" ? description : undefined;
  }
}

class CreateArticleDto {
  constructor({ title, content } = {}) {
    this.title = typeof title === "string" ? title.trim() : "";
    this.content = typeof content === "string" ? content : "";
  }
}

class UpdateArticleDto {
  constructor({ title, content } = {}) {
    this.title = typeof title === "string" ? title.trim() : undefined;
    this.content = typeof content === "string" ? content : undefined;
  }
}

class UploadAttachmentDto {
  constructor({
    articleId,
    collectionId,
    article_id,
    collection_id,
    files,
  } = {}) {
    this.articleId = articleId || article_id;
    this.collectionId = collectionId || collection_id;
    this.files = Array.isArray(files) ? files : [];
  }
}

module.exports = {
  UserDto,
  CollectionDto,
  ArticleDto,
  AttachmentDto,
  ArticleProcessingJobDto,
  RegisterDto,
  LoginDto,
  CreateCollectionDto,
  UpdateCollectionDto,
  CreateArticleDto,
  UpdateArticleDto,
  UploadAttachmentDto,
};
