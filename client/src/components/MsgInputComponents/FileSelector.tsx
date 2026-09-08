import React, { useRef, useState, type ChangeEvent } from "react";
import { FaPlus } from "react-icons/fa6";
import { getGetSignUrl, getPutSignUrl, uploadFile } from "../../api/fileUploadApi";
import toast from "react-hot-toast";

export type UploadItem = {
  id: string;
  previewUrl: string;
  // serverFileName?: string;
  progress: number;
  isUploading: boolean;
  // error?: string;
};

interface FileSelectorProps {
  setUploads: React.Dispatch<React.SetStateAction<UploadItem[]>>;
}

export default function FileSelector({ setUploads }: FileSelectorProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const uploadFiles = async (files: File[]) => {
    if (!files.length) return;

    const toUploadFiles: UploadItem[] = files.map((file, index) => ({
      // id: `${file.name}-${file.size}-${file.lastModified}-${Date.now()}-${index}`,
      id: `${file.name}-${crypto.randomUUID()}`,
      previewUrl: "",
      progress: 0,
      isUploading: true,
    }));

    setUploads((prev) => [...prev, ...toUploadFiles]);

    await Promise.all(
      files.map(async (file, index) => {
        const fileId = toUploadFiles[index].id;

        /* const putUrlRes = await getPutSignUrl(file.name, file.type);
        if (!putUrlRes.success) {
          setUploads((prev) => prev.filter((item) => item.id !== fileId));
          return;
        } */

        /*  const formData = new FormData();
        formData.append("file", file); */

        const res = await uploadFile(file, fileId, (progressEvent) => {
          const total = progressEvent.total ?? file.size;
          const progress = total ? Math.round((progressEvent.loaded / total) * 100) : 0;
          setUploads((prev) =>
            prev.map((item) => (item.id === fileId ? { ...item, progress: Math.min(progress, 100) } : item)),
          );
        });

        if (res.success) {
          // const uploadedName = Array.isArray(res.message) ? res.message[0] : undefined;

          const uloadedFileUrlRes = await getGetSignUrl(fileId);
          if (!uloadedFileUrlRes.success) {
            toast.error(uloadedFileUrlRes.message);
            setUploads((prev) => prev.filter((item) => item.id !== fileId));
            return;
          }

          console.log("uploaded files", uloadedFileUrlRes.message);

          setUploads((prev) =>
            prev.map((item) =>
              item.id === fileId
                ? {
                    ...item,
                    progress: 100,
                    isUploading: false,
                    previewUrl: uloadedFileUrlRes.message,
                  }
                : item,
            ),
          );
        } else {
          toast.error(res.message);
          setUploads((prev) => prev.filter((item) => item.id !== fileId));
        }
      }),
    );
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files;
    const newFiles = Array.from(selectedFiles || []);
    await uploadFiles(newFiles);

    // Allow selecting the same file again.
    e.target.value = "";
  };

  const handlePaste = async (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const files = e.clipboardData.files;
    const pastedFiles = Array.from(files || []).filter((file) => file.type.startsWith("image/"));

    await uploadFiles(pastedFiles);
  };

  return (
    <div className="init-button flex items-center gap-4 p-2 rounded-xl bg-primary hover:scale-105">
      <button onClick={() => fileInputRef.current?.click()} className="" title="Upload image" type="button">
        <FaPlus className="text-primary" />
      </button>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        multiple
        accept="image/*,application/pdf,video/*"
      />
    </div>
  );
}
