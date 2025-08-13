import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  Play, 
  Briefcase, 
  History, 
  BarChart3, 
  Upload, 
  Search, 
  Settings, 
  User,
  Menu,
  X,
  Bot
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';

const Layout = ({ children }) => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems = [
    { path: '/', label: 'Dashboard', icon: Home },
    { path: '/start', label: '/start', icon: Play, isCommand: true },
    { path: '/vacancy', label: '/vacancy', icon: Briefcase, isCommand: true },
    { path: '/history', label: '/history', icon: History, isCommand: true },
    { path: '/stats', label: '/stats', icon: BarChart3, isCommand: true },
    { path: '/resume-upload', label: 'Resume Upload', icon: Upload },
    { path: '/job-search', label: 'Job Search', icon: Search },
    { path: '/admin', label: 'Admin Panel', icon: Settings },
    { path: '/profile', label: 'Profile', icon: User },
  ];

  const NavigationContent = () => (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-6 border-b border-green-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg covist-gradient flex items-center justify-center">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-green-800">CoVist</h2>
            <p className="text-sm text-green-600">Resume Bot Dashboard</p>
          </div>
        </div>
        <div className="flex items-center gap-2 mt-3">
          <span className="status-indicator status-online"></span>
          <Badge variant="secondary" className="bg-green-100 text-green-800">
            Bot Online
          </Badge>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 hover:bg-green-50 ${
                isActive ? 'navigation-active' : 'text-gray-700'
              }`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
              {item.isCommand && (
                <Badge variant="outline" className="ml-auto text-xs border-green-300 text-green-700">
                  CMD
                </Badge>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-green-200">
        <div className="text-xs text-gray-500 text-center">
          CoVist v1.0 • Resume Bot
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-72 bg-white border-r border-green-200 shadow-sm">
        <NavigationContent />
      </aside>

      {/* Mobile Menu */}
      <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
        <SheetTrigger asChild className="lg:hidden">
          <Button 
            variant="ghost" 
            size="icon" 
            className="fixed top-4 left-4 z-50 bg-white shadow-md"
          >
            <Menu className="w-5 h-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-72 p-0">
          <NavigationContent />
        </SheetContent>
      </Sheet>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-6 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;