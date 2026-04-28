import { create } from "zustand";

type AuthState = {
  isAdmin: boolean;
  setAdmin: (val: boolean) => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  isAdmin: false,
  setAdmin: (val) => set({ isAdmin: val }),
}));
// type AllPostType = {
//   post: Array ,
//   setPost : (val: )
// }
// export const allBlogPostDataStore = create((set) => {
//   post,
//   setPost : (val) => set({post:val})
// })