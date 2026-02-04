import React from 'react';

const AdSense = ({ slot = 'placeholder', format = 'auto', style = {} }) => {
  return (
    <div
      data-testid="adsense-placeholder"
      className="w-full h-[250px] bg-slate-800/20 animate-pulse rounded-lg flex items-center justify-center text-slate-500 text-sm border border-dashed border-slate-700"
      style={style}
    >
      <div className="text-center">
        <p className="font-semibold">Google AdSense</p>
        <p className="text-xs mt-1">Ad Slot: {slot}</p>
        <p className="text-xs text-slate-600 mt-2">Add your publisher ID to activate</p>
      </div>
    </div>
  );
};

export default AdSense;