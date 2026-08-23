import React, { useRef, useState, type ChangeEvent } from "react";
import { globalAxios } from "../../api/axiosInterceptor";
import axios from "axios";
import { FaPlus } from "react-icons/fa6";
import { uploadFile } from "../../api/fileUploadApi";

export type UploadItem = {
  id: string;
  previewUrl: string;
  serverFileName?: string;
  progress: number;
  isUploading: boolean;
  error?: string;
};

interface FileSelectorProps {
  setUploads: React.Dispatch<React.SetStateAction<UploadItem[]>>;
}

export default function FileSelector({ setUploads }: FileSelectorProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const uploadFiles = async (files: File[]) => {
    if (!files.length) return;

    const freshItems: UploadItem[] = files.map((file, index) => ({
      id: `${file.name}-${file.size}-${file.lastModified}-${Date.now()}-${index}`,
      previewUrl: URL.createObjectURL(file),
      progress: 0,
      isUploading: true,
    }));

    setUploads((prev) => [...prev, ...freshItems]);

    await Promise.all(
      files.map(async (file, index) => {
        const itemId = freshItems[index].id;
        const formData = new FormData();
        formData.append("file", file);

        try {
          /* const res = await globalAxios.post("/files/upload", formData, {
            onUploadProgress: (progressEvent) => {
              const total = progressEvent.total ?? file.size;
              const progress = total ? Math.round((progressEvent.loaded / total) * 100) : 0;
              setUploads((prev) =>
                prev.map((item) => (item.id === itemId ? { ...item, progress: Math.min(progress, 100) } : item)),
              );
            },
          }); */

          const res = await uploadFile(formData, (progressEvent) => {
            const total = progressEvent.total ?? file.size;
            const progress = total ? Math.round((progressEvent.loaded / total) * 100) : 0;
            setUploads((prev) =>
              prev.map((item) => (item.id === itemId ? { ...item, progress: Math.min(progress, 100) } : item)),
            );
          });

          const uploadedName = Array.isArray(res.message) ? res.message[0] : undefined;

          console.log("uploaded files", res.message);

          setUploads((prev) =>
            prev.map((item) =>
              item.id === itemId
                ? {
                    ...item,
                    progress: 100,
                    isUploading: false,
                    serverFileName: uploadedName.fileName,
                  }
                : item,
            ),
          );
        } catch (err) {
          setUploads((prev) =>
            prev.map((item) =>
              item.id === itemId
                ? {
                    ...item,
                    isUploading: false,
                    error: axios.isAxiosError(err) ? err.response?.data?.message || err.message : "Upload failed",
                  }
                : item,
            ),
          );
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
      <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" multiple accept="image/*" />
    </div>
  );
}
