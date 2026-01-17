import DesignOrder from './../../assets/images/design-orderbox.png'
import DesignProof from './../../assets/images/approve-designs.png'
import  DesignPrint from './../../assets/images/weproof.png'
function Workflow() {
    return (<>
        <section className="bg-[#72BDA3] pt-[88px] pb-[88px] shadow-[0px_14px_44px_0px_rgba(143,143,143,0.25)]">
            <div className="containers">
                <div className="mx-auto max-w-[770px] mb-[46px]">
                    <h2 className="text-[#011F3A] text-[32px] leading-[41px]">Fast and easy custom boxes your customers will love</h2>
                </div>
                <div className="flex items-center justify-between mb-[75px]">
                    <div className="max-w-[300px] flex flex-col items-center">
                        <img src={DesignOrder} width={300} height={300} alt="Workflow " />
                        <div className='mt-[12px] flex flex-col items-center gap-[10px] text-center'>
                            <h3 className='text-[#011F3A] text-[18px] leading-[23px] tracking-[0.36px]'>You Order</h3>
                            <p className='text-[#3D5675] text-[15px] leading-[24px]'>Design and order boxes in a few clicks.</p>
                        </div>
                    </div>
                    <div className="max-w-[300px] flex flex-col items-center">
                        <img src={DesignProof} width={300} height={300} alt="Workflow " />
                        <div className='mt-[12px] flex flex-col items-center gap-[10px] text-center'>
                            <h3 className='text-[#011F3A] text-[18px] leading-[23px] tracking-[0.36px]'>You Order</h3>
                            <p className='text-[#3D5675] text-[15px] leading-[24px]'>Design and order boxes in a few clicks.</p>
                        </div>
                    </div>
                    <div className="max-w-[300px] flex flex-col items-center">
                        <img src={DesignPrint} width={300} height={300} alt="Workflow " />
                        <div className='mt-[12px] flex flex-col items-center gap-[10px] text-center'>
                            <h3 className='text-[#011F3A] text-[18px] leading-[23px] tracking-[0.36px]'>You Order</h3>
                            <p className='text-[#3D5675] text-[15px] leading-[24px]'>Design and order boxes in a few clicks.</p>
                        </div>
                    </div>
                </div>
                <div className='mx-auto w-[220px]'>
                <button className=' bg-[#3D5675] px-[25px] py-[13px] rounded-[44px] text-[#FFFFFF] font-bold texxt-[14px] leading-[18px] uppercase'>Start your design</button>
                </div>
                
            </div>
        </section>
    </>
    )
}
export default Workflow;
