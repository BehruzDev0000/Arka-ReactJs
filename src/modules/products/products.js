import CartonBox from './../../assets/images/carton-box.png'
import CustomBox from './../../assets/images/custom-box.png'
import CustomPoly from './../../assets/images/custom-poly-mailers.png'
import CustomTape from './../../assets/images/custom-tape.png'
import CustomSticker from '../../assets/images/custom-sticker.png'
import CustomTissue from './../../assets/images/custom-tissue.png'
function Products() {
    return (
        <>
            <section className="w-full bg-[#EEEEEE] pb-[120px]">
                <div className="containers">
                    <div className="flex items-center justify-between py-[57px]">
                        <h2 className="text-[#011F3A] text-[32px]">Products you can customize</h2>
                        <button className="text-white text-[14px] leading-[18px] bg-[#3D5675] rounded-[44px] tracking-[1.96px] uppercase px-[25px] py-[13px]">Browse all products</button>
                    </div>
                    <div className="grid grid-cols-3 grid-rows-2 bg-white">
                        <div className='border-r-[1px] border-[#EDEDED] border-b-[1px]'>
                            <div>
                                <img src={CartonBox} width={398} height={302} alt='Carton Box' />
                            </div>
                            <div className='px-[24px] pt-[24px]'>
                                <h2 className="text-[#011F3A] text-[18px]">Custom Carton Boxes</h2>
                                <div className='mt-[8px] flex items-center justify-between'>
                                    <div className='max-w-[209px]'>
                                        <p className='text-[#777777] text-[15px] leading-[24px]'>
                                            Create a clean brand presentation with this custom carton box.
                                        </p>
                                    </div>
                                    <div className='flex flex-col items-center'>
                                        <span className='text-[#A1A1A1] text-[15px] leading-[24px]'>Starting at:</span>
                                        <span className='text-[#A1A1A1] text-[15px] leading-[24px]'>$10.44/unit</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className='border-r-[1px] border-l-[1px] border-[#EDEDED] border-b-[1px]'>
                            <div>
                                <img src={CustomBox} width={398} height={302} alt='Custom Box' />
                            </div>
                            <div className='px-[24px] pt-[24px]'>
                                <h2 className="text-[#011F3A] text-[18px]">Custom Boxes</h2>
                                <div className='mt-[8px]'>
                                    <div className='max-w-[192px]'>
                                        <p className='text-[#777777] text-[15px] leading-[24px]'>
                                            A stylish and strong corrugated cardboard box.
                                        </p>
                                    </div>
                                    
                                </div>
                            </div>
                        </div>
                         <div className='border-l-[1px] border-[#EDEDED] border-b-[1px]'>
                            <div>
                                <img src={CustomPoly} width={398} height={302} alt='Custom Poly' />
                            </div>
                            <div className='px-[24px] pt-[24px]'>
                                <h2 className="text-[#011F3A] text-[18px]">Custom Poly Mailers</h2>
                                <div className='mt-[8px]'>
                                    <div className='max-w-[215px]'>
                                        <p className='text-[#777777] text-[15px] leading-[24px]'>
                                            A fully custom high quality self sealing poly mailer.
                                        </p>
                                    </div>
                                    
                                </div>
                            </div>
                        </div>
                          <div className='border-r-[1px] border-[#EDEDED] border-t-[1px]'>
                            <div>
                                <img src={CustomTape} width={398} height={302} alt='Custom Tape' />
                            </div>
                            <div className='px-[24px] pt-[24px]'>
                                <h2 className="text-[#011F3A] text-[18px]">Custom Tape</h2>
                                <div className='mt-[8px] flex items-center justify-between'>
                                    <div className='max-w-[197px]'>
                                        <p className='text-[#777777] text-[15px] leading-[24px]'>
                                           High quality custom tape to seal your shipping boxes during delivery.
                                        </p>
                                    </div>
                                    <div className='flex flex-col items-center'>
                                        <span className='text-[#A1A1A1] text-[15px] leading-[24px]'>Starting at:</span>
                                        <span className='text-[#A1A1A1] text-[15px] leading-[24px]'>$12.16/unit</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                         <div className='border-l-[1px] border-[#EDEDED] border-t-[1px] border-r-[1px]'>
                            <div>
                                <img src={CustomSticker} width={398} height={302} alt='Custom Sticker' />
                            </div>
                            <div className='px-[24px] pt-[24px]'>
                                <h2 className="text-[#011F3A] text-[18px]">Custom Tape</h2>
                                <div className='mt-[8px] flex items-center justify-between'>
                                    <div className='max-w-[197px]'>
                                        <p className='text-[#777777] text-[15px] leading-[24px]'>
                                           High quality custom tape to seal your shipping boxes during delivery.
                                        </p>
                                    </div>
                                    <div className='flex flex-col items-center'>
                                        <span className='text-[#A1A1A1] text-[15px] leading-[24px]'>Starting at:</span>
                                        <span className='text-[#A1A1A1] text-[15px] leading-[24px]'>$12.16/unit</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className='border-l-[1px] border-[#EDEDED] border-t-[1px]'>
                            <div>
                                <img src={CustomTissue} width={398} height={302} alt='Custom Tissue' />
                            </div>
                            <div className='px-[24px] pt-[24px]'>
                                <h2 className="text-[#011F3A] text-[18px]">Custom Tissue Paper</h2>
                                <div className='mt-[8px] flex items-center justify-between'>
                                    <div className='max-w-[169px]'>
                                        <p className='text-[#777777] text-[15px] leading-[24px]'>
                                           The perfect addition to branding your package.
                                        </p>
                                    </div>
                                    <div className='flex flex-col items-center'>
                                        <span className='text-[#A1A1A1] text-[15px] leading-[24px]'>Starting at:</span>
                                        <span className='text-[#A1A1A1] text-[15px] leading-[24px]'>$6.54/unit</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="mx-auto flex items-center justify-start mt-[46px] gap-[16px] max-w-[385px]">
                        <span className="font-bold text-[15px] leading-[24px] text-[#A1A1A1]">Need unbranded stock items?</span>
                        <button className="bg-white rounded-[44px] text-[#3D5675] text-[14px] leading-[18px] tracking-[1.96px] uppercase px-[25px] py-[13px]">Shop stock</button>
                    </div>
                </div>
            </section>
        </>
    )
}
export default Products
