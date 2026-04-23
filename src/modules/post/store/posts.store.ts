import { togglePostLike } from "@/modules/post/api/post.api";
import { ObservablePost } from "@/modules/post/store/ObservablePost";
import type { Post } from "@/modules/post/types/post.types";
import { action, makeObservable, observable, runInAction } from "mobx";

export class PostsStore {
  byId = observable.map<string, ObservablePost>({}, { deep: false });

  constructor() {
    makeObservable(this, {
      hydrate: action,
      applyLike: action,
      incrementComments: action,
    });
  }

  get(id: string): ObservablePost | undefined {
    return this.byId.get(id);
  }

  hydrate(posts: Post[]) {
    for (const p of posts) {
      const existing = this.byId.get(p.id);
      if (existing) {
        existing.patch(p);
      } else {
        this.byId.set(p.id, new ObservablePost(p));
      }
    }
  }

  applyLike(id: string, likesCount: number, isLiked?: boolean) {
    const post = this.byId.get(id);
    if (!post) return;
    post.patch({ likesCount, isLiked });
  }

  incrementComments(id: string, delta = 1) {
    const post = this.byId.get(id);
    if (!post) return;
    post.patch({ commentsCount: post.commentsCount + delta });
  }

  async toggleLike(id: string): Promise<void> {
    const post = this.byId.get(id);
    if (!post) return;

    const prevLiked = post.isLiked;
    const prevCount = post.likesCount;
    const nextLiked = !prevLiked;
    const nextCount = prevCount + (prevLiked ? -1 : 1);

    runInAction(() => {
      post.patch({ isLiked: nextLiked, likesCount: nextCount });
    });

    try {
      const result = await togglePostLike(id);
      runInAction(() => {
        post.patch(result);
      });
    } catch (err) {
      runInAction(() => {
        post.patch({ isLiked: prevLiked, likesCount: prevCount });
      });
      throw err;
    }
  }
}
