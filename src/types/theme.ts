export interface Theme {
  bgPrimary: string
  bgSecondary: string
  bgTertiary: string
  textPrimary: string
  textSecondary: string
  textLight: string
  accentColor: string
  accentSecondary: string
  accentTertiary: string
  borderColor: string
  shadow: string
  cardBg: string
  navBg: string
}

declare module 'styled-components' {
  export interface DefaultTheme extends Theme {}
}
