// Erişilebilirlik için tasarım sabitleri
export const COLORS = {
  primary: '#4A90E2',
  secondary: '#27AE60',
  danger: '#E74C3C',
  warning: '#F39C12',
  text: {
    primary: '#2C3E50',
    secondary: '#7F8C8D',
    light: '#95A5A6',
    white: '#FFFFFF',
  },
  background: {
    primary: '#F5F7FA',
    card: '#FFFFFF',
    overlay: 'rgba(0, 0, 0, 0.7)',
    warning: '#FFF3CD',
  },
  border: {
    light: '#ECF0F1',
    warning: '#FFC107',
  }
};

// Yaşlı kullanıcılar için büyütülmüş font boyutları
export const FONT_SIZES = {
  extraLarge: 32,
  large: 28,
  title: 24,
  subtitle: 20,
  body: 18,
  small: 16,
  extraSmall: 14,
};

// Dokunma alanları için minimum boyutlar (erişilebilirlik)
export const TOUCH_TARGETS = {
  minimum: 44, // iOS Human Interface Guidelines
  button: 60,  // Yaşlı kullanıcılar için daha büyük
};

// Boşluklar
export const SPACING = {
  xs: 5,
  sm: 10,
  md: 15,
  lg: 20,
  xl: 25,
  xxl: 40,
};

// Border radius
export const BORDER_RADIUS = {
  small: 8,
  medium: 12,
  large: 15,
  circle: 1000,
};

// Gölge efektleri
export const SHADOWS = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 3,
  },
};
