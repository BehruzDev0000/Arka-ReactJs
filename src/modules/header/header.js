import {HeaderMarketIcon,HeaderAiIcon} from './../../assets/icons/icons'
import MainLogo from './../../assets/images/Logo.svg'
function Header() {
    return (
        <>
            <header className="main-header mx-auto flex items-center justify-between py-[19px] px-[24px]">
                <a href="/" className='inline-block'>
                    <img src={MainLogo} alt="Logo" width="85" height="24" />
                </a>
                <nav className='flex gap-[42px] items-center'>
                    <div className='flex items-center gap-[13px]'>
                        <HeaderAiIcon />
                    <a href="/" className='leading-[18px] tracking-[1.96px] text-[#011F3A] text-[14px] border-b-[1px] border-b-transparent uppercase hover:border-b-[#011F3A]'>Start your design</a>
                    </div>
                    <a href="/" className='leading-[18px] tracking-[1.96px] text-[#011F3A] text-[14px] border-b-[1px] border-b-transparent uppercase hover:border-b-[#011F3A]'>All products</a>
                    <a href="/" className='leading-[18px] tracking-[1.96px] text-[#011F3A] text-[14px] border-b-[1px] border-b-transparent uppercase hover:border-b-[#011F3A]'>Inspiration</a>
                    <a href="/" className='leading-[18px] tracking-[1.96px] text-[#011F3A] text-[14px] border-b-[1px] border-b-transparent uppercase hover:border-b-[#011F3A]'>About</a>
                </nav>
                <div className='flex gap-[25px] items-center'>
                   <button className='text-[#011F3A] text-[14px] uppercase tracking-[1.96px] leading-[18px]'>Account</button>
                   <button><HeaderMarketIcon /></button>
                </div>
            </header>
        </>
    )
}
export default Header;
