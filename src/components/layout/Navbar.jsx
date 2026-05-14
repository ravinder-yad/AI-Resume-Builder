import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { FileText, Github, Menu, Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const { theme, setTheme } = useTheme();

  return (
    <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-white/5 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="p-2 bg-gradient-to-br from-purple-600 to-blue-500 rounded-lg">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
              AI Resume
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link to="/templates" className="text-gray-300 hover:text-white transition-colors">Templates</Link>
            <Link to="/ats-checker" className="text-gray-300 hover:text-white transition-colors">ATS Checker</Link>
            <Link to="/builder" className="text-gray-300 hover:text-white transition-colors">Builder</Link>
          </div>

          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="text-gray-300 hover:text-white"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>
            <Link to="/login">
              <Button variant="ghost" className="text-gray-300 hover:text-white">Login</Button>
            </Link>
            <Link to="/register">
              <Button className="bg-purple-600 hover:bg-purple-700 text-white border-none">Get Started</Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
