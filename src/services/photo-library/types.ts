export type PhotoPermission = 'granted' | 'limited' | 'denied';

export type LocalPhoto = {
  id: string;
  uri: string;
  width: number;
  height: number;
  createdAt: number | null;
};

export interface PhotoLibraryService {
  requestReadPermission(): Promise<PhotoPermission>;
  listRecentPhotos(limit: number): Promise<LocalPhoto[]>;
}
