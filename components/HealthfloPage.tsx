
import React, { useEffect } from 'react';
import { ArrowLeft, Check, Smartphone, CreditCard, Clock, Calculator, Calendar } from 'lucide-react';
import { RevealOnScroll } from './RevealOnScroll';

interface Props {
  onBack: () => void;
}

const HealthfloPage: React.FC<Props> = ({ onBack }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0B1019] pb-20 pt-24 font-sans transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Nav */}
        <button 
            onClick={onBack}
            className="flex items-center gap-2 mb-8 px-4 py-2 rounded-full bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition-all text-sm font-bold uppercase tracking-wider group"
        >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back
        </button>

        {/* Hero */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <RevealOnScroll>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-bold uppercase tracking-widest mb-6 border border-green-200 dark:border-green-800">
                    <Check size={12} /> 0% Interest EMI
                </div>
                <h1 className="text-5xl md:text-6xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
                    Don't let cost <br/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-green-500">delay your smile.</span>
                </h1>
                <p className="text-xl text-slate-600 dark:text-slate-400 mb-8 leading-relaxed max-w-lg">
                    Noble Dental Care partners with <strong>Healthflo</strong> to offer flexible, no-cost EMI plans. Pay for your treatment in bite-sized monthly installments.
                </p>
                <div className="flex gap-4">
                    <button className="px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-bold hover:opacity-90 transition-opacity">
                        Check Eligibility
                    </button>
                    <div className="flex items-center gap-2 px-6 py-4">
                        <Smartphone size={20} className="text-slate-400" />
                        <span className="text-sm font-bold text-slate-500">100% Digital Process</span>
                    </div>
                </div>
            </RevealOnScroll>

            <RevealOnScroll delay={200}>
                <div className="relative bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[2.5rem] p-8 md:p-12 text-white shadow-2xl transform rotate-1 hover:rotate-0 transition-transform duration-500">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                    <div className="relative z-10">
                        <div className="text-sm font-bold uppercase tracking-widest opacity-70 mb-2">EMI Example</div>
                        <div className="text-3xl font-bold mb-8">Dental Implants</div>
                        
                        <div className="space-y-6">
                            <div className="flex justify-between items-end border-b border-white/20 pb-2">
                                <span className="text-blue-200">Total Cost</span>
                                <span className="text-xl font-bold">₹ 25,000</span>
                            </div>
                            <div className="flex justify-between items-end border-b border-white/20 pb-2">
                                <span className="text-blue-200">Tenure</span>
                                <span className="text-xl font-bold">6 Months</span>
                            </div>
                            <div className="flex justify-between items-end">
                                <span className="text-blue-200">Monthly EMI</span>
                                <span className="text-4xl font-bold text-green-300">₹ 4,166</span>
                            </div>
                        </div>

                        <div className="mt-8 pt-6 border-t border-white/20 text-center text-sm font-medium text-blue-100">
                            * No Hidden Charges. Zero Processing Fee options available.
                        </div>
                    </div>
                </div>
            </RevealOnScroll>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
            {[
                { title: "Instant Approval", desc: "Get approved in under 5 minutes with just your PAN and Aadhar.", icon: Clock },
                { title: "Flexible Tenures", desc: "Choose from 3, 6, 9, or 12 month repayment plans.", icon: Calendar },
                { title: "No Paperwork", desc: "Completely digital process. Scan QR, enter details, done.", icon: CreditCard }
            ].map((feat, i) => (
                <div key={i} className="bg-white dark:bg-[#151b2b] p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-white/5">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-6">
                        <feat.icon size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{feat.title}</h3>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{feat.desc}</p>
                </div>
            ))}
        </div>

        {/* Calculator Banner */}
        <div className="bg-slate-100 dark:bg-white/5 rounded-[2rem] p-8 md:p-12 text-center">
            <Calculator size={48} className="mx-auto text-slate-400 mb-6" />
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Plan Your Treatment Budget</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-8">
                Ask our front desk for a Healthflo simulation link to see exactly how much you can save and pay monthly.
            </p>
        </div>

      </div>
    </div>
  );
};

export default HealthfloPage;
