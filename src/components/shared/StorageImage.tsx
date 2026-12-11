import type { ImgHTMLAttributes } from "react";
import { resolveStorageUrl } from "@/lib/storage-url";

type StorageImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & {
  src: string | null | undefined;
};

export function StorageImage({ src, ...props }: StorageImageProps) {
  return <img {...props} src={resolveStorageUrl(src)} />;
}
