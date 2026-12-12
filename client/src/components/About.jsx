import { Disclosure, Transition } from '@headlessui/react'
import { ChevronUpIcon } from 'lucide-react'

const About = () => {
  const faqs = [
    {
      question: "What is your return policy?",
      answer: "We offer a 30-day return policy for all unused items in their original packaging."
    },
    {
      question: "How long does shipping take?",
      answer: "Shipping typically takes 3-5 business days for domestic orders and 7-14 days for international orders."
    },
    {
      question: "Do you offer international shipping?",
      answer: "Yes, we ship to most countries worldwide. Shipping costs and delivery times may vary depending on the destination."
    },
    {
      question: "How can I track my order?",
      answer: "Once your order is shipped, you'll receive a tracking number via email that you can use to monitor your package's progress."
    }
  ]
  return (
    <div>
      <div className="wrapper">
          <div className="hero-sec bg-[url('https://jameshewittperformance.com/wp-content/uploads/2020/04/Why-we-need-digital-grammar.jpg')] bg-cover bg-no-repeat bg-center h-[500px]">

          </div>

          <div className="div relative md:mx-14 mx-8 lg:mx-20 mt-20 mb-10 flex justify-center" data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="100">
            <div className=' absolute max-md:hidden top-[50%] translate-y-[-50%] py-4 md:py-6 lg:py-8 rounded-xl md:px-12 px-8 lg:px-16 left-[50%] bg-white text-black translate-x-[-50%]'>
              <div className=' flex justify-evenly items-center'>
                <img src="https://weiboo.pixcelsthemes.com/weiboo/assets/images/banner/wvbo-icon.png" alt="" />
                <p>Since From 2019</p>
                <img src="https://weiboo.pixcelsthemes.com/weiboo/assets/images/banner/wvbo-icon.png" alt="" />
              </div>
              <p className=' md:text-3xl text-2xl lg:text-4xl font-[700] font-sans'>About Our Story</p>
            </div>
           <div className='flex items-center max-md:flex-col gap-8'>
           <div className="img w-full">
              <img src="https://i01.fotocdn.net/s128/6891128a77e60d0f/public_pin_m/2904928306.jpg" className='w-full aspect-square' alt="" />
            </div>
            <div className="img w-full">
              <img src="https://i.pinimg.com/originals/81/93/63/8193631345e9a3b1de76b09b311dcaa3.jpg" className='w-full aspect-square' alt="" />
            </div>
           </div>
          </div>

          <div className=' flex justify-center items-center gap-8 max-md:flex-col max-md:w-[85%] lg:gap-16 max-xl:max-w-4xl max-lg:max-w-2xl xl:max-w-6xl mx-auto'>
            <p data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="100" className=' text-base text-gray-600 font-[300] font-sans'>Publish your eCommerce site quickly with our easy-to-use builder— no coding required. Migrate your items from your point of sale system or turn your Instagram feed into a shop site and start selling fast. Square Online works for all kinds of businesses—retail, restaurants, services without costly customization or add ons. Get orders to your customers in of ways by offering shipping, pickup, delivery, and even QR code ordering</p>
            <p data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="200" className=' text-base text-gray-600 font-[300] font-sans'>Expand your reach and sell more using seamless integrations Google, Instagram, Facebook, and more. Built- in SEO tools make easy for shoppers to find your business on search engines. Get access to the entire suite of integrated Square solutions help run your business. Integration between Square Online and all Square point of sale systems makes inventory management Subscribe to Square Marketing and easily send email to your customers.</p>
          </div>

          <div className="about-sec-1 mt-20 flex max-[900px]:flex-col max-[900px]:w-[90%] mx-auto justify-center items-center gap-10">
            <div className="img min-[900px]:w-[40%] w-full" data-aos="fade-right" data-aos-duration="1000" data-aos-delay="100">
              <img src="https://www.icases.ru/upload/iblock/1fb/1fbd435a36c323093b14335ec27fb783.jpg" className='w-[600px] max-[900px]:w-full rounded-lg aspect-square' alt="" />
            </div>
            <div className='min-[900px]:w-[40%] w-full' data-aos="fade-left" data-aos-duration="1000" data-aos-delay="100">
            <div className=' flex justify-evenly w-[200px] lg:mt-8 md:mt-6 mt-4 xl:mt-10 lg:mb-4 mb-2 xl:mb-6 items-center'>
                <img src="https://weiboo.pixcelsthemes.com/weiboo/assets/images/banner/wvbo-icon.png" alt="" />
                <p>Features #01</p>
                <img src="https://weiboo.pixcelsthemes.com/weiboo/assets/images/banner/wvbo-icon.png" alt="" />
              </div>
              <h2 className=' lg:text-4xl md:text-3xl text-2xl xl:text-5xl font-bold font-sans'>Solutions That Work Together</h2>
              <p className=' font-[300] text-gray-600 max-[500px]:text-sm text-base xl:text-lg lg:mt-8 md:mt-6 mt-4 xl:mt-10 lg:mb-4 mb-2 xl:mb-6'>Publish your eCommerce site quickly with our easy-to-use store builder— no coding required. Migrate your items from your point of sale system or turn your Instagram feed into a shopping site and start selling fast. Square Online works for all kinds of businesses—retail, restaurants, services.</p>
              <button className=' px-6 py-2 bg-orange-500 text-white text-lg font-bold mt-2 hover:bg-black hover:text-white duration-300 transition-all'>Get in touch</button>
            </div>
          </div>

          <div className="about-sec-1 mt-20 flex max-[900px]:flex-col max-[900px]:w-[90%] mx-auto justify-center items-center gap-10">
            <div className='min-[900px]:w-[40%] w-full' data-aos="fade-right" data-aos-duration="1000" data-aos-delay="100">
            <div className=' flex justify-evenly w-[200px] mt-10 mb-6 items-center'>
                <img src="https://weiboo.pixcelsthemes.com/weiboo/assets/images/banner/wvbo-icon.png" alt="" />
                <p>Features #02</p>
                <img src="https://weiboo.pixcelsthemes.com/weiboo/assets/images/banner/wvbo-icon.png" alt="" />
              </div>
              <h2 className=' lg:text-4xl md:text-3xl text-2xl xl:text-5xl font-bold font-sans'>All Kinds of Payments Securely</h2>
              <p className=' font-[300] text-gray-600 text-base xl:text-lg lg:mt-8 md:mt-6 mt-4 xl:mt-10 lg:mb-4 mb-2 xl:mb-6'>Publish your eCommerce site quickly with our easy-to-use store builder— no coding required. Migrate your items from your point of sale system or turn your Instagram feed into a shopping site and start selling fast. Square Online works for all kinds of businesses—retail, restaurants, services.</p>
              <button className=' px-6 py-2 bg-orange-500 text-white text-lg font-bold mt-2 hover:bg-black hover:text-white duration-300 transition-all'>Get in touch</button>
            </div>
            <div data-aos="fade-left" data-aos-duration="1000" data-aos-delay="100" className="img min-[900px]:w-[40%] w-full">
              <img src="https://res.cloudinary.com/dvshyja15/image/upload/v1737829321/jnszyvrhuiwpv80m02mz.jpg" className='w-[600px] rounded-lg aspect-square' alt="" />
            </div>
          </div>


<div className="stats">
           <div className=" p-8 min-h-[350px] flex items-center justify-center font-sans">
  <div className="bg-white shadow-[0_4px_24px_-8px_rgba(0,0,0,0.2)] grid lg:grid-cols-4 sm:grid-cols-2 sm:gap-24 gap-12 rounded-3xl px-20 py-10">
    <div className="text-center" data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="100">
      <h3 className="text-gray-800 text-4xl font-extrabold">5.4<span className="text-blue-600">M+</span></h3>
      <p className="text-gray-500 text-base font-semibold mt-3">Total Users</p>
    </div>
    <div className="text-center" data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="200">
      <h3 className="text-gray-800 text-4xl font-extrabold">$80<span className="text-blue-600">K</span></h3>
      <p className="text-gray-500 text-base font-semibold mt-3">Revenue</p>
    </div>
    <div className="text-center" data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="300">
      <h3 className="text-gray-800 text-4xl font-extrabold">100<span className="text-blue-600">K</span></h3>
      <p className="text-gray-500 text-base font-semibold mt-3">Engagement</p>
    </div>
    <div className="text-center" data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="400">
      <h3 className="text-gray-800 text-4xl font-extrabold">99.9<span className="text-blue-600">%</span></h3>
      <p className="text-gray-500 text-base font-semibold mt-3">Server Uptime</p>
    </div>
  </div>
</div>

<div className="FAQ-Section" data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="100">
            <div className="w-full max-w-4xl mx-auto px-4 py-16">
      <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
      <div className="grid grid-cols-1 gap-6">
        {faqs.map((faq, index) => (
          <Disclosure key={index}>
            {({ open }) => (
              <div className="bg-white rounded-lg shadow-md overflow-hidden transition-all duration-300 ease-in-out hover:shadow-lg">
                <Disclosure.Button className="flex justify-between w-full px-4 py-4 text-left text-lg font-medium text-primary focus:outline-none focus-visible:ring focus-visible:ring-primary focus-visible:ring-opacity-75">
                  <span>{faq.question}</span>
                  <ChevronUpIcon
                    className={`${
                      open ? 'transform rotate-180' : ''
                    } w-5 h-5 text-primary`}
                  />
                </Disclosure.Button>
                <Transition
                  enter="transition duration-100 ease-out"
                  enterFrom="transform scale-95 opacity-0"
                  enterTo="transform scale-100 opacity-100"
                  leave="transition duration-75 ease-out"
                  leaveFrom="transform scale-100 opacity-100"
                  leaveTo="transform scale-95 opacity-0"
                >
                  <Disclosure.Panel className="px-4 py-4 text-sm text-muted-foreground">
                    {faq.answer}
                  </Disclosure.Panel>
                </Transition>
              </div>
            )}
          </Disclosure>
        ))}
      </div>
    </div>
                                            
            </div>

            </div>
      </div>
    </div>
  )
}

export default About