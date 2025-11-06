# QR Code Studio

A professional, feature-rich QR Code Generator built with React and Vite. Create beautiful, customizable QR codes with advanced styling options, logo integration, and multiple export formats.

## ✨ Features

### 🎨 Two Generator Modes
- **Advanced QR Generator**: Full-featured with borders, text overlays, and extensive customization
- **Simple QR Generator**: Clean, minimalist interface with gradient support and logo integration

### 🔧 Advanced Customization
- **Dynamic Styling**: Multiple dot types (square, dots, rounded, extra-rounded, classy)
- **Color Control**: Full color picker support with hex input
- **Gradient Support**: Linear and radial gradients with rotation control
- **Logo Integration**: Upload custom logos or use URL-based images
- **Border System**: Configurable inner/outer borders with custom thickness
- **Text Overlays**: Top and bottom text with font size control
- **Shape Options**: Square and circular QR codes
- **Error Correction**: Adjustable levels (L, M, Q, H)

### 📱 Professional Features
- **Real-time Preview**: Instant visual feedback as you customize
- **Multiple Export Formats**: SVG, PNG, JPEG downloads
- **Responsive Design**: Works seamlessly on desktop and mobile
- **Corner Scaling**: Advanced corner finder pattern optimization
- **Background Control**: Hide/show dots behind logos for cleaner appearance

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd qrcode_prashant
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📦 Dependencies

### Core Libraries
- **React 19.1.1** - UI framework
- **qr-code-styling 1.9.2** - Advanced QR code generation
- **qrcode.react 4.2.0** - Simple QR code generation
- **qr-border-plugin 0.1.1** - Border and text overlay functionality

### Styling & Build Tools
- **Tailwind CSS 4.1.16** - Utility-first CSS framework
- **Vite 7.1.7** - Fast build tool and dev server
- **PostCSS & Autoprefixer** - CSS processing

## 🎯 Usage Examples

### Basic QR Code Generation
```javascript
import QRCodeWithLogo from './src/QRCodeWithLogo';

<QRCodeWithLogo 
  data="https://example.com"
  logoUrl="path/to/logo.png"
/>
```

### Advanced QR Code with Custom Settings
```javascript
import QRCodeGenerator from './src/QRCodeGenerator';

<QRCodeGenerator 
  data="https://example.com"
  width={500}
  height={500}
  image="path/to/logo.png"
  licenseKey="your-license-key"
/>
```

## 🎨 Customization Options

### Advanced Generator Features
- **Dimensions**: Width/height (200-1000px)
- **Margins**: Adjustable spacing (10-150px)
- **Colors**: Dots and background with color picker
- **Borders**: Thickness (20-100px) with inner/outer controls
- **Text**: Top/bottom overlays with font size control
- **Logo**: Size (10-80%), margin control, background dot hiding
- **Styles**: 6 dot types, 3 corner types, 2 shapes
- **Error Correction**: 4 levels for different use cases

### Simple Generator Features
- **Gradients**: Linear/radial with rotation control
- **Colors**: Solid colors or gradient combinations
- **Logo**: Upload or URL-based with margin control
- **Styles**: 6 dot types with corner customization
- **Export**: SVG, PNG, JPEG formats

## 🏗️ Project Structure

```
qrcode_prashant/
├── src/
│   ├── App.jsx              # Main app with tab navigation
│   ├── QRCodeGenerator.jsx  # Advanced QR generator
│   ├── QRCodeWithLogo.jsx   # Simple QR generator
│   ├── main.jsx            # App entry point
│   ├── index.css           # Global styles
│   └── assets/             # Static assets
├── public/                 # Public assets
├── index.html             # HTML template
├── package.json           # Dependencies and scripts
├── vite.config.js         # Vite configuration
├── tailwind.config.js     # Tailwind CSS config
├── postcss.config.js      # PostCSS configuration
└── eslint.config.js       # ESLint configuration
```

## 🔧 Configuration

### Vite Configuration
The project uses Vite with React plugin for fast development and optimized builds.

### Tailwind CSS
Configured with the latest v4 for modern utility-first styling with PostCSS integration.

### ESLint
Set up with React-specific rules for code quality and consistency.

## 🌟 Key Components

### App.jsx
- Main application shell with tab navigation
- Professional header with branding
- Responsive layout with footer
- Tab switching between generator modes

### QRCodeGenerator.jsx
- Advanced QR code generation with extensive customization
- Real-time preview with corner optimization
- Border plugin integration for text overlays
- Comprehensive form controls for all options

### QRCodeWithLogo.jsx
- Simplified interface for quick QR generation
- Gradient support with multiple color stops
- Logo integration with margin controls
- Clean, modern UI design

## 🎨 Styling Features

- **Modern Design**: Clean, professional interface with gradients
- **Responsive Layout**: Works on all screen sizes
- **Interactive Elements**: Hover effects and smooth transitions
- **Color Schemes**: Blue/purple theme with consistent branding
- **Form Controls**: Styled inputs, sliders, and color pickers

## 📱 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- [qr-code-styling](https://github.com/kozakdenys/qr-code-styling) for advanced QR generation
- [qrcode.react](https://github.com/zpao/qrcode.react) for simple QR generation
- [Tailwind CSS](https://tailwindcss.com/) for utility-first styling
- [Vite](https://vitejs.dev/) for fast development experience

## 📞 Support

For support, email [your-email] or create an issue in the repository.

---

**Made with ❤️ using React + Vite**
