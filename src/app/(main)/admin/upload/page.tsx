import ImageUploadDialogue from '@/components/features/upload/image-upload-dialogue';
import { Button } from '@/components/ui/button';
import { Camera } from 'lucide-react';

export default function page() {
  return (
    <div>
      <ImageUploadDialogue
        trigger={
          <Button>
            <Camera />
            เลือกรูปภาพ
          </Button>
        }
      />
    </div>
  );
}
