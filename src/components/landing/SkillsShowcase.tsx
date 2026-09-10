import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Scissors, 
  Sparkles, 
  Flame, 
  Package, 
  Gift, 
  Layers, 
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { SkillType } from '../../types';

import embroideryImg from '../../assets/images/embroidery_craft_1787064150340.jpg';
import tailoringImg from '../../assets/images/tailoring_craft_1787064166219.jpg';
import handicraftRakhiImg from '../../assets/images/handicraft_rakhi_1787064179988.jpg';
import candleMakingImg from '../../assets/images/candle_making_1787064193284.jpg';
import luxuryPackagingImg from '../../assets/images/luxury_packaging_1787064209356.jpg';
import macrameWeavingImg from '../../assets/images/macrame_weaving_1787064224049.jpg';

export const SkillsShowcase: React.FC = () => {
  const { setCurrentRole, setActiveBusinessTab } = useApp();
  const [selectedSkill, setSelectedSkill] = useState<string>('Embroidery');

  const skillsList = [
    {
      id: 'Embroidery',
      title: 'Chikankari & Zardozi Needlework',
      category: 'Apparel & Decor',
      icon: Sparkles,
      image: embroideryImg,
      description: 'Fine needle embroidery, resham thread work, metallic zari borders, and motif applique for boutique apparel lines.',
      avgPieceRate: '₹25 – ₹80 / piece',
      dailyCapacity: '15 – 30 pieces/day',
      activeArtisansCount: 420,
      typicalWorkTypes: ['Kurta Necklines', 'Bridal Dupatta Borders', 'Linen Napkin Motifs', 'Cushion Corners']
    },
    {
      id: 'Tailoring',
      title: 'Small-Batch Tailoring & Hemming',
      category: 'Garment Finishing',
      icon: Scissors,
      image: tailoringImg,
      description: 'Precision straight stitching, overlock seam finishing, dust bags, drawstring pouches, and accessory assembly.',
      avgPieceRate: '₹18 – ₹45 / piece',
      dailyCapacity: '25 – 50 pieces/day',
      activeArtisansCount: 380,
      typicalWorkTypes: ['Cotton Dust Bags', 'Scrunchies & Totes', 'Garment Hemming', 'Tassels & Trims']
    },
    {
      id: 'Handicrafts',
      title: 'Festive & Handcrafted Goods',
      category: 'Handicrafts',
      icon: Gift,
      image: handicraftRakhiImg,
      description: 'Plantable seed rakhis, brass bells braiding, fabric torans, festive latkans, and miniature wooden craft painting.',
      avgPieceRate: '₹15 – ₹50 / piece',
      dailyCapacity: '30 – 80 pieces/day',
      activeArtisansCount: 510,
      typicalWorkTypes: ['Eco-friendly Rakhis', 'Festive Door Torans', 'Hand-tied Tassels', 'Hand-painted Tags']
    },
    {
      id: 'Candle & Scent Craft',
      title: 'Artisanal Candle & Scent Craft',
      category: 'Home Fragrance',
      icon: Flame,
      image: candleMakingImg,
      description: 'Soy wax pouring into terracotta kulhads, essential oil blending, organic incense rolling, and wax sachet decoration.',
      avgPieceRate: '₹35 – ₹90 / piece',
      dailyCapacity: '20 – 40 sets/day',
      activeArtisansCount: 290,
      typicalWorkTypes: ['Terracotta Kulhad Candles', 'Botanical Wax Tablets', 'Aromatherapy Cones', 'Wax Melts']
    },
    {
      id: 'Packaging & Box Assembly',
      title: 'Bespoke Luxury Packaging',
      category: 'Corporate & Gifting',
      icon: Package,
      image: luxuryPackagingImg,
      description: 'Rigid box wrapping, silk ribbon bows tying, potli bag closure, and luxury hamper component assembly.',
      avgPieceRate: '₹12 – ₹35 / unit',
      dailyCapacity: '50 – 120 units/day',
      activeArtisansCount: 340,
      typicalWorkTypes: ['Wedding Hamper Assembly', 'Silk Ribbon Finishing', 'Handmade Paper Boxes', 'Brocade Potlis']
    },
    {
      id: 'Macrame & Weaving',
      title: 'Macrame, Crochet & Knotting',
      category: 'Textile Living',
      icon: Layers,
      image: macrameWeavingImg,
      description: 'Intricate cotton cord knotting, boho wall hangings, table coasters, bottle bags, and crochet motifs.',
      avgPieceRate: '₹30 – ₹120 / piece',
      dailyCapacity: '10 – 20 pieces/day',
      activeArtisansCount: 210,
      typicalWorkTypes: ['Cotton Coasters', 'Boho Bottle Sleeves', 'Plant Hanger Accents', 'Crochet Appliques']
    }
  ];

  const currentSkill = skillsList.find(s => s.id === selectedSkill) || skillsList[0];

  return (
    <section className="py-16 sm:py-20 bg-[#F3EDE2] border-b border-[#E8DFD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#88241D] bg-[#F6EAE4] px-3 py-1 rounded-full border border-[#EACEC1]">
              Supported Skill Ecosystem
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-display text-[#251D1A] mt-3 tracking-tight">
              Crafts We Power from Home
            </h2>
            <p className="text-sm text-[#6B5E57] mt-1.5 max-w-xl">
              From delicate needlework to luxury festive packaging, our decentralized workforce delivers high-touch perfection.
            </p>
          </div>

          <div className="text-xs font-medium text-[#6B5E57]">
            <span className="font-bold text-[#88241D]">1,900+</span> Verified Home Makers Active
          </div>
        </div>

        {/* Skill Category Selector Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {skillsList.map((skill) => {
            const IconComponent = skill.icon;
            const isSelected = selectedSkill === skill.id;
            return (
              <button
                key={skill.id}
                onClick={() => setSelectedSkill(skill.id)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 transition-all whitespace-nowrap shrink-0 border ${
                  isSelected
                    ? 'bg-[#88241D] text-white border-[#88241D] shadow-sm'
                    : 'bg-white text-[#251D1A] border-[#E8DFD3] hover:bg-[#FAF7F2]'
                }`}
              >
                <IconComponent className={`w-4 h-4 ${isSelected ? 'text-[#FAF7F2]' : 'text-[#C85A32]'}`} />
                <span>{skill.id}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Skill Highlight Showcase Card */}
        <div className="mt-8 bg-white rounded-3xl p-6 sm:p-8 border border-[#E8DFD3] shadow-md grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Visual Showcase */}
          <div className="lg:col-span-5 relative rounded-2xl overflow-hidden aspect-4/3 bg-[#FAF7F2] border border-[#E8DFD3]">
            <img 
              src={currentSkill.image} 
              alt={currentSkill.title} 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-[#251D1A]/70 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-3 right-3 text-white">
              <span className="text-[10px] font-bold uppercase tracking-wider bg-[#88241D] px-2 py-0.5 rounded">
                {currentSkill.category}
              </span>
              <p className="font-display font-bold text-sm sm:text-base mt-1">{currentSkill.title}</p>
            </div>
          </div>

          {/* Details & Capacity */}
          <div className="lg:col-span-7 space-y-5">
            <div>
              <h3 className="text-2xl font-bold font-display text-[#251D1A]">
                {currentSkill.title}
              </h3>
              <p className="text-sm text-[#6B5E57] mt-2 leading-relaxed">
                {currentSkill.description}
              </p>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-3 gap-3">
              <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#E8DFD3]">
                <p className="text-[11px] text-[#6B5E57]">Piece Payout Rate</p>
                <p className="text-sm sm:text-base font-bold text-[#88241D] mt-0.5">{currentSkill.avgPieceRate}</p>
              </div>
              <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#E8DFD3]">
                <p className="text-[11px] text-[#6B5E57]">Daily Home Output</p>
                <p className="text-sm sm:text-base font-bold text-[#C85A32] mt-0.5">{currentSkill.dailyCapacity}</p>
              </div>
              <div className="p-3 bg-[#FAF7F2] rounded-xl border border-[#E8DFD3]">
                <p className="text-[11px] text-[#6B5E57]">Verified Artisans</p>
                <p className="text-sm sm:text-base font-bold text-[#3B6B4C] mt-0.5">{currentSkill.activeArtisansCount} makers</p>
              </div>
            </div>

            {/* Work Types Chips */}
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#251D1A] mb-2">
                Common B2B Batch Requirements:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {currentSkill.typicalWorkTypes.map((item) => (
                  <span 
                    key={item}
                    className="text-xs bg-[#F3EDE2] text-[#251D1A] px-3 py-1 rounded-lg border border-[#E4D9C8] font-medium"
                  >
                    ✓ {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Action */}
            <div className="pt-2 flex items-center gap-3">
              <button
                onClick={() => {
                  setCurrentRole('business');
                  setActiveBusinessTab('create_order');
                }}
                className="btn-primary px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2"
              >
                <span>Hire {currentSkill.id} Artisans</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
