import { Link } from 'react-router-dom';
import { FaFacebook, FaYoutube, FaTwitter, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-primary text-white py-16 px-6 lg:px-20 font-sans border-t-8 border-secondary">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand & Apps Column */}
        <div className="space-y-6">
          <Link to="/" className="text-4xl font-extrabold tracking-tight block mb-4">
            <span className="text-white">Vay</span>
            <span className="text-secondary">go</span>
          </Link>
          <p className="text-slate-300 font-medium leading-relaxed">
            The ultimate modern commute solution for Hyderabad's leading MNCs.
          </p>
          <div className="flex flex-col gap-3 mt-8">
            <button className="bg-slate-800 hover:bg-slate-700 text-white rounded-lg px-6 py-3 flex items-center justify-center gap-3 transition-colors border border-slate-700/50 hover:border-slate-600 w-full max-w-[200px]">
              <span className="text-2xl">🍎</span>
              <div className="text-left leading-tight">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Download on the</p>
                <p className="font-bold">App Store</p>
              </div>
            </button>
            <button className="bg-slate-800 hover:bg-slate-700 text-white rounded-lg px-6 py-3 flex items-center justify-center gap-3 transition-colors border border-slate-700/50 hover:border-slate-600 w-full max-w-[200px]">
              <span className="text-2xl">▶️</span>
              <div className="text-left leading-tight">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Get it on</p>
                <p className="font-bold">Google Play</p>
              </div>
            </button>
          </div>
        </div>

        {/* About Column */}
        <div>
          <h4 className="text-lg font-bold text-secondary uppercase tracking-widest mb-6 border-b border-primary-light pb-2 inline-block">About Us</h4>
          <ul className="space-y-4 font-medium text-slate-300">
            <li><a href="#" className="hover:text-secondary transition-colors">Our Promise</a></li>
            <li><a href="#" className="hover:text-secondary transition-colors">Green Impact</a></li>
            <li><a href="#" className="hover:text-secondary transition-colors">Blogs</a></li>
            <li><a href="#" className="hover:text-secondary transition-colors">Partner with Us</a></li>
          </ul>
        </div>

        {/* Company Column */}
        <div>
          <h4 className="text-lg font-bold text-secondary uppercase tracking-widest mb-6 border-b border-primary-light pb-2 inline-block">Company</h4>
          <ul className="space-y-4 font-medium text-slate-300">
            <li><a href="#" className="hover:text-secondary transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-secondary transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-secondary transition-colors">Cancellation Policy</a></li>
            <li><a href="#" className="hover:text-secondary transition-colors">FAQs</a></li>
          </ul>
        </div>

        {/* Contact Column */}
        <div>
          <h4 className="text-lg font-bold text-secondary uppercase tracking-widest mb-6 border-b border-primary-light pb-2 inline-block">Reach Out</h4>
          <ul className="space-y-4 font-medium text-slate-300">
            <li className="flex items-center gap-3">
              <span className="text-secondary text-xl">📞</span> 1800-VAYGO-RIDE
            </li>
            <li className="flex items-center gap-3">
              <span className="text-secondary text-xl">✉️</span> corp@vaygo.com
            </li>
            <li className="flex flex-col gap-1 mt-4 p-4 bg-primary-light/30 rounded-xl border border-white/5">
              <strong className="text-white text-sm uppercase tracking-wider">Hyderabad HQ</strong>
              <span className="text-sm">AURA Tech Park, Level 4,<br/>HITEC City, Hyderabad<br/>Telangana 500081</span>
            </li>
          </ul>
          
          <div className="flex items-center gap-4 mt-8">
            <a href="#" className="p-2 bg-white/5 hover:bg-secondary hover:text-primary rounded-full transition-colors text-white"><FaFacebook size={24} /></a>
            <a href="#" className="p-2 bg-white/5 hover:bg-secondary hover:text-primary rounded-full transition-colors text-white"><FaYoutube size={24} /></a>
            <a href="#" className="p-2 bg-white/5 hover:bg-secondary hover:text-primary rounded-full transition-colors text-white"><FaTwitter size={24} /></a>
            <a href="#" className="p-2 bg-white/5 hover:bg-secondary hover:text-primary rounded-full transition-colors text-white"><FaLinkedin size={24} /></a>
          </div>
        </div>
      </div>
      
      <div className="mt-16 pt-8 border-t border-primary-light text-center text-slate-400 font-medium text-sm">
        <p>&copy; 2026 Vaygo Technologies Private Limited. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
