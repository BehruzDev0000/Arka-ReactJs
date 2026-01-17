import EcoFriendly from './../../assets/images/eco-friendly.png'
import FullOutside from './../../assets/images/full-outside.png'
import Proofing from './../../assets/images/proofing.png'
function Advantage(){
    return (
            <>
            <section className="pt-[158px] bg-[#EEEEEE] pb-[142px]">
                <div className="mx-auto px-[42px] max-w-[1200px]">
                    <h2 className="font-bold text-[#011F3A] text-[32px] leading-[41px]]">The Arka advantage</h2>
                    <div className="flex items-center justify-between mt-[82px]">
                        <div className="max-w-[254px]">
                            <img src={EcoFriendly} width={254} height={254} alt='Eco Friendly' />
                            <div className='mt-[53px]'>
                                <h3 className='text-[#011F3A] text-[18px] leading-[23px] font-bold'>Eco-Friendly Material</h3>
                                <p className='mt-[12px] text-[#A1A1A1] text-[15px] leading-[24px]'>Order as little as 10, giving you the lowest minimums in the industry at the best prices.</p>
                            </div>
                        </div>
                        <div className="max-w-[254px]">
                            <img src={FullOutside} width={254} height={254} alt='Eco Friendly' />
                            <div className='mt-[53px]'>
                                <h3 className='text-[#011F3A] text-[18px] leading-[23px] font-bold'>Full Outside Print</h3>
                                <p className='mt-[12px] text-[#A1A1A1] text-[15px] leading-[24px]'>Design what you want - no extra cost! Prices include 100% exterior print, change design whenever!</p>
                            </div>
                        </div>
                        <div className="max-w-[254px]">
                            <img src={Proofing} width={254} height={254} alt='Eco Friendly' />
                            <div className='mt-[53px]'>
                                <h3 className='text-[#011F3A] text-[18px] leading-[23px] font-bold'>Proofing</h3>
                                <p className='mt-[12px] text-[#A1A1A1] text-[15px] leading-[24px]'>After you order, our internal designers help make sure your designs are 100% ready for printing!</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            </>
    )
}
export default Advantage