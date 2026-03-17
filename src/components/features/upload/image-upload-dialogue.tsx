'use client';

import { Button } from '@/components/ui/button';
import { useRef, useState } from 'react';

export default function ImageUploadDialogue() {
  const fileInputEl = useRef<HTMLInputElement | null>(null);
  const [file, setFile] = useState<File | null>(null);

  return (
    <div className="justify-center min-h-screen">
      <Button className="rounded-b-md  bg-silver-200 justify-center text-black h-30">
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
