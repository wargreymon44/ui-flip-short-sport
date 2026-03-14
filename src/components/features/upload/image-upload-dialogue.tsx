'use client';

import { Button } from '@/components/ui/button';
import { useRef, useState } from 'react';

export default function ImageUploadDialogue() {
  const fileInputEl = useRef<HTMLInputElement | null>(null);
  const [file, setFile] = useState<File | null>(null);

  return (
    <div className="flex  justify-center">
      <Button className="rounded-lg flex-col bg-amber-300 text-black min-h-screen max-w-20 max-h-30">
        <input
          type="file"
          ref={fileInputEl}
          onChange={(e) => {
            if (e.target.files) {
              setFile(e.target.files[0]);
            }
          }}
        />
      </Button>
    </div>
  );
}
