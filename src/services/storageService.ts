import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { storage, isFirebaseConfigured } from './firebase';

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Failed to read file locally'));
    reader.readAsDataURL(file);
  });
}

export async function uploadPortfolioMedia(
  file: File,
  folder: 'projects' | 'videos' | 'logos' | 'resumes' | 'profile',
  maxLocalMb = 4
): Promise<{ url: string; viaFirebaseStorage: boolean }> {
  if (isFirebaseConfigured && storage) {
    try {
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
      const storageRef = ref(storage, `portfolio/${folder}/${Date.now()}_${safeName}`);
      const snap = await uploadBytes(storageRef, file, {
        contentType: file.type || undefined,
      });
      const url = await getDownloadURL(snap.ref);
      return { url, viaFirebaseStorage: true };
    } catch (err) {
      console.warn('Firebase Storage upload fallback to local DataURL:', err);
    }
  }

  if (file.size > maxLocalMb * 1024 * 1024) {
    throw new Error(
      `File exceeds ${maxLocalMb}MB local fallback limit. Ensure Firebase Storage is enabled in your Firebase Console.`
    );
  }

  const dataUrl = await fileToDataUrl(file);
  return { url: dataUrl, viaFirebaseStorage: false };
}
