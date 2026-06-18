<div align="center">
  <img src="https://poxscan.io/assets/NavLogo-CGaZzzat.svg" alt="Poxscan Logo" width="200" style="background-color: #000000; padding: 20px; border-radius: 10px;">
</div>

# Poxscan

A comprehensive blockchain explorer for Pollux Blockchain that allows users to search and analyze transactions, blocks, and addresses with real-time updates and custom visualizations.

## 🌐 Live Demo

- **Mainnet**: [poxscan.io](https://poxscan.io)
- **Testnet**: [testnet.poxscan.io](https://testnet.poxscan.io)

## ✨ Features

- **Real-time Updates**: Live blockchain data with instant synchronization
- **Comprehensive Search**: Search transactions, blocks, and addresses
- **Custom Visualizations**: Advanced charts and analytics for blockchain data
- **Responsive Design**: Optimized for desktop and mobile devices
- **Fast Performance**: Redis caching with direct blockchain API fallback
- **User-friendly Interface**: Intuitive design for all user types

## 🛠️ Tech Stack

### Frontend
- **React.js** - UI framework
- **Tailwind CSS** - Styling and design system
- **Redux Toolkit** - State management
- **React Query** - Data fetching and caching
- **React Icons** - Icon library
- **PolluxWeb** - Pollux blockchain integration

### Development Tools
- **Vite** - Build tool and dev server
- **Node Polyfills** - Browser compatibility

## 🚀 Quick Start

### Prerequisites

- Node.js (any version)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/PolluxCoin2-0/POXSCAN2.0.git
   cd POXSCAN2.0
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   
   If you encounter any dependency issues:
   ```bash
   npm i -f
   ```

3. **Environment Configuration**
   
   Create environment files based on your target:
   - `env.development` - for development environment
   - `env.production` - for production environment

4. **Start development server**
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:3000` (or the port specified in your configuration).

## 📁 Project Structure

```

POXSCAN2.0/
├── public/                    # Static assets and HTML template
├── src/
│   ├── apis/                 # API service functions and endpoints
│   ├── assets/               # Images, icons, and static resources
│   ├── components/           # Reusable UI components
│   ├── hooks/                # Custom React hooks
│   ├── layout/               # Layout components (header, footer, etc.)
│   ├── pages/                # Application pages and routes
│   ├── redux/                # Redux store, slices, and state management
│   ├── utils/                # Utility functions and helpers
│   ├── app.css               # Global application styles
│   ├── app.jsx               # Main App component
│   ├── index.css             # Root CSS styles
│   ├── approutes.jsx         # Application routing configuration
│   └── main.jsx              # Application entry point
├── .env.development          # Development environment variables
├── .env.production           # Production environment variables
└── package.json              # Dependencies and scripts
```

## 🔧 Configuration

### Required Dependencies

The following packages are essential for proper functionality:

- `polluxweb` - Core Pollux blockchain integration
- `vite-plugin-node-polyfills` - Node.js polyfills for browser
- `@esbuild-plugins/node-modules-polyfill` - ESBuild Node modules support

### Environment Variables

Configure the appropriate environment file based on your deployment target:

**Development** (`env.development`):
```env
VITE_API_POX_API_BASE_URL=
VITE_API_POX_API_BASE_URL_ONE=
VITE_API_POX_API_BASE_URL_TWO=
VITE_API_POX_API_WEB_SOCKET=
VITE_API_USDX_ADDRESS=
VITE_API_USDX_HOLDERS_ADDRESS=
VITE_API_UVI_ADDRESS=
VITE_API_SUL_ADDRESS=
VITE_API_NODEURL=
VITE_API_TESTNET_NAME=
VITE_API_MAINNET_NAME=
VITE_DEMO_ADDRESS = 
VITE_SOLIDITY_NODE =
```

**Production** (`env.production`):
```env
VITE_API_POX_API_BASE_URL=
VITE_API_POX_API_BASE_URL_ONE=
VITE_API_POX_API_BASE_URL_TWO=
VITE_API_POX_API_WEB_SOCKET=
VITE_API_USDX_ADDRESS=
VITE_API_USDX_HOLDERS_ADDRESS=
VITE_API_UVI_ADDRESS=
VITE_API_SUL_ADDRESS=
VITE_API_NODEURL=
VITE_API_TESTNET_NAME=
VITE_API_MAINNET_NAME=
VITE_DEMO_ADDRESS = 
VITE_SOLIDITY_NODE = 
```

## 🎯 Usage

### Search Functionality
- **Transactions**: Enter transaction hash to view details
- **Blocks**: Search by block number or hash
- **Addresses**: View address balance and transaction history

### Real-time Features
- Live transaction monitoring
- Block confirmation updates
- Network statistics dashboard

## 🏗️ Architecture

Poxscan follows a modern React architecture with:

- **Component-based Design**: Modular, reusable components
- **State Management**: Redux Toolkit for predictable state updates
- **Data Fetching**: React Query for efficient API calls and caching
- **Responsive Layout**: Tailwind CSS for mobile-first design
- **Performance Optimization**: Code splitting and lazy loading

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🔒 Security

This frontend application connects securely to Pollux Blockchain through:
- Encrypted API communications
- Client-side validation
- Secure environment variable handling

## 📈 Performance

- **Fast Loading**: Optimized bundle size with Vite
- **Efficient Caching**: Redis-backed data caching
- **Responsive UI**: Smooth user experience across devices

## 🤝 Contributing

This is a private repository. Contributions are not accepted from external collaborators.

## 📞 Support

For technical support or questions about Poxscan, please contact the development team through your organization's internal channels.

## 📄 License

This project is proprietary and confidential. All rights reserved.

---

**Built for Pollux Blockchain** | **Powered by React & Tailwind**