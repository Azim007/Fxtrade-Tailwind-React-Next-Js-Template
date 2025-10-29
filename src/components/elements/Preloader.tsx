"use client";
import { useEffect, useState } from "react";

export default function Preloader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const handleLoad = () => setLoading(false);
    
    // Hide preloader when window is fully loaded
    if (document.readyState === "complete") {
      setLoading(false);
    } else {
      window.addEventListener("load", handleLoad);
      return () => window.removeEventListener("load", handleLoad);
    }
  }, []);

  if (!loading) return null;

  return (
        <div className="loader-wrap">
            <div className="preloader">
                <div id="handle-preloader" className="handle-preloader fixed flex items-center h-full bg-slate-900 justify-center left-0 top-0 w-full z-[9999999]">
                    <div className="animation-preloader absolute z-10">
                        <div className="spinner border-[3px] border-white border-t border-t-[rgba(255,255,255,0.0)] animate-spin rounded-full h-16 w-16 mx-auto"></div>
                    </div>  
                </div>
            </div>
        </div>
  );
}
