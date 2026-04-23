import type { Author, Post, PostTier } from "@/modules/post/types/post.types";
import { action, makeObservable, observable } from "mobx";

export class ObservablePost {
  readonly id: string;
  readonly author: Author;
  readonly title: string;
  readonly body: string;
  readonly preview: string;
  readonly coverUrl?: string | null;
  readonly tier: PostTier;
  readonly createdAt: string;

  likesCount: number;
  commentsCount: number;
  isLiked: boolean;

  constructor(post: Post) {
    this.id = post.id;
    this.author = post.author;
    this.title = post.title;
    this.body = post.body;
    this.preview = post.preview;
    this.coverUrl = post.coverUrl;
    this.tier = post.tier;
    this.createdAt = post.createdAt;

    this.likesCount = post.likesCount;
    this.commentsCount = post.commentsCount;
    this.isLiked = post.isLiked;

    makeObservable(this, {
      likesCount: observable,
      commentsCount: observable,
      isLiked: observable,
      patch: action,
    });
  }

  patch(next: Partial<Pick<Post, "likesCount" | "commentsCount" | "isLiked">>) {
    if (next.likesCount !== undefined && this.likesCount !== next.likesCount) {
      this.likesCount = next.likesCount;
    }
    if (
      next.commentsCount !== undefined &&
      this.commentsCount !== next.commentsCount
    ) {
      this.commentsCount = next.commentsCount;
    }
    if (next.isLiked !== undefined && this.isLiked !== next.isLiked) {
      this.isLiked = next.isLiked;
    }
  }
}
