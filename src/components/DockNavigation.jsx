import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { Home, Users, Briefcase, Info} from "lucide-react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Dock from "../../@/components/Dock";
import { useNavigate } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

export default function DockNavigation() {
  const dockWrapperRef = useRef(null);
  const navigate = useNavigate();

  const items = [
    { icon: <Home size={18} />, label: "Home", onClick: () => navigate("/") },
    { icon: <Users size={18} />, label: "Teams", onClick: () => navigate("/teams") },
    { icon: <Briefcase size={18} />, label: "Career", onClick: () => navigate("/career") },
    { icon: <Info size={18} />, label: "About", onClick: () => navigate("/about") },
  ];

  useLayoutEffect(() => {
    const dock = dockWrapperRef.current;
    if (!dock) return;
  
    gsap.set(dock, {
      y: 140,
      opacity: 0,
      pointerEvents: "none",
    });
  
    const trigger = ScrollTrigger.create({
      trigger: document.body,
      start: "top+=120vh top",
  
      onEnter: () => {
        gsap.to(dock, {
          y: 0,
          opacity: 1,
          duration: 0.5,
          ease: "power3.out",
          pointerEvents: "auto",
        });
      },
  
      onEnterBack: () => {
        gsap.to(dock, {
          y: 0,
          opacity: 1,
          duration: 0.5,
          ease: "power3.out",
          pointerEvents: "auto",
        });
      },
  
      onLeaveBack: () => {
        gsap.to(dock, {
          y: 140,
          opacity: 0,
          duration: 0.4,
          ease: "power3.in",
          pointerEvents: "none",
        });
      },
    });
  
    return () => {
      trigger.kill(); // ✅ ONLY kill THIS trigger
    };
  }, []);
  

  return (
    <div
      ref={dockWrapperRef}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[999]"
    >
      <Dock
        items={items}
        panelHeight={40}
        baseItemSize={20}
        magnification={60}
      />
    </div>
  );
}
