import {HeaderMarketIcon,HeaderAiIcon} from '../../assets/icons/icons'
import { MainLogo } from '../../assets/images/images';
import HeaderNav from '../../components/HeaderNav/HeaderNav';
function Header() {
    let navContent = ['All products', 'Inspiration', 'About'];
    return (
        <>
            <header className="flex items-center justify-between py-[19px] px-[24px]">
                <a href="/" className='inline-block'>
                    <img src={MainLogo} alt="Logo" width="85" height="24" />
                </a>
                <nav className='flex gap-[42px] items-center'>
                    <div className='flex items-center gap-[13px]'>
                        <HeaderAiIcon />
                        <a href="/" className='leading-[18px] tracking-[1.96px] text-[#011F3A] text-[14px] border-b-[1px] uppercase border-b-[#011F3A]'>Start your design</a>
                    </div>
                    {
                        navContent.map((content, index) => (
                            <HeaderNav key={index} content={content} />
                        ))
                    }
                </nav>
                <div className='flex gap-[25px] items-center'>
                   <button className='text-[#011F3A] text-[14px] uppercase tracking-[1.96px] leading-[18px] cursor-pointer'>Account</button>
                   <button><HeaderMarketIcon /></button>
                </div>
            </header>
        </>
    )
}
export default Header;
