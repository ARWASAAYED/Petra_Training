import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { LayoutGrid, Star, Tag } from 'lucide-react';

// Image component matching HomeCategories style
const CategoryImage = ({ image, name }) => {
  const [src, setSrc] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    setSrc(null);
    setError(false);

    if (!image || image === '00' || image === '' || image === 'null' || image === 'undefined') {
      setError(true);
      return;
    }

    const clean = image.replace(/["'[\]\\]/g, '').trim();
    if (!clean) {
      setError(true);
      return;
    }

    const url = clean.startsWith('http') ? clean : `/uploads/${clean}`;

    if (!url.startsWith('http')) {
      fetch(url, {
        headers: { 'ngrok-skip-browser-warning': '69420' }
      })
        .then(res => {
          if (!res.ok) throw new Error('404');
          return res.blob();
        })
        .then(blob => {
          const blobUrl = URL.createObjectURL(blob);
          setSrc(blobUrl);
        })
        .catch(() => setError(true));
    } else {
      setSrc(url);
    }

    return () => {
      if (src && src.startsWith('blob:')) {
        URL.revokeObjectURL(src);
      }
    };
  }, [image]);

  if (src && !error) {
    return (
      <img 
        src={src} 
        alt={name} 
        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        onError={() => setError(true)}
      />
    );
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-[#E0F2F2] text-[#176B87] gap-3">
       <LayoutGrid size={48} strokeWidth={1.5} />
       <span className="text-[10px] font-black uppercase tracking-widest">No Image</span>
    </div>
  );
};

const CategoryCard = ({ category }) => {
    const subcats = category.subcategories || [];
    const isActive = category.status === 'active';

    return (
        <Link 
            to={`/services?category=${encodeURIComponent(category.name)}`}
            className="group relative h-[400px] rounded-[2.5rem] flex flex-col cursor-pointer transition-all duration-500 bg-[#F0F9F9] hover:shadow-2xl hover:-translate-y-2 overflow-hidden border border-gray-100"
        >
            {/* Image - Full Width, Compact Height */}
            <div className="relative w-full h-[200px] overflow-hidden shadow-sm bg-[#E0F2F2]">
                <CategoryImage 
                    image={category.image}
                    name={category.name}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#04364A]/20 to-transparent"></div>
            </div>
            
            {/* Content */}
            <div className="flex-1 flex flex-col p-6 items-center text-center">
                <h3 className="text-xl font-black tracking-tight mb-2 text-[#04364A] group-hover:text-[#176B87] transition-colors line-clamp-1">
                    {category.name}
                </h3>
                
                {/* Rating */}
                <div className="flex items-center gap-1.5 mb-3 justify-center">
                    {category.rating > 0 ? (
                        <>
                            <div className="flex gap-0.5 text-[#FFB000]">
                                {[1,2,3,4,5].map(star => (
                                    <Star 
                                        key={star} 
                                        size={10} 
                                        fill={star <= Math.round(category.rating || 0) ? 'currentColor' : 'none'} 
                                        className={star <= Math.round(category.rating || 0) ? '' : 'text-gray-300'}
                                    />
                                ))}
                            </div>
                            <span className="text-[10px] font-black text-[#04364A]/40">({category.rating})</span>
                        </>
                    ) : (
                        <span className="text-[10px] font-bold uppercase tracking-wider text-gray-300">New</span>
                    )}
                </div>

                {/* Subcategories - Header + List */}
                <div className="w-full mt-2 mb-4">
                    {subcats.length > 0 ? (
                        <>
                            <p className="text-[9px] font-black text-[#176B87] uppercase tracking-widest mb-3 opacity-60">Subcategories</p>
                            <div className="flex flex-wrap justify-center gap-1.5">
                                {subcats.slice(0, 3).map(sub => (
                                    <span key={sub.id} className="text-[9px] px-2 py-0.5 bg-white text-[#176B87] rounded-full border border-[#176B87]/10 font-bold group-hover:bg-[#176B87] group-hover:text-white transition-all duration-300">
                                        {sub.name}
                                    </span>
                                ))}
                                {subcats.length > 3 && (
                                    <span className="text-[9px] px-2 py-0.5 bg-white text-gray-400 rounded-full border border-gray-100 font-bold">
                                        +{subcats.length - 3}
                                    </span>
                                )}
                            </div>
                        </>
                    ) : (
                        <p className="text-xs font-medium text-gray-400 line-clamp-1 italic italic">
                            {category.description || "No subcategories"}
                        </p>
                    )}
                </div>
            </div>
        </Link>
    );
};

export default CategoryCard;
