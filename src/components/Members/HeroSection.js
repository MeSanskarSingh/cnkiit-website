import Image from 'next/image';
import React from 'react'

export default function HeroSection ()  {
  return (
    <section className="px-4 py-35">
        <div className="max-w-6xl mx-auto rounded-xl overflow-hidden w-full ">
            <Image 
            src="/OurNinjasLanding.png"
            alt="missing"
            width={1200}
            height={0}
            className ="object-cover w-full [mask-image:linear-gradient(to_bottom,black_50%,transparent_100%)]"
            priority
            />

             <div className="py-8 px-8">
                <Image 
                src="/OUR NINJAS.png"
                alt="missed"
                width={350}
                height={60}
                className="object-contain"
                />
                <h2 className="text-xl font-semibold py-3 text-[rgba(255,255,255,0.43)]">Meet the most talented, creative, and fun-loving team</h2>
            </div>
            
        </div> 
        
    </section>
  )
}
