import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import Dropdown from './Dropdown';

// Dropdown state type
type DropdownState = {
  [key: string]: boolean;
};

const slugify = (text: string) =>
  text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const navigation = [{ name: 'Contact Us', href: '/contact' }];

const companyRegistrations = [
  'Sole Proprietorship Registration',
  'Partnership Firm Registration',
  'Limited Liability Partnership (LLP)',
  'Private Limited Company (Pvt Ltd)',
  'Public Limited Company',
  'One Person Company (OPC)',
  'Startup Registration',
  'Section 8 Company (NGO)',
  'Producer Company',
  'Indian Subsidiary',
  'Branch Office Registration',
  'Foreign Subsidiary Setup',
  '80G & 12A NGO Registration',
  'Society Registration',
  'Trust Registration',
];

const licenses = [
  'DSC',
  'Udyam Registration',
  'FSSAI Registration',
  'IEC Registration',
  'Drug & Cosmetic License Registration',
  'PF Registration',
  'ESI Registration',
];

const complianceItems = [
  'Adding Director',
  'Removal of Director',
  'Increase Authorized Share Capital',
  'Change Company Address',
  'MOM & AOA Amendments',
  'DIN Validation (Dir 3 KYC)',
  'DIN surrender',
  'Closure of Private Limited Company',
  'LLP Name Change',
  'LLP Adding a Designated Partner',
  'Changes in LLP Agreement',
  'LLP Roc Compliance',
  'Closure of LLP',
];

const gstServices = [
  'GST Registration',
  'GST Return Filing',
  'Letter of Undertaking',
  'GST E-Way Bill',
  'GST Registration Cancellation/Surrender',
  'GST Registration Modification',
];

const incomeTaxServices = [
  'Income Tax Return Filing',
  'Form 15CA & Form 15CB Filing',
  'NRI Income Tax Planning & Filing',
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [dropdowns, setDropdowns] = useState<DropdownState>({});

  const toggleDropdown = (name: string, open: boolean) => {
    setDropdowns((prev) => ({ ...prev, [name]: open }));
  };

  const renderListLinks = (items: string[], base: string) =>
    items.map((item, index) => (
      <li key={index}>
        <Link
          to={`/services/${base}/${slugify(item)}`}
          onClick={() => {
            setDropdowns({});
            setIsMenuOpen(false);
          }}
          className="block py-2 px-3 rounded-lg hover:bg-green-50 hover:text-green-700 transition-all text-[13px] leading-snug font-medium text-gray-600"
        >
          {item}
        </Link>
      </li>
    ));

  return (
    <header className="bg-white/95 backdrop-blur-md shadow-sm sticky top-0 z-50 font-poppins text-sm text-[#0a2540]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-3 lg:py-4">
          <Link to="/" className="flex items-center group shrink-0">
            <div className="flex flex-col py-1">
              <span className="text-xl sm:text-2xl lg:text-3xl font-black font-['Playfair_Display'] text-[#0a2540] leading-none mb-0.5 sm:mb-1 group-hover:text-green-600 transition-colors">GLG</span>
              <span className="text-[7px] sm:text-[9px] lg:text-[10px] uppercase font-bold font-['Montserrat'] tracking-[0.2em] sm:tracking-[0.4em] text-[#306590] leading-none">and COMPANY</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-[14px] font-medium">
            <Dropdown
              title="New Business"
              open={dropdowns.business}
              setOpen={(o) => toggleDropdown('business', o)}
              positionClass="left-1/2 -translate-x-1/2"
              panelWidthClass="w-[580px]"
            >
              <div className="text-xs leading-snug grid grid-cols-2 gap-6 p-2">
                <div>
                  <h3 className="font-bold border-b pb-2 mb-3 text-gray-900 text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                    Registrations
                  </h3>
                  <ul className="space-y-1 text-gray-700">{renderListLinks(companyRegistrations, 'newbusiness')}</ul>
                </div>
                <div>
                  <h3 className="font-bold border-b pb-2 mb-3 text-gray-900 text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                    Licenses
                  </h3>
                  <ul className="space-y-1 text-gray-700">{renderListLinks(licenses, 'newbusiness')}</ul>
                </div>
              </div>
            </Dropdown>

            <Dropdown
              title="GST & Income Tax"
              open={dropdowns.tax}
              setOpen={(o) => toggleDropdown('tax', o)}
              positionClass="left-1/2 -translate-x-1/2"
              panelWidthClass="w-[580px]"
            >
              <div className="text-xs leading-snug grid grid-cols-2 gap-6 p-2">
                <div>
                  <h3 className="font-bold border-b pb-2 mb-3 text-gray-900 text-sm flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                    GST
                  </h3>
                  <ul className="space-y-1 text-gray-700">{renderListLinks(gstServices, 'gst')}</ul>
                </div>
                <div>
                  <h3 className="font-bold border-b pb-2 mb-3 text-gray-900 text-sm flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                    Income Tax
                  </h3>
                  <ul className="space-y-1 text-gray-700">{renderListLinks(incomeTaxServices, 'income-tax')}</ul>
                </div>
              </div>
            </Dropdown>

            <Dropdown
              title="Compliance"
              open={dropdowns.compliance}
              setOpen={(o) => toggleDropdown('compliance', o)}
              positionClass="right-0"
              panelWidthClass="w-[320px]"
            >
              <div className="p-2">
                <h3 className="font-bold border-b pb-2 mb-3 text-gray-900 text-sm flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                  Corporate Compliance
                </h3>
                <ul className="grid grid-cols-1 gap-1 text-gray-700 text-xs leading-snug">
                  {renderListLinks(complianceItems, 'compliance')}
                </ul>
              </div>
            </Dropdown>

            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className="hover:text-green-600 transition-colors text-gray-800 text-[14px] font-semibold relative after:absolute after:bottom-[-20px] after:left-0 after:w-0 after:h-[2px] after:bg-green-600 hover:after:w-full after:transition-all after:duration-300"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden flex items-center">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)} 
              className="p-2 rounded-md transition-colors hover:bg-gray-100"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-6 h-6 text-green-600" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        <div 
          className={`lg:hidden absolute top-full left-0 w-full bg-white shadow-2xl border-t border-gray-100 transition-all duration-300 origin-top z-50 ${
            isMenuOpen ? 'opacity-100 scale-y-100 visible' : 'opacity-0 scale-y-95 invisible pointer-events-none'
          }`}
        >
          <div className="max-h-[calc(100vh-80px)] overflow-y-auto px-4 py-6 space-y-4 custom-scrollbar">
            <DropdownMobile title="New Business">
              <div className="py-2 space-y-4">
                <div>
                  <h4 className="font-bold text-gray-900 mb-2 px-3 text-[12px] uppercase tracking-wider text-green-600">Registrations</h4>
                  <ul className="space-y-1">{renderListLinks(companyRegistrations, 'newbusiness')}</ul>
                </div>
                <div className="border-t border-gray-50 pt-2">
                  <h4 className="font-bold text-gray-900 mb-2 px-3 text-[12px] uppercase tracking-wider text-green-600">Licenses</h4>
                  <ul className="space-y-1">{renderListLinks(licenses, 'newbusiness')}</ul>
                </div>
              </div>
            </DropdownMobile>

            <DropdownMobile title="GST & Income Tax">
              <div className="py-2 space-y-4">
                <div>
                  <h4 className="font-bold text-gray-900 mb-2 px-3 text-[12px] uppercase tracking-wider text-green-600">GST Services</h4>
                  <ul className="space-y-1">{renderListLinks(gstServices, 'gst')}</ul>
                </div>
                <div className="border-t border-gray-50 pt-2">
                  <h4 className="font-bold text-gray-900 mb-2 px-3 text-[12px] uppercase tracking-wider text-green-600">Income Tax</h4>
                  <ul className="space-y-1">{renderListLinks(incomeTaxServices, 'income-tax')}</ul>
                </div>
              </div>
            </DropdownMobile>

            <DropdownMobile title="Compliance">
              <div className="py-2">
                <h4 className="font-bold text-gray-900 mb-2 px-3 text-[12px] uppercase tracking-wider text-green-600">Corporate Compliance</h4>
                <ul className="space-y-1">{renderListLinks(complianceItems, 'compliance')}</ul>
              </div>
            </DropdownMobile>

            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="block px-4 py-3.5 rounded-xl bg-gray-50/50 text-gray-800 hover:bg-green-50 hover:text-green-700 font-bold transition-all border border-gray-100"
              >
                {item.name}
              </Link>
            ))}
            
            <div className="pt-6 pb-2 px-4 border-t border-gray-50">
              <p className="text-[10px] text-center text-gray-400 font-medium tracking-[0.2em] uppercase">
                Expert Financial Solutions
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function DropdownMobile({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`overflow-hidden rounded-xl border transition-all duration-300 ${open ? 'border-green-100 bg-white shadow-sm' : 'border-gray-100 bg-gray-50/50'}`}>
      <button
        onClick={() => setOpen(!open)}
        className={`flex justify-between items-center w-full px-4 py-3.5 font-bold text-left transition-colors ${open ? 'text-green-700' : 'text-gray-800 hover:text-green-600'}`}
      >
        <span className="text-[14px]">{title}</span>
        <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      <div 
        className={`transition-all duration-300 ease-in-out ${open ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'}`}
      >
        <div className="px-2 pb-3 border-t border-green-50/30">{children}</div>
      </div>
    </div>
  );
}