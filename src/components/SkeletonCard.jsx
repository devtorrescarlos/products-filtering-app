import React from "react";

export default function SkeletonCard() {
  return (
    <div className="group animate-pulse bg-white rounded-xl overflow-hidden border border-gray-200 flex flex-col h-full">
     
      <div className="relative w-full aspect-square bg-gray-300 rounded-lg mx-auto mb-4 overflow-hidden">
        <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent animate-[shimmer_1.5s_infinite]"></div>
      </div>

   
      <div className="bg-gray-200 px-2 py-1 rounded-lg text-[12px] mb-4 w-[100px] ml-4 h-6"></div>

    
      <div className="p-4 space-y-3 flex flex-col flex-grow">
        <div className="h-4 bg-gray-200 rounded"></div>
        <div className="h-4 bg-gray-200 rounded w-3/4"></div>

        <div className="flex items-center space-x-1 mt-2">
          <div className="h-4 bg-gray-200 rounded w-16"></div>
        </div>

        <div className="h-6 bg-gray-200 rounded w-20 mt-2"></div>

        <div className="mt-auto pt-4">
          <div className="h-10 bg-gray-200 rounded-lg"></div>
        </div>
      </div>
    </div>
  );
}
