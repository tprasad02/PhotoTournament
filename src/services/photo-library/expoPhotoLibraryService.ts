import {
  AssetField,
  MediaType,
  Query,
  requestPermissionsAsync,
} from 'expo-media-library';

import type { LocalPhoto, PhotoLibraryService, PhotoPermission } from './types';

function mapPermission(status: string, accessPrivileges?: string): PhotoPermission {
  if (status !== 'granted') return 'denied';
  return accessPrivileges === 'limited' ? 'limited' : 'granted';
}

export const expoPhotoLibraryService: PhotoLibraryService = {
  async requestReadPermission() {
    const permission = await requestPermissionsAsync(false, ['photo']);
    return mapPermission(permission.status, permission.accessPrivileges);
  },

  async listRecentPhotos(limit) {
    const assets = await new Query()
      .eq(AssetField.MEDIA_TYPE, MediaType.IMAGE)
      .orderBy({ key: AssetField.CREATION_TIME, ascending: false })
      .limit(limit)
      .exe();

    return Promise.all(
      assets.map<Promise<LocalPhoto>>(async (asset) => ({
        id: asset.id,
        uri: await asset.getUri(),
        width: await asset.getWidth(),
        height: await asset.getHeight(),
        createdAt: await asset.getCreationTime(),
      })),
    );
  },
};
