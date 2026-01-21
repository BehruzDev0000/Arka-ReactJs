import CompanyItem from './CompanyItem';
import {
  ShopifyLogo,
  AmazonLogo,
  EcoFrie,
} from '../../assets/images/images';

function Companies() {
  const allCompanies = [
    {
      logo: ShopifyLogo,
      width: 142,
      height: 80,
      parentWidth: 250,
      text: 'Shopify Integrated',
      alt: 'Shopify Logo',
    },
    {
      logo: AmazonLogo,
      width: 80,
      height: 80,
      parentWidth: 172,
      text: 'Amazon Certified',
      alt: 'Amazon Logo',
    },
    {
      logo: EcoFrie,
      width: 125,
      parentWidth: 208,
      height: 80,
      text: 'Eco Friendly',
      alt: 'Eco Friendly Logo',
    },
  ];

  return (
      <div className="flex items-center justify-between">
        {allCompanies.map((item, index) => (
          <CompanyItem key={index} item={item} />
        ))}
      </div>
  );
}

export default Companies;
