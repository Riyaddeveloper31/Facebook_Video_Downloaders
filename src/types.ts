export interface DownloadOption {
  quality: 'HD' | 'SD' | 'Standard';
  url: string;
  size?: string;
  ext: string;
  proxyUrl: string;
}

export interface VideoDetails {
  id: string;
  url: string;
  title: string;
  creator: string;
  thumbnail: string;
  duration: string;
  publishDate?: string;
  downloads: DownloadOption[];
  isSandbox?: boolean;
}

export interface HistoryItem {
  id: string;
  url: string;
  title: string;
  thumbnail: string;
  creator: string;
  duration: string;
  date: string;
  time: string;
  isFavorite: boolean;
}

export interface BatchItem {
  id: string;
  url: string;
  status: 'idle' | 'loading' | 'success' | 'error';
  error?: string;
  result?: VideoDetails;
  selected?: boolean;
}
