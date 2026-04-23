import { PostsStore } from "@/modules/post/store";
import "./mobx.config";
import { UiStore } from "./ui.store";

export class RootStore {
  ui = new UiStore();
  posts = new PostsStore();
}

export const rootStore = new RootStore();
