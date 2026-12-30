import type { Creator, Post, Product } from "./types";
export const DEMO_USERNAME = "arifrahman";
export const isDemoUsername = (username: string) => ["demo", DEMO_USERNAME].includes(username.toLowerCase());
const createdAt = "2026-12-30T00:00:00.000Z";
export const demoCreator: Creator = { userId: "demo-arifrahman", username: DEMO_USERNAME, displayName: "Arif Rahman", bio: "I make study notes and videos for Bangladeshi students. This is a demo account.", category: "Teaching", payoutMethod: "bkash", payoutNumber: "", membershipTitle: "Supporter membership", membershipPrice: 300, blocked: false, createdAt };
export const demoProducts: Product[] = [{ id: "demo-product", creatorUsername: DEMO_USERNAME, title: "Exam Notes Pack", description: "Example digital product. Clean PDF notes and practice questions.", price: 200, delivery: "", active: true, createdAt }];
export const demoPosts: Post[] = [
  { id: "demo-post-public", creatorUsername: DEMO_USERNAME, title: "Free study plan", body: "Example public post. Study one chapter daily and revise on Friday.", locked: false, createdAt },
  { id: "demo-post-locked", creatorUsername: DEMO_USERNAME, title: "Members masterclass", body: "Example members-only post preview.", locked: true, createdAt },
];
