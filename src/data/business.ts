import serviceBathroomImg from '../assets/images/service_bathroom_fit_1795887825784.jpg';
import serviceBoilerImg from '../assets/images/service_boiler_heating_1795887826026.jpg';
import serviceRadiatorsImg from '../assets/images/service_radiators_1795887826504.jpg';
import serviceTapsShowersImg from '../assets/images/service_taps_showers_1795887827040.jpg';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  enquiryValue: string;
  imageSrc?: string;
  imageAlt?: string;
  iconName: 'wrench' | 'flame' | 'thermometer' | 'bath' | 'waves' | 'droplets';
}

export const BUSINESS_INFO = {
  name: 'R.A.M Plumbing & Heating Solutions',
  shortName: 'R.A.M',
  tagline: 'Plumbing & Heating Solutions',
  category: 'Plumbing & Heating Services',
  location: 'Newtownabbey, Belfast, United Kingdom',
  shortLocation: 'Newtownabbey, Belfast',
  serviceArea: 'Belfast and surrounding areas',
  phoneDisplay: '+44 7375 946644',
  phoneHref: 'tel:+447375946644',
  whatsappHref: 'https://wa.me/447375946644',
  email: 'plumbing.rossmccrea@gmail.com',
  emailHref: 'mailto:plumbing.rossmccrea@gmail.com',
  availability: '24/7 Emergency Call-outs',
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'general-plumbing',
    number: '01',
    title: 'General Plumbing Repairs',
    description:
      'Reliable assistance with everyday plumbing problems and repairs.',
    enquiryValue: 'General Plumbing Repairs',
    iconName: 'wrench',
  },
  {
    id: 'boiler-installation',
    number: '02',
    title: 'Boiler Installation & Replacement',
    description:
      'Boiler installation and replacement services for your heating requirements.',
    enquiryValue: 'Oil Fired Boiler Installation / Replacement',
    imageSrc: serviceBoilerImg,
    imageAlt:
      'Modern white condensing boiler installation with neatly aligned copper pipework and pressure gauge',
    iconName: 'flame',
  },
  {
    id: 'heating-radiators',
    number: '03',
    title: 'Heating Systems & Radiators',
    description:
      'Heating system and radiator services to help keep your property comfortable.',
    enquiryValue: 'Heating Systems & Radiators',
    imageSrc: serviceRadiatorsImg,
    imageAlt:
      'Modern white vertical column radiator with brushed chrome thermostatic valve in a bright room',
    iconName: 'thermometer',
  },
  {
    id: 'bathroom-installation',
    number: '04',
    title: 'Bathroom Installation',
    description:
      'Professional bathroom installation services, creating modern and functional spaces.',
    enquiryValue: 'Bathroom Installation',
    imageSrc: serviceBathroomImg,
    imageAlt:
      'Contemporary fitted bathroom featuring wall-hung vanity basin, geometric wall tiles, and walk-in shower',
    iconName: 'bath',
  },
  {
    id: 'power-flushing',
    number: '05',
    title: 'Power Flushing',
    description: 'Heating system power flushing services.',
    enquiryValue: 'Power Flushing',
    iconName: 'waves',
  },
  {
    id: 'taps-showers',
    number: '06',
    title: 'Taps & Electric Showers',
    description:
      'Installation and repair services for taps and electric showers.',
    enquiryValue: 'Taps & Electric Showers',
    imageSrc: serviceTapsShowersImg,
    imageAlt:
      'Close-up of a brushed chrome basin mixer tap with clear running water over a ceramic sink',
    iconName: 'droplets',
  },
];

export const ENQUIRY_SERVICES: string[] = [
  'General Plumbing Repairs',
  'Oil Fired Boiler Installation / Replacement',
  'Boiler Repairs',
  'Heating Systems & Radiators',
  'Bathroom Installation',
  'Power Flushing',
  'Taps & Electric Showers',
  'Domestic & Commercial Plumbing',
  '24/7 Emergency Call-out',
];
