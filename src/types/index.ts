export interface BuilderProfile {
  fullName: string;
  role: string;
  stack: string;
  focus?: string;
  city?: string;
  country?: string;
  xHandle?: string;
  github?: string;
  linkedin?: string;
  photoUrl?: string;
}

export interface GeneratedPassport {
  profile: BuilderProfile;
  builderClass: BuilderClass;
  builderRank: BuilderRank;
  passportId: string;
  techBadge: string;
}

export interface BuilderClass {
  name: string;
  subtitle: string;
  emoji: string;
}

export interface BuilderRank {
  emoji: string;
  name: string;
  tier: number;
}
