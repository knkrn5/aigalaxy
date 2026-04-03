//@ts-nocheck
import axios from 'axios';
import { useEffect, useRef, useState, type ChangeEvent } from 'react';

interface AskaiProps {
  apiUrl: string;
  answer: string;
  onSetAnswer: (value: string | ((prev: string) => string)) => void;
  reasoning: string;
  onSetReasoning: (value: string | ((prev: string) => string)) => void;
}

export default function Askai({ apiUrl, answer, reasoning, onSetAnswer, onSetReasoning }: AskaiProps) {
  type UploadItem = {
    id: string;
    previewUrl: string;
    serverFileName?: string;
    progress: number;
    isUploading: boolean;
    error?: string;
  };

  const [uploads, setUploads] = useState<UploadItem[]>([]);
  const [inputValue, setInputValue] = useState<string>('Summarize media');
  const [model, setModel] = useState(
    '{"model": "mistralai/mistral-small-3.1-24b-instruct-2503", "provider": "nvidia"}'
  );
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      uploads.forEach((item) => URL.revokeObjectURL(item.previewUrl));
    };
  }, [uploads]);

  const uploadFiles = async (files: File[]) => {
    if (!files.length) return;

    const freshItems: UploadItem[] = files.map((file, index) => ({
      id: `${file.name}-${file.size}-${file.lastModified}-${Date.now()}-${index}`,
      previewUrl: URL.createObjectURL(file),
      progress: 0,
      isUploading: true
    }));

    setUploads((prev) => [...prev, ...freshItems]);

    await Promise.all(
      files.map(async (file, index) => {
        const itemId = freshItems[index].id;
        const formData = new FormData();
        formData.append('file', file);

        try {
          const res = await axios.post(`${apiUrl}/files/upload`, formData, {
            onUploadProgress: (progressEvent) => {
              const total = progressEvent.total ?? file.size;
              const progress = total ? Math.round((progressEvent.loaded / total) * 100) : 0;
              setUploads((prev) =>
                prev.map((item) => (item.id === itemId ? { ...item, progress: Math.min(progress, 100) } : item))
              );
            }
          });

          const uploadedName = Array.isArray(res.data?.message) ? res.data.message[0] : undefined;

          setUploads((prev) =>
            prev.map((item) =>
              item.id === itemId
                ? {
                    ...item,
                    progress: 100,
                    isUploading: false,
                    serverFileName: uploadedName
                  }
                : item
            )
          );
        } catch (err) {
          setUploads((prev) =>
            prev.map((item) =>
              item.id === itemId
                ? {
                    ...item,
                    isUploading: false,
                    error: axios.isAxiosError(err) ? err.response?.data?.message || err.message : 'Upload failed'
                  }
                : item
            )
          );
        }
      })
    );
  };

  const handleAsk = async () => {
    // e.preventDefault();
    onSetAnswer('');
    onSetReasoning('');

    const formData = new FormData();

    if (!inputValue.trim()) {
      console.error('Question is required');
      return;
    }

    formData.append('question', inputValue);
    formData.append('model', model);

    const uploadedFileNames = uploads
      .map((item) => item.serverFileName)
      .filter((name): name is string => Boolean(name));

    formData.append('fileNames', JSON.stringify(uploadedFileNames));

    try {
      const res = await fetch(`${apiUrl}/ai/askai`, {
        method: 'POST',
        // headers: { "Content-Type": "application/json" },
        body: formData
      });

      // const reader = res.body?.getReader();
      // const decoder = new TextDecoder();

      // if (reader) {
      //     while (true) {
      //         const { done, value } = await reader.read();
      //         if (done) break;
      //         onSetAnswer((prev) => prev + decoder.decode(value));
      //     }
      // }

      const reader = res.body?.getReader();
      const decoder = new TextDecoder();

      if (!reader) {
        throw new Error('No response stream available');
      }

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const text = decoder.decode(value, { stream: true });
        const chunkarr = text.split('\n\n');
        for (const chunkText of chunkarr) {
          if (chunkText.startsWith('REASONING: ')) {
            onSetReasoning((prev) => prev + chunkText.replace('REASONING: ', ''));
          } else if (chunkText.startsWith('CONTENT: ')) {
            onSetAnswer((prev) => prev + chunkText.replace('CONTENT: ', ''));
          }
        }
      }
    } catch (err) {
      console.error('Ask error:', err);
    }
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files;
    const newFiles = Array.from(selectedFiles || []);
    await uploadFiles(newFiles);

    // Allow selecting the same file again.
    e.target.value = '';
  };

  const handlePaste = async (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const files = e.clipboardData.files;
    const pastedFiles = Array.from(files || []).filter((file) => file.type.startsWith('image/'));

    await uploadFiles(pastedFiles);
  };

  const removeImage = (index: number) => {
    setUploads((prev) => {
      const target = prev[index];
      if (target) {
        URL.revokeObjectURL(target.previewUrl);
      }
      return prev.filter((_, i) => i !== index);
    });
  };

  return (
    <div className="bg-amber-200 w-full">
      {/* images */}
      <div className="flex flex-nowrap gap-2 mb-2 overflow-x-auto pb-2 scrollbar-none">
        {uploads.map((item, index) => (
          <div key={index} className="relative group ">
            <img
              src={item.isUploading || !item.serverFileName ? item.previewUrl : `${apiUrl}/files/${item.serverFileName}`}
              alt="Preview"
              className="relative rounded shadow-lg w-20 h-20 object-cover"
            />
            <button
              className="absolute top-0 right-0 bg-red-500 rounded-full px-1 hidden group-hover:block cursor-pointer"
              onClick={() => removeImage(index)}
            >
              ×
            </button>
            {(item.isUploading || item.error) && (
              <div className="absolute inset-0 bg-black/50 rounded flex items-center justify-center p-1">
                {item.error ? (
                  <span className="text-[10px] text-red-200 text-center">Failed</span>
                ) : (
                  <progress className="w-14" max={100} value={item.progress} />
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="flex flex-col  gap-4 border border-black p-4 rounded-2xl mb-6">
        <input
          type="text"
          placeholder="How can I help you today?"
          className="bg-transparent border-none outline-none text-lg w-full placeholder-gray-500"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onPaste={handlePaste}
        />

        <div className="flex items-center justify-between text-gray-400 text-sm">
          <div className="flex items-center gap-4">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="hover:text-white transition-colors text-2xl font-light cursor-pointer"
              title="Upload image"
            >
              +
            </button>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden"
              multiple
              accept="image/*"
            />
          </div>

          <div className="flex items-center gap-3">
            <select
              title="select img model"
              value={model}
              onChange={(e) => {
                setModel(e.target.value);
                console.log('iamge testing');
              }}
              className="border p-2 rounded inline-block mx-2"
            >
              <option value='{"model": "google/gemma-3n-e4b-it", "provider": "nvidia"}'>gemma</option>
              <option value='{"model": "nvidia/llama-3.1-nemotron-nano-vl-8b-v1", "provider": "nvidia"}'>nvidia</option>
              <option value='{"model": "nvidia/nemotron-nano-12b-v2-vl", "provider": "nvidia"}'>nemo-12b</option>
              <option value='{"model": "mistralai/mistral-small-3.1-24b-instruct-2503", "provider": "nvidia"}'>
                mistralai
              </option>
              <option value='{"model": "microsoft/phi-4-multimodal-instruct", "provider": "nvidia"}'>phi</option>
              <option value='{"model": "meta/llama-4-maverick-17b-128e-instruct", "provider": "nvidia"}'>llama</option>
              <option value='{"model": "moonshotai/Kimi-K2.5:fastest", "provider": "hf"}'>kimi-2</option>
              <option value='{"model": "openai/gpt-oss-120b:fastest", "provider": "hf"}'>hf model</option>
              <option value='{"model": "google/gemma-3-4b-it:free", "provider": "or"}'>or gemma</option>
              <option value='{"model": "arcee-ai/trinity-large-preview:free", "provider": "or"}'>or trinity</option>
              <option value='{"model": "nvidia/nemotron-nano-12b-v2-vl:free", "provider": "or"}'>or model</option>
            </select>
            <button
              className="bg-[#3d3d3d] p-1.5 rounded-lg hover:bg-gray-600 transition-colors flex items-center justify-center cursor-pointer"
              aria-label="Send"
              onClick={handleAsk}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M7 11l5-5 5 5" />
                <path d="M12 18V6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      {/* </div> */}

      {/* Reasoning */}
      {reasoning && <div className="p-4 bg-yellow-100 rounded whitespace-pre-wrap mb-4">{reasoning}</div>}

      {/* Answer */}
      {answer && <div className="p-4 bg-gray-100 rounded whitespace-pre-wrap">{answer}</div>}
    </div>
  );
}
