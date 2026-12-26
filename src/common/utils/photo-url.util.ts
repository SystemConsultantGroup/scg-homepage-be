export class PhotoUrlUtil {
  static toMinioUrl(key: string) {
    if (!key) {
      return null;
    }
    if (process.env.PHOTO_PUBLIC_URL) {
      return `${process.env.PHOTO_PUBLIC_URL.replace(/\/$/, "")}/${key}`;
    }
    if (process.env.MINIO_END_POINT && process.env.MINIO_BUCKET_NAME) {
      return `https://${process.env.MINIO_END_POINT}/${process.env.MINIO_BUCKET_NAME}/${key}`;
    }
    return null;
  }
}
