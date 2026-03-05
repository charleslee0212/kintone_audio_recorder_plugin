import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from '@/components/ui/item';
import { getFileUrl } from '@/lib/utils';
import { KintoneRecordField } from '@kintone/rest-api-client';
import { IconPlayerPlayFilled } from '@tabler/icons-react';
import { FileVolume } from 'lucide-react';
import { useEffect, useState } from 'react';
import Loading from './loading';
import { Spinner } from '@/components/ui/spinner';

interface PlayButtonProps {
  files: KintoneRecordField.File;
}

const audioExtensions = ['.mp3', '.wav', '.ogg', '.webm', '.mp4', '.m4a'];

const PlayButton = ({ files }: PlayButtonProps) => {
  const audioFiles = files.value.filter((file) =>
    audioExtensions.some((ext) => file.name.toLowerCase().endsWith(ext)),
  );
  const [audioUrls, setAudioUrls] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState<boolean>(false);
  const [open, setOpen] = useState<boolean>(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Button
        onClick={async () => {
          if (Object.keys(audioUrls).length === 0) {
            setLoading(true);

            const entries = await Promise.all(
              audioFiles.map(async (file) => [
                file.fileKey,
                await getFileUrl(file.fileKey, file.contentType),
              ]),
            );

            setAudioUrls(Object.fromEntries(entries));
            setLoading(false);
          }
          setOpen(true);
        }}
      >
        {loading ? <Spinner /> : <IconPlayerPlayFilled />}
      </Button>
      <DialogContent className="flex flex-col gap-0.5">
        <DialogHeader>
          <DialogTitle>Audio Files</DialogTitle>
          <DialogDescription>
            Listen to the recorded audio files below.
          </DialogDescription>
        </DialogHeader>
        <div className="flex w-full max-w-md flex-col gap-4">
          {audioFiles.map((file) => {
            return (
              <Item variant="muted" key={file.fileKey}>
                <ItemMedia variant="icon">
                  <FileVolume />
                </ItemMedia>
                <ItemContent>
                  <ItemTitle>{file.name}</ItemTitle>
                  <ItemDescription>
                    <audio controls src={audioUrls[file.fileKey]} />
                  </ItemDescription>
                </ItemContent>
              </Item>
            );
          })}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PlayButton;
