// QR Code Studio - Default Configuration Values

// Basic Settings
export const DEFAULT_INITIAL_DATA = "WELCOME TO QR Code Studio";
export const DEFAULT_LOGO_URL = "https://res.cloudinary.com/dnbtptnhj/image/upload/v1762435419/bjcaguzjknzsnmcul0ic.jpg";

// Advanced QR Generator Defaults
export const ADVANCED_QR_DEFAULTS = {
  // Basic Settings
  data: "WELCOME TO QR Code Studio",
  width: 500,
  height: 500,
  margin: 70,
  
  // Logo Settings
  image: "https://res.cloudinary.com/dnbtptnhj/image/upload/v1762435419/bjcaguzjknzsnmcul0ic.jpg",
  imageSize: 0.4,
  imageMargin: 10,
  enableLogo: true,
  hideBackgroundDots: false,
  
  // Colors
  dotsColor: "#6895F4",
  backgroundColor: "#1a1a40",
  
  // Text Settings
  topText: "Unified Assessment Platform",
  bottomText: "AI-Powered Assessments",
  fontSize: 30,
  
  // Style Settings
  cornerType: "extra-rounded",
  dotType: "dots",
  shape: "circle",
  errorCorrectionLevel: "H",
  
  // Border Settings
  borderThickness: 60,
  borderInnerThickness: 10,
  borderOuterThickness: 10,
};

// Simple QR Generator Defaults
export const SIMPLE_QR_DEFAULTS = {
  // Basic Settings
  data: "WELCOME TO QR Code Studio",
  width: 400,
  height: 400,
  
  // Logo Settings
  logoUrl: "https://res.cloudinary.com/dnbtptnhj/image/upload/v1762435419/bjcaguzjknzsnmcul0ic.jpg",
  logoMargin: 5,
  enableLogo: true,
  
  // Colors & Gradient
  dotsColor: "#000000",
  backgroundColor: "#ffffff",
  useGradient: true,
  gradientType: "radial",
  gradientRotation: 0,
  gradientColor1: "#000000",
  gradientColor2: "#4b5563",
  
  // Style Settings
  dotType: "rounded",
  cornerSquareType: "extra-rounded",
  cornerSquareColor: "#000000",
  cornerDotColor: "#1a1a1a",
};

// UI Labels with Default Values
export const UI_LABELS = {
  // Basic Settings
  DATA_URL: `Data/URL (Default: "${DEFAULT_INITIAL_DATA}")`,
  WIDTH: `Width (Default: ${ADVANCED_QR_DEFAULTS.width}px)`,
  HEIGHT: `Height (Default: ${ADVANCED_QR_DEFAULTS.height}px)`,
  MARGIN: `Margin (Default: ${ADVANCED_QR_DEFAULTS.margin}px)`,
  
  // Logo Settings
  LOGO_SIZE: `Logo Size (Default: ${Math.round(ADVANCED_QR_DEFAULTS.imageSize * 100)}%)`,
  LOGO_MARGIN: `Logo Margin (Default: ${ADVANCED_QR_DEFAULTS.imageMargin}px)`,
  
  // Colors
  DOTS_COLOR: `Dots Color (Default: ${ADVANCED_QR_DEFAULTS.dotsColor})`,
  BACKGROUND_COLOR: `Background Color (Default: ${ADVANCED_QR_DEFAULTS.backgroundColor})`,
  
  // Text Settings
  TOP_TEXT: `Top Text (Default: "${ADVANCED_QR_DEFAULTS.topText}")`,
  BOTTOM_TEXT: `Bottom Text (Default: "${ADVANCED_QR_DEFAULTS.bottomText}")`,
  FONT_SIZE: `Font Size (Default: ${ADVANCED_QR_DEFAULTS.fontSize}px)`,
  
  // Border Settings
  BORDER_THICKNESS: `Border Thickness (Default: ${ADVANCED_QR_DEFAULTS.borderThickness}px)`,
  BORDER_INNER: `Inner Border (Default: ${ADVANCED_QR_DEFAULTS.borderInnerThickness}px)`,
  BORDER_OUTER: `Outer Border (Default: ${ADVANCED_QR_DEFAULTS.borderOuterThickness}px)`,
};

// Simple QR UI Labels
export const SIMPLE_UI_LABELS = {
  // Basic Settings
  DATA_URL: `Data/URL (Default: "${SIMPLE_QR_DEFAULTS.data}")`,
  WIDTH: `Width (Default: ${SIMPLE_QR_DEFAULTS.width}px)`,
  HEIGHT: `Height (Default: ${SIMPLE_QR_DEFAULTS.height}px)`,
  
  // Logo Settings
  LOGO_MARGIN: `Logo Margin (Default: ${SIMPLE_QR_DEFAULTS.logoMargin}px)`,
  
  // Colors
  DOTS_COLOR: `Dots Color (Default: ${SIMPLE_QR_DEFAULTS.dotsColor})`,
  BACKGROUND_COLOR: `Background Color (Default: ${SIMPLE_QR_DEFAULTS.backgroundColor})`,
  GRADIENT_COLOR1: `Gradient Color 1 (Default: ${SIMPLE_QR_DEFAULTS.gradientColor1})`,
  GRADIENT_COLOR2: `Gradient Color 2 (Default: ${SIMPLE_QR_DEFAULTS.gradientColor2})`,
  GRADIENT_ROTATION: `Rotation (Default: ${SIMPLE_QR_DEFAULTS.gradientRotation}°)`,
};