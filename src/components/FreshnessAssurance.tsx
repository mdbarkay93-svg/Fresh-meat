import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  ShieldCheck, 
  Snowflake, 
  Scissors, 
  Sparkles, 
  Droplet, 
  Award, 
  ThermometerSnowflake, 
  Truck 
} from 'lucide-react';

export const FreshnessAssurance: React.FC = () => {
  const { language, t } = useApp();

  const steps = [
    {
      icon: Scissors,
      title: 'Ethical Sourcing & 100% Halal',
      titleHi: '100% हलाल व शुद्ध चयन',
      desc: 'Free-range young goats (<9 months) & grain-fed healthy poultry directly from certified biosecure farms.',
      descHi: 'प्रमाणित फार्म से 100% हलाल, स्वस्थ और युवा बकरा व चिकन का चयन।',
      tag: 'Certified Source',
    },
    {
      icon: Droplet,
      title: '4-Stage RO Water Wash',
      titleHi: '4-चरणीय आरओ पानी से धुलाई',
      desc: 'Meat is rinsed thoroughly with pure drinking-grade RO water to eliminate blood residue, grit, and bacteria.',
      descHi: 'पीने योग्य शुद्ध आरओ पानी से धुलाई ताकि कोई अशुद्धता न रहे।',
      tag: 'Pure RO Rinse',
    },
    {
      icon: Snowflake,
      title: 'Strict 0°C to 4°C Cold Chain',
      titleHi: '0°C से 4°C निरंतर कोल्ड चेन',
      desc: 'Never frozen, never reheated. Chilled from butchering slab to delivery bag to lock in cellular juiciness.',
      descHi: 'मीट को कभी जमाया (freeze) नहीं जाता, बल्कि ताज़ा चिल्ड रखा जाता है।',
      tag: 'Never Frozen',
    },
    {
      icon: ShieldCheck,
      title: 'Clean Butchery & Cut Customization',
      titleHi: 'मास्टर कसाई द्वारा कटिंग',
      desc: 'Butchered only AFTER your order confirmation by trained master artisans in sanitized stainless-steel rooms.',
      descHi: 'ऑर्डर आने के बाद ही साफ-सुथरे स्टेनलेस स्टील रूम में कटिंग।',
      tag: 'Cut Post-Order',
    },
    {
      icon: ThermometerSnowflake,
      title: 'Vacuum Shield Packing',
      titleHi: 'वैक्यूम सील और आइस पैक',
      desc: 'Antibacterial food-grade tray packed with non-toxic sub-zero cooling gel pads for zero temperature leakage.',
      descHi: 'एंटीबैक्टीरियल ट्रे और सब-ज़ीरो जेल पैड से एयरटाइट पैकिंग।',
      tag: 'Airtight Pack',
    },
    {
      icon: Truck,
      title: 'Express 30-Min Insulated Delivery',
      titleHi: '30 मिनट में सुरक्षित होम डिलीवरी',
      desc: 'Dedicated riders with live temperature telemetry bring the sealed cold pack straight to your kitchen.',
      descHi: 'तापमान सेंसर युक्त बैग में सीधे आपके घर तक त्वरित डिलीवरी।',
      tag: 'Live Temperature',
    },
  ];

  return (
    <div className="bg-stone-900 border border-stone-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 max-w-6xl mx-auto">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <div className="inline-flex items-center space-x-2 bg-emerald-500/20 text-emerald-300 text-xs font-bold px-3 py-1 rounded-full border border-emerald-500/30">
          <Award className="w-3.5 h-3.5" />
          <span>{t('FSSAI & Halal Certified Standards', 'FSSAI व 100% हलाल प्रमाणित')}</span>
        </div>
        <h3 className="text-2xl sm:text-3xl font-extrabold font-serif text-white">
          {t('How TazaMeat Guarantees Unmatched Freshness', 'ताज़ामीट कैसे देता है सर्वोत्तम ताजगी की गारंटी')}
        </h3>
        <p className="text-stone-400 text-xs sm:text-sm">
          {t(
            'Unlike open roadside shops exposed to flies, dust, and room heat, our meat goes through 6 scientifically monitored hygiene stages.',
            'खुली दुकानों की धूल और गर्मी से दूर, हमारा मीट 6 वैज्ञानिक स्वच्छता चरणों से होकर आपके घर पहुंचता है।'
          )}
        </p>
      </div>

      {/* 6 Step Process Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {steps.map((step, idx) => {
          const IconComp = step.icon;
          return (
            <div 
              key={idx}
              className="bg-stone-950 p-4 sm:p-5 rounded-2xl border border-stone-800 space-y-2.5 relative overflow-hidden"
            >
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-red-950 border border-red-800 text-red-400 flex items-center justify-center">
                  <IconComp className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono font-bold bg-stone-900 text-stone-400 px-2 py-0.5 rounded border border-stone-800">
                  {step.tag}
                </span>
              </div>

              <h4 className="font-bold text-white text-sm">
                {language === 'hi' ? step.titleHi : step.title}
              </h4>

              <p className="text-stone-400 text-xs leading-relaxed">
                {language === 'hi' ? step.descHi : step.desc}
              </p>
            </div>
          );
        })}
      </div>

      {/* Bottom Guarantee Banner */}
      <div className="bg-gradient-to-r from-red-950/60 via-stone-950 to-amber-950/60 p-4 rounded-2xl border border-stone-700 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-lg flex-shrink-0 shadow-lg">
            ✓
          </div>
          <div>
            <h5 className="font-bold text-white text-xs sm:text-sm">
              {t('100% Fresh or Full Money Back Guarantee', '100% ताज़ा या पूरा पैसा वापस')}
            </h5>
            <p className="text-[11px] text-stone-300">
              {t(
                'If the cut, aroma, or tenderness does not meet your expectations, we offer instant replacement or refund.',
                'यदि मीट की ताजगी या कट में कोई भी कमी लगे, तो तुरंत रिप्लेसमेंट या रिफंड पाएं।'
              )}
            </p>
          </div>
        </div>

        <div className="font-mono text-xs text-amber-300 font-bold bg-stone-900 px-3 py-1.5 rounded-xl border border-stone-700">
          TazaMeat Freshness SLA: 30 Mins
        </div>
      </div>

    </div>
  );
};
