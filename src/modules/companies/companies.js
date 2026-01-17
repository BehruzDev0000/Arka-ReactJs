import ShopifyLogo from './../../assets/images/shopify.png'
import AmazonLogo from './../../assets/images/amazon.png'
import EcoFriendly from './../../assets/images/eco-frie.png'
function Companies(){
    return (
        <>
        <section className="containers py-[20px]">
        <div className="flex items-center justify-between">
            <div className='flex items-center gap-4 max-w-[249px]'>
                <img src={ShopifyLogo} width={142} height={80} alt='Shopify Logo'></img>
                <strong className='text-[#A1A1A1] text-[15px] leading-[19px] tracking-[0.6px]'>Shopify Integrated</strong>
            </div>
            <div className='flex items-center gap-4 max-w-[172px]'>
                <img src={AmazonLogo} width={80} height={80} alt='Amazon Logo'></img>
                <strong className='text-[#A1A1A1] text-[15px] leading-[19px] tracking-[0.6px]'>Shopify Integrated</strong>
            </div>
            <div className='flex items-center gap-4 max-w-[208px]'>
                <img src={EcoFriendly} width={125} height={80} alt='Eco Friendly Logo'></img>
                <strong className='text-[#A1A1A1] text-[15px] leading-[19px] tracking-[0.6px]'>Shopify Integrated</strong>
            </div>
            
        </div>
        </section>  
        </>
    )
}
export default Companies