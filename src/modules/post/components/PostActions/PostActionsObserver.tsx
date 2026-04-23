import { usePost } from "@/modules/post/hooks/usePost";
import { useStores } from "@/modules/shared/store/store.context";
import { observer } from "mobx-react-lite";
import { useCallback } from "react";
import PostActions from "./PostActions";

type Props = {
  id: string;
  onPressComments?: () => void;
};

const PostActionsObserver = observer(function PostActionsObserver({
  id,
  onPressComments,
}: Props) {
  const post = usePost(id);
  const { posts } = useStores();

  const onPressLike = useCallback(() => {
    void posts.toggleLike(id);
  }, [posts, id]);

  if (!post) return null;

  return (
    <PostActions
      likesCount={post.likesCount}
      commentsCount={post.commentsCount}
      isLiked={post.isLiked}
      onPressLike={onPressLike}
      onPressComments={onPressComments}
    />
  );
});

export default PostActionsObserver;
