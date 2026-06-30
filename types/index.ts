export type Gender = "female" | "male";

export type AvatarDirection = "front" | "back" | "left" | "right";

export type AvatarOptions = {
  gender: Gender;
  skin: "light" | "medium" | "tan" | "dark";
  hairStyle: string;
  hairColor: string;
  top: string;
  bottom: string;
  shoes: string;
  accessory: string;
};

export type UserProfile = {
  anonymousUserId: string;
  nickname: string;
  avatar: AvatarOptions;
};

export type PlayerState = {
  userId: string;
  nickname: string;
  avatar: AvatarOptions;
  x: number;
  y: number;
  direction: AvatarDirection;
  updatedAt: number;
};

export type ChatMessage = {
  id: string;
  fromUserId: string;
  fromNickname: string;
  text: string;
  createdAt: number;
};

export type SnackSuggestion = {
  id: string;
  snackName: string;
  photoUrl: string;
  reason: string;
  likes: number;
  createdAt: string;
};
