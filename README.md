# EmailSender Frontend

A modern, responsive web application for managing and sending bulk email campaigns with advanced features including contact management, template design, campaign analytics, and deliverability tracking.

## 🎉 **PROTOTYPE STATUS: COMPLETE**

This is a fully functional frontend prototype with all features implemented and working with mock data. The application is ready for demonstration and backend integration.

## 🚀 Features

- **Dashboard**: Real-time statistics and campaign overview
- **Contact Management**: Import, export, and manage contact lists
- **Campaign Builder**: Create and schedule email campaigns
- **Template System**: Design and manage email templates
- **Analytics**: Detailed campaign performance reports
- **Authentication**: Secure login and user management
- **Responsive Design**: Works on desktop, tablet, and mobile

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Data Fetching**: TanStack Query (React Query)
- **Forms**: React Hook Form with Zod validation
- **Icons**: Lucide React
- **Charts**: Recharts
- **UI Components**: Custom component library

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd EmailSender/frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment variables:
```bash
cp .env.example .env.local
```

4. Start the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── dashboard/         # Dashboard page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # Reusable components
│   ├── ui/               # Base UI components
│   ├── forms/            # Form components
│   ├── charts/           # Chart components
│   ├── modals/           # Modal dialogs
│   └── layout/           # Layout components
├── pages/                # Page components
│   ├── dashboard/        # Dashboard page
│   ├── contacts/         # Contact management
│   ├── campaigns/        # Campaign management
│   ├── templates/        # Template management
│   └── analytics/        # Analytics pages
├── hooks/                # Custom React hooks
├── store/                # Zustand state management
├── types/                # TypeScript type definitions
├── utils/                # Utility functions
├── services/             # API services
└── constants/            # Application constants
```

## 🎨 Design System

The application uses a comprehensive design system with:

- **Color Palette**: Primary blue, success green, warning orange, error red
- **Typography**: Inter font family with consistent sizing
- **Spacing**: 4px base unit system
- **Components**: Reusable UI components with variants
- **Responsive**: Mobile-first approach with breakpoints

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file with the following variables:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
NEXT_PUBLIC_APP_NAME=EmailSender
```

### Tailwind Configuration

The project uses a custom Tailwind configuration with:
- CSS custom properties for theming
- Custom color palette
- Responsive breakpoints
- Animation utilities

## 📱 Responsive Design

The application is fully responsive with:

- **Mobile (< 768px)**: Single column layout, hamburger menu
- **Tablet (768px - 1024px)**: Adjusted spacing, collapsible sidebar
- **Desktop (> 1024px)**: Full sidebar, multi-column layouts

## 🔐 Authentication

The application includes:

- Login/Signup forms with validation
- JWT token management
- Protected routes
- User session persistence
- Social login integration (Google, GitHub)

## 📊 Analytics & Charts

Built-in analytics features:

- Campaign performance metrics
- Open rate, click rate, bounce rate tracking
- Geographic data visualization
- Device breakdown charts
- Time series data analysis

## 🧪 Testing

The project includes:

- Unit tests with Jest and React Testing Library
- Integration tests for API calls
- End-to-end tests with Playwright
- Accessibility testing

## 🚀 Deployment

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Configure environment variables
3. Deploy automatically on push

### Other Platforms

The application can be deployed to:
- Netlify
- AWS S3 + CloudFront
- Docker containers
- Traditional hosting

## 📈 Performance

Optimizations include:

- Code splitting and lazy loading
- Image optimization
- Bundle size optimization
- Caching strategies
- Service worker for offline support

## 🔒 Security

Security features:

- XSS protection
- CSRF protection
- Input validation
- Secure authentication
- HTTPS enforcement

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:

- Create an issue on GitHub
- Check the documentation
- Contact the development team

## 🗺️ Roadmap

Future features planned:

- A/B testing for campaigns
- Advanced segmentation
- Email automation workflows
- Integration with third-party services
- Mobile app companion
- Advanced analytics dashboard
- Multi-language support
- Dark mode theme
