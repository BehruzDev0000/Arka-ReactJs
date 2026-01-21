import './hero.css'
function Hero(){
    return (
        <>
            <section className="bg-[#F2AE4D] h-[689px] pt-[165px] hero-section">
                <div className="containers flex items-center justify-between">
                    <div className='max-w-[500px]'>
                        <h2 className='text-[#011F3A] text-[48px]'>Fast and easy custom boxes your customers will love</h2>
                        <div className='max-w-[277px] mt-[33px]'>
                            <p className='text-[#011F3A] text-[15px] leading-[24px]'>Fastest turnaround. Best prices instantly. Dieline design help available.</p>
                            <button className='cursor-pointer mt-[14px] py-[19px] px-[29px] bg-[#3D5675] rounded-[44px] text-white font-bold text-[14px] leading-[18px] tracking-[1.96px] uppercase border-[1px] border-transparent hover:border-white transition hover:bg-white hover:text-[#3D5675]'>Start your design</button>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
export default Hero
