import Image from "next/image"
export default function Story() {
    return (
        <div className="bg-[#242424]">
            <nav className='py-6 pr-6 pl-8 flex flex-row items-center justify-between border-b border-white'>
                <Image src="/logo-black.png" alt="Logo" width={112} height={25} className="w-[112px] md:w-[125px] h-[34px] -translate-y-1 cursor-pointer" />
                <div className="flex flex-row items-center gap-1">
                    <button className={`text-white rounded-full px-3 py-[5px] text-sm border border-white cursor-pointer whitespace-nowrap`} style={{ fontFamily: "sans-serif" }}>Sign in</button>
                    <button className={`text-[#242424] bg-white rounded-full px-3 py-[5px] text-sm cursor-pointer whitespace-nowrap`} style={{ fontFamily: "sans-serif" }}>Sign up</button>
                </div>
            </nav>

            <div className="pt-20 lg:pt-[120px] px-5 md:px-8 pb-22 lg:pb-[144px]" style={{ fontFamily: "gt-super, Georgia, Cambria, 'Times New Roman', Times, serif" }}>
                <h2 className="text-white text-[48px] md:text-[70px] lg:text-[85px] leading-[52px] md:leading-[74px] lg:leading-[88px] tracking-[-1.92px] md:tracking-[-3.5px] lg:tracking-[-4.675px] mb-[40px] lg:max-w-[576px]">Everyone has a story to tell</h2>

                <p className="text-white text-[21px] leading-[32px] tracking-[-0.063px] lg:max-w-[675px]">Medium is a home for human stories and ideas. Here, anyone can share knowledge and wisdom with the world—without having to build a mailing list or a following first. The internet is noisy and chaotic; Medium is quiet yet full of insight. It’s simple, beautiful, collaborative, and helps you find the right readers for whatever you have to say.</p>
                <br />
                <br />
                <div className=" lg:max-w-[675px]">
                    <span className="text-white text-[28px] leading-[40px] tracking-[-0.252px] bg-white/20 font-[300]" style={{fontFamily: 'sohne, "Helvetica Neue", Helvetica, Arial, sans-serif'}}>Ultimately, our goal is to deepen our collective understanding of the world through the power of writing.</span>
                </div>
                <br/>
                <br/>
                <p className="text-white text-[21px] leading-[32px] tracking-[-0.063px] lg:max-w-[675px]" style={{ fontFamily: "gt-super, Georgia, Cambria, 'Times New Roman', Times, serif" }}>We believe that what you read and write matters. Words can divide or empower us, inspire or discourage us. In a world where the most sensational and surface-level stories often win, we’re building a system that rewards depth, nuance, and time well spent. A space for thoughtful conversation more than drive-by takes, and substance over packaging.</p>
                <br/>
                <br/>
                <p className="text-white text-[21px] leading-[32px] tracking-[-0.063px] lg:max-w-[675px]" style={{ fontFamily: "gt-super, Georgia, Cambria, 'Times New Roman', Times, serif" }}>Over 100 million people connect and share their wisdom on Medium every month. They’re software developers, amateur novelists, product designers, CEOs, and anyone burning with a story they need to get out into the world. They write about what they’re working on, what’s keeping them up at night, what they’ve lived through, and what they’ve learned that the rest of us might want to know too.</p>
                <br/>
                <br/>
                <p className="text-white text-[21px] leading-[32px] tracking-[-0.063px] lg:max-w-[675px]" style={{ fontFamily: "gt-super, Georgia, Cambria, 'Times New Roman', Times, serif" }}>Instead of selling ads or selling your data, we’re supported by a growing community of over a million <a href="#" className="underline">Medium members</a> who believe in our mission. If you’re new here, <a href="#" className="underline">start reading</a>. Dive deeper into whatever matters to you. Find a post that helps you learn something new, or reconsider something familiar—and then <a href="#" className="underline">write your story</a>.</p>
            </div>

            <div className="pt-8 lg:pt-[56px] px-5 lg:px-8 pb-10 lg:pb-16 flex flex-row justify-between border-t border-[rgb(242,242,242)] hover:bg-white transition-colors duration-300 group">
                <button className="text-[32px] lg:text-[70px] tracking-[-1.12px] lg:tracking-[-3.5px] leading-[36px] lg:leading-[74px] text-white  group-hover:text-[#242424] transition-colors duration-300" style={{fontFamily: 'gt-super, Georgia, Cambria, "Times New Roman", Times, serif'}}>Start reading</button>
                <span className="text-white text-[32px] lg:text-[70px] tracking-[-1.12px] lg:tracking-[-3.5px] leading-[36px] lg:leading-[74px]  group-hover:text-[#242424] transition-colors duration-300">→</span>
            </div>

            <div className="pt-8 lg:pt-[56px] px-5 lg:px-8 pb-10 lg:pb-16 flex flex-row justify-between border-t border-[rgb(242,242,242)] hover:bg-white transition-colors duration-300 group">
                <button className="text-[32px] lg:text-[70px] tracking-[-1.12px] lg:tracking-[-3.5px] leading-[36px] lg:leading-[74px] text-white  group-hover:text-[#242424] transition-colors duration-300" style={{fontFamily: 'gt-super, Georgia, Cambria, "Times New Roman", Times, serif'}}>Start writing</button>
                <span className="text-white text-[32px] lg:text-[70px] tracking-[-1.12px] lg:tracking-[-3.5px] leading-[36px] lg:leading-[74px]  group-hover:text-[#242424] transition-colors duration-300">→</span>
            </div>

            <div className="pt-8 lg:pt-[56px] px-5 lg:px-8 pb-10 lg:pb-16 flex flex-row justify-between border-t border-[rgb(242,242,242)] hover:bg-white transition-colors duration-300 group">
                <button className="text-[32px] lg:text-[70px] tracking-[-1.12px] lg:tracking-[-3.5px] leading-[36px] lg:leading-[74px] text-white  group-hover:text-[#242424] transition-colors duration-300" style={{fontFamily: 'gt-super, Georgia, Cambria, "Times New Roman", Times, serif'}}>Become a member</button>
                <span className="text-white text-[32px] lg:text-[70px] tracking-[-1.12px] lg:tracking-[-3.5px] leading-[36px] lg:leading-[74px]  group-hover:text-[#242424] transition-colors duration-300">→</span>
            </div>

            <div className="bg-white p-6 flex flex-col lg:flex-row justify-center lg:justify-between items-center">
                <Image src="/logo.png" alt="Logo" width={112} height={25} className="w-[120.87px] md:w-[125px] h-[32px] -translate-y-1 cursor-pointer" />
                <ul className="p-2 flex flex-row">
                    <li className="text-[11px] underline cursor-pointer" style={{fontFamily: 'sohne, "Helvetica Neue", Helvetica, Arial, sans-serif'}}>About</li>
                    <li className="ml-2 text-[11px] underline cursor-pointer" style={{fontFamily: 'sohne, "Helvetica Neue", Helvetica, Arial, sans-serif'}}>Terms</li>
                    <li className="ml-2 text-[11px] underline cursor-pointer" style={{fontFamily: 'sohne, "Helvetica Neue", Helvetica, Arial, sans-serif'}}>Privacy</li>
                    <li className="ml-2 text-[11px] underline cursor-pointer" style={{fontFamily: 'sohne, "Helvetica Neue", Helvetica, Arial, sans-serif'}}>Help</li>
                    <li className="ml-2 text-[11px] underline cursor-pointer" style={{fontFamily: 'sohne, "Helvetica Neue", Helvetica, Arial, sans-serif'}}>Teams</li>
                    <li className="ml-2 text-[11px] underline cursor-pointer" style={{fontFamily: 'sohne, "Helvetica Neue", Helvetica, Arial, sans-serif'}}>Press</li>
                </ul>

            </div>
        </div>
    )
}