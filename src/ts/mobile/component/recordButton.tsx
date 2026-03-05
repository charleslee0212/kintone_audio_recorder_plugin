import { Button } from '@/components/ui/button';
import { setFile, uploadFile } from '@/lib/utils';
import { IconMicrophone, IconMicrophoneOff } from '@tabler/icons-react';
import { useRef, useState } from 'react';
import Loading from './loading';

interface RecordButtonProps {
  attachment: string;
}

const RecordButton = ({ attachment }: RecordButtonProps) => {
  const [recording, setRecording] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const mediaRecorder = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);

  return (
    <>
      <Button
        className="h-18 w-18"
        variant={recording ? 'destructive' : 'default'}
        onClick={async () => {
          if (!mediaRecorder.current) {
            const stream = await navigator.mediaDevices.getUserMedia({
              audio: true,
            });
            mediaRecorder.current = new MediaRecorder(stream);

            mediaRecorder.current.ondataavailable = (e) => {
              chunks.current.push(e.data);
            };
            mediaRecorder.current.onstop = async () => {
              setLoading(true);
              mediaRecorder.current?.stream
                .getTracks()
                .forEach((track) => track.stop());
              mediaRecorder.current = null;
              const mimeType = MediaRecorder.isTypeSupported(
                'audio/webm;codecs=opus',
              )
                ? 'audio/webm;codecs=opus'
                : MediaRecorder.isTypeSupported('audio/mp4')
                  ? 'audio/mp4'
                  : 'audio/ogg;codecs=opus';
              const blob = new Blob(chunks.current, {
                type: mimeType,
              });
              chunks.current = [];

              const filekey = await uploadFile(blob, mimeType);

              await setFile(filekey, attachment);
              setLoading(false);

              location.reload();
            };
          }

          if (mediaRecorder.current.state === 'recording') {
            setRecording(false);
            mediaRecorder.current.stop();
          } else {
            setRecording(true);
            mediaRecorder.current.start();
          }
        }}
      >
        {recording ? (
          <IconMicrophoneOff className="size-8" />
        ) : (
          <IconMicrophone className="size-8" />
        )}
      </Button>
      <Loading loading={loading} title="Uploading audio…" />
    </>
  );
};

export default RecordButton;
