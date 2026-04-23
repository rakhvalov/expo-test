import { apiClient } from "@/modules/shared/api/client";

export type LikeResult = {
  isLiked: boolean;
  likesCount: number;
};

export async function togglePostLike(id: string): Promise<LikeResult> {
  const { data } = await apiClient.post<LikeResult>(`/posts/${id}/like`);
  return data;
}
