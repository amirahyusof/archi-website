import { Building2 } from 'lucide-react';

export default function Footer(){
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-linear-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold">ARCHI+</span>
            </div>
            <p className="text-gray-400">
              Designing the future, one masterpiece at a time.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-purple-400">Services</h4>
            <div className="space-y-2">
              <a href="#" className="block text-gray-400 hover:text-purple-400 transition-colors">Architecture</a>
              <a href="#" className="block text-gray-400 hover:text-purple-400 transition-colors">Interior Design</a>
              <a href="#" className="block text-gray-400 hover:text-purple-400 transition-colors">Urban Planning</a>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-pink-400">Company</h4>
            <div className="space-y-2">
              <a href="#" className="block text-gray-400 hover:text-pink-400 transition-colors">About Us</a>
              <a href="#" className="block text-gray-400 hover:text-pink-400 transition-colors">Portfolio</a>
              <a href="#" className="block text-gray-400 hover:text-pink-400 transition-colors">Careers</a>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-cyan-400">Contact</h4>
            <div className="space-y-2 text-gray-400">
              <p>info@archiplus.com</p>
              <p>+1 (555) 987-6543</p>
              <p>123 Design Ave, NYC</p>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; 2025 ARCHI+. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}