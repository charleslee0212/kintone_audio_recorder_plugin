import { KintoneRestAPIClient } from '@kintone/rest-api-client';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

const client = new KintoneRestAPIClient();

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const getFields = async () => {
  const { properties } = await client.app.getFormFields({
    app: kintone.app.getId() as number,
    preview: true,
  });

  return properties;
};

export const getLayout = async () => {
  const { layout } = await client.app.getFormLayout({
    app: kintone.app.getId() as number,
    preview: true,
  });

  return layout;
};

export const uploadFile = async (data: Blob, mimeType: string) => {
  const ext = mimeType.includes('webm')
    ? 'webm'
    : mimeType.includes('mp4')
      ? 'mp4'
      : 'ogg';
  const { fileKey } = await client.file.uploadFile({
    file: {
      name: `audio_recording_${new Date().toISOString()}.${ext}`,
      data: data,
    },
  });

  return fileKey;
};

export const getFileUrl = async (filekey: string, mimeType: string) => {
  const data = await client.file.downloadFile({
    fileKey: filekey,
  });

  const blob = new Blob([data], {
    type: mimeType,
  });

  return window.URL.createObjectURL(blob);
};

export const setFile = async (filekey: string, field: string) => {
  const { record } =
    kintone.app.record.get() || kintone.mobile.app.record.get();
  await client.record.updateRecord({
    app: (kintone.app.getId() || kintone.mobile.app.getId()) as number,
    id: (kintone.app.record.getId() ||
      kintone.mobile.app.record.getId()) as number,
    record: {
      [field]: { value: [...record[field].value, { fileKey: filekey }] },
    },
  });
};

export const defaultButton = 'Header Menu Space [DEFAULT]';
