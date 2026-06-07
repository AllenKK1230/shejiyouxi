export class AssetManager {
  private images: Map<string, HTMLImageElement> = new Map();
  private loading: Promise<void>[] = [];
  
  constructor() {
    // 预加载图像（如果有真实图像的话）
  }
  
  loadImage(key: string, url: string): Promise<void> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        this.images.set(key, img);
        resolve();
      };
      img.onerror = reject;
      img.src = url;
    });
  }
  
  getImage(key: string): HTMLImageElement | null {
    return this.images.get(key) || null;
  }
  
  hasImage(key: string): boolean {
    return this.images.has(key);
  }
}

export const assetManager = new AssetManager();
