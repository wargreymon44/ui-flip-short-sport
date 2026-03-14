'use client';

import { ReactNode, useRef, useState } from 'react';

type ImageUploadDialogProps = {
  trigger: ReactNode;
};
export default function ImageUploadDialogue({}: ImageUploadDialogProps) {
  const fileInputEl = useRef<HTMLInputElement | null>(null);
  const [file, setFile] = useState<File | null>(null);

  return (
    <div className="w-full">
      <input
        type="file"
        ref={fileInputEl}
        onChange={(e) => {
          console.log(e.target.files);
          if (e.target.files) {
            setFile(e.target.files[0]);
          }
        }}
      />
    </div>
  );
}
