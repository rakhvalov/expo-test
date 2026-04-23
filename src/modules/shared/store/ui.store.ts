import { action, makeObservable, observable } from "mobx";

export type FeedFilter = "all" | "free" | "paid";

export class UiStore {
  isRefreshing = false;
  feedFilter: FeedFilter = "all";

  constructor() {
    makeObservable(this, {
      isRefreshing: observable,
      feedFilter: observable,
      setRefreshing: action,
      setFeedFilter: action,
    });
  }

  setRefreshing(value: boolean) {
    this.isRefreshing = value;
  }

  setFeedFilter(value: FeedFilter) {
    this.feedFilter = value;
  }
}
