export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export interface Review {
  id: number;
  text: string;
  author: string;
  role: string;
  rating: number;
}