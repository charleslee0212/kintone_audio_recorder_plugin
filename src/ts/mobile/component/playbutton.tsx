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
import { Spinner } from '@/components/ui/spinner';
import { getFileUrl } from '@/lib/utils';
import { KintoneRecordField } from '@kintone/rest-api-client';
import { IconPlayerPlayFilled } from '@tabler/icons-react';
import { FileVolume } from 'lucide-react';
import { useEffect, useState } from 'react';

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
        className="h-18 w-18"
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
        {loading ? (
          <Spinner className="size-8" />
        ) : (
          <IconPlayerPlayFilled className="size-8" />
        )}
      </Button>
      <DialogContent className="flex max-w-[90vw] flex-col gap-0.5">
        <DialogHeader>
          <DialogTitle>Audio Files</DialogTitle>
          <DialogDescription>
            Listen to the recorded audio files below.
          </DialogDescription>
        </DialogHeader>
        <div className="flex w-full max-w-full flex-col gap-4">
          {audioFiles.map((file) => {
            return (
              <Item variant="muted" key={file.fileKey}>
                <ItemMedia variant="icon">
                  <FileVolume />
                </ItemMedia>
                <ItemContent>
                  <ItemTitle>{file.name}</ItemTitle>
                  <ItemDescription>
                    <audio
                      className="w-full max-w-full"
                      controls
                      src={audioUrls[file.fileKey]}
                    />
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
