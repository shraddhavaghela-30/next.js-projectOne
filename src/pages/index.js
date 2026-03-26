import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
export default function Home() {

  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 75)
    }
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [])
  return (
    <div className="bg-[#f7f4ed] overflow-hidden" style={{ fontFamily: "gt-super, Georgia, Cambria, 'Times New Roman', Times, serif" }}>
      {/* navbar */}
      <nav className={`${scrolled ? 'bg-white' : 'bg-[#f7f4ed]'} py-[20px] px-[20px] md:pl-[42px] lg:pl-[52px] md:pr-[50px] lg:pr-[60px] border-b border-black flex flex-row justify-between items-center sticky top-0 z-999`}>
        <Image src="/logo.png" alt="Logo" width={112} height={30} className="w-[120.87px] md:w-[125px] h-[34px] -translate-y-1 cursor-pointer" />

        <div className="flex flex-row items-center gap-4">
          <Link href="/story" className="hidden md:block text-sm mr-2.5 cursor-pointer" style={{ fontFamily: "sans-serif" }}>Our story</Link>
          <div className="hidden md:block text-sm mr-3 cursor-pointer" style={{ fontFamily: "sans-serif" }}>Membership</div>
          <div className="hidden md:block text-sm mr-2.5 cursor-pointer" style={{ fontFamily: "sans-serif" }}>Write</div>
          <div className="hidden md:block text-sm mr-2 cursor-pointer" style={{ fontFamily: "sans-serif" }}>Sign in</div>
          <button className={`${scrolled ? 'bg-[#1a8917]' : 'bg-black'} text-white rounded-full px-4 py-2 text-sm transition-colors duration-300 cursor-pointer`} style={{ fontFamily: "sans-serif" }}>Get started</button>
        </div>
      </nav>

      {/* hero section */}
      <div className="mx-6 md:mx-12 lg:mx-16 mt-[75px] lg:mt-0 md:max-w-[1192px] lg:flex lg:flex-row lg:justify-between lg:items-center lg:shrink-0 lg:max-w-full w-full lg:overflow-hidden relative lg:h-[520px]">
        <div className="flex-2">
          <div className="text-[80px] md:text-[106px] lg:text-[120px] text-[#242424] tracking-tight md:tracking-[-5.83px] lg:tracking-[-6.6px] md:max-w-[600px] lg:max-w-[682px] leading-18 md:leading-[95px] lg:leading-[100px] mb-8">Human stories & ideas</div>

          <p className="text-[22px] text-[#242424] mb-[37px]" style={{ fontFamily: "sans-serif" }}>A place to read, write, and deepen your understanding</p>

          <button className="bg-[#1a8917] lg:bg-black text-white rounded-full px-10 py-2 mb-1 md:mb-5 text-xl cursor-pointer" style={{ fontFamily: "sans-serif" }}>Start reading</button>
        </div>

        <div className="flex-1 shrink-0">
          <Image src="/image-1.webp" alt="Hero" width={460} height={600} className="hidden lg:block object-cover h-full  -translate-y-[50%] absolute left-[60%] top-[50%]" />
        </div>
      </div>

      <ul className="flex lg:hidden flex-row items-center bg-black text-white gap-5 h-[72px] px-6 text-sm" style={{ fontFamily: "sans-serif" }}>
        <li className="cursor-pointer">About</li>
        <li className="cursor-pointer">Help</li>
        <li className="cursor-pointer">Terms</li>
        <li className="cursor-pointer">Privacy</li>
      </ul>

      <ul className="hidden lg:flex flex-row py-6 border-t border-black justify-center pr-16">
        <li className="text-sm mr-5 text-[#6b6b6b] cursor-pointer" style={{ fontFamily: "sans-serif" }}>Help</li>
        <li className="text-sm mr-5 text-[#6b6b6b] cursor-pointer" style={{ fontFamily: "sans-serif" }}>Status</li>
        <li className="text-sm mr-5 text-[#6b6b6b] cursor-pointer" style={{ fontFamily: "sans-serif" }}>About</li>
        <li className="text-sm mr-5 text-[#6b6b6b] cursor-pointer" style={{ fontFamily: "sans-serif" }}>Careers</li>
        <li className="text-sm mr-5 text-[#6b6b6b] cursor-pointer" style={{ fontFamily: "sans-serif" }}>Press</li>
        <li className="text-sm mr-5 text-[#6b6b6b] cursor-pointer" style={{ fontFamily: "sans-serif" }}>Blog</li>
        <li className="text-sm mr-5 text-[#6b6b6b] cursor-pointer" style={{ fontFamily: "sans-serif" }}>Privacy</li>
        <li className="text-sm mr-5 text-[#6b6b6b] cursor-pointer" style={{ fontFamily: "sans-serif" }}>Rules</li>
        <li className="text-sm mr-5 text-[#6b6b6b] cursor-pointer" style={{ fontFamily: "sans-serif" }}>Terms</li>
        <li className="text-sm mr-5 text-[#6b6b6b] cursor-pointer" style={{ fontFamily: "sans-serif" }}>Text to speech</li>
      </ul>

    </div>
  );
}

