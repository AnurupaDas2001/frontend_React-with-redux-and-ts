export interface Review {
  _id: string;
  rating: number;
  comment: string;
  user: {
    _id?: string;
    name: string;
  };
  course: string;
  createdAt?: string;
  updatedAt?: string;
}
export interface ReviewState {
  reviews: Review[];
  loading: boolean;
  error: string | null;
}