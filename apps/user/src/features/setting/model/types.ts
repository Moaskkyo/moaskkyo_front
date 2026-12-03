export interface BirthdaySettingResponse {
  birthdayPublic: boolean;
}

export interface MainImageResponse {
  imageUrl: string;
  isDefault: boolean;
}

export interface UpdateBirthdaySettingRequest {
  birthdayPublic: boolean;
}
