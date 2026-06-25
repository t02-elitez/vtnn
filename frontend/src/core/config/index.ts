export const config = {
  apiBaseUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001',
  appName: 'Vật tư nông nghiệp',
  defaultLocale: 'vi',
  supportedLocales: ['vi', 'en'],
} as const;