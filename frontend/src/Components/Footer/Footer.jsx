import { Box, Container, Divider, Flex, Image, Text } from '@chakra-ui/react'
import React from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Autoplay, FreeMode } from "swiper";
import { useNavigate } from 'react-router-dom';

const Footer = () => {
  const navigate = useNavigate();

  return (
    <>
      <Divider orientation={"horizontal"} w={"100%"} borderColor={"gray.300"} />
      <Container h={"425px"} pt={"80px"} pb={"60px"} maxW={"100%"}>
        <Flex h={"160px"} px={"148px"} maxW={"100%"}>
          <Flex direction={"row"}>

            {/* LOGO — replaced JobPanda image with text logo */}
            <Flex direction={"column"} pr={"17px"} w={"180px"} h={'100%'}>
              <Box maxH={"70px"} w={"100%"} cursor="pointer" onClick={() => navigate("/")}>
                <Text fontSize="20px" fontWeight="800" letterSpacing="-0.5px" lineHeight="1">
                  <Text as="span" color="#457eff">Digital</Text>
                  <Text as="span" color="#ff7555">Hire</Text>
                  <Text as="span" color="#1a1a2e"> Platform</Text>
                </Text>
              </Box>
              <Text mt={'20px'} textAlign={'start'} color={"#8292b4"} fontSize={"16px"} fontWeight={"400"}>
                Connect with us
              </Text>
              <Flex h={"25px"} w={'80%'} mb={"20px"} mt={'5px'}>
                <Image cursor={'pointer'} mr={'16px'} src='https://static.naukimg.com/s/0/0/i/new-homepage/facebook.svg'
                  onClick={() => window.open('https://facebook.com', '_blank')} />
                <Image cursor={'pointer'} mr={'16px'} src='https://static.naukimg.com/s/0/0/i/new-homepage/instagram.svg'
                  onClick={() => window.open('https://instagram.com', '_blank')} />
                <Image cursor={'pointer'} mr={'16px'} src='https://static.naukimg.com/s/0/0/i/new-homepage/twitter.svg'
                  onClick={() => window.open('https://twitter.com', '_blank')} />
                <Image cursor={'pointer'} src='https://static.naukimg.com/s/0/0/i/new-homepage/linkedin.svg'
                  onClick={() => window.open('https://linkedin.com', '_blank')} />
              </Flex>
            </Flex>

            {/* Column 1 */}
            <Flex direction={"column"} pl={"30px"} w={"180px"} h={'100%'}>
              {[
                { label: 'About us', path: '/about' },
                { label: 'Careers', path: '/careers' },
                { label: 'Employer home', path: '/employer' },
                { label: 'Sitemap', path: '/sitemap' },
              ].map(({ label, path }) => (
                <Text key={label} onClick={() => navigate(path)}
                  textAlign={'start'} pb={'12px'} color={'#445578'} fontSize={'16px'}
                  fontWeight={'400'} lineHeight={'20px'} cursor={'pointer'}
                  _hover={{ color: "#457eff" }}>
                  {label}
                </Text>
              ))}
            </Flex>

            {/* Column 2 */}
            <Flex direction={"column"} pl={"30px"} w={"180px"} h={'100%'}>
              {[
                { label: 'Help center', path: '/help' },
                { label: 'Summons/Notices', path: '/legal' },
                { label: 'Grievances', path: '/grievances' },
                { label: 'Report issue', path: '/report' },
              ].map(({ label, path }) => (
                <Text key={label} onClick={() => navigate(path)}
                  textAlign={'start'} pb={'12px'} color={'#445578'} fontSize={'16px'}
                  fontWeight={'400'} lineHeight={'20px'} cursor={'pointer'}
                  _hover={{ color: "#457eff" }}>
                  {label}
                </Text>
              ))}
            </Flex>

            {/* Column 3 */}
            <Flex direction={"column"} pl={"30px"} w={"180px"} h={'100%'}>
              {[
                { label: 'Privacy policy', path: '/privacy' },
                { label: 'Terms & conditions', path: '/terms' },
                { label: 'Fraud alert', path: '/fraud-alert' },
                { label: 'Trust & safety', path: '/trust' },
              ].map(({ label, path }) => (
                <Text key={label} onClick={() => navigate(path)}
                  textAlign={'start'} pb={'12px'} color={'#445578'} fontSize={'16px'}
                  fontWeight={'400'} lineHeight={'20px'} cursor={'pointer'}
                  _hover={{ color: "#457eff" }}>
                  {label}
                </Text>
              ))}
            </Flex>
          </Flex>
        </Flex>

        <Divider mx={"auto"} mt={"48px"} mb={"35px"} orientation={"horizontal"} w={"100%"} borderColor={"gray.200"} />

        <Flex h={"45px"} px={"148px"} maxW={"100%"}>
          <Flex mr={'30px'} w={'480px'} h={'100%'}>
            {/* Replaced infoedge logo with platform text */}
            <Text fontSize="15px" fontWeight="800" letterSpacing="-0.3px" display="flex" alignItems="center">
              <Text as="span" color="#457eff">Digital</Text>
              <Text as="span" color="#ff7555">Hire</Text>
            </Text>
            <Box h={'100%'} ml={'32px'}>
              <Text fontWeight={'400'} color={'#8292b4'} textAlign={'start'} fontSize={'13px'}>
                All trademarks are the property of their respective owners
              </Text>
              <Text fontWeight={'400'} color={'#8292b4'} textAlign={'start'} fontSize={'13px'}>
                All rights reserved © 2024 Digital Hiring Platform
              </Text>
            </Box>
          </Flex>

          <Box w={'120px'} h={'100%'} p={'12px'}>
            <Text fontWeight={'500'} color={'gray.500'} textAlign={'start'} fontSize={'13px'}>
              Our businesses
            </Text>
          </Box>

          <Box w={'534px'} h={'100%'} cursor={'pointer'}>
            <Swiper slidesPerView={3} spaceBetween={0} freeMode={true}
              autoplay={{ delay: 2500, disableOnInteraction: false }}
              modules={[Autoplay, FreeMode]} className="mySwiper">
              <SwiperSlide><Image src='https://static.naukimg.com/s/0/0/i/new-homepage/footer-logos/nnacres.png' /></SwiperSlide>
              <SwiperSlide><Image src='https://static.naukimg.com/s/0/0/i/new-homepage/footer-logos/jeevansathi.png' /></SwiperSlide>
              <SwiperSlide><Image src='https://static.naukimg.com/s/0/0/i/new-homepage/footer-logos/ng.png' /></SwiperSlide>
              <SwiperSlide><Image src='https://static.naukimg.com/s/0/0/i/new-homepage/footer-logos/firstNaukri.png' /></SwiperSlide>
              <SwiperSlide><Image src='https://static.naukimg.com/s/0/0/i/new-homepage/footer-logos/shiksha.png' /></SwiperSlide>
              <SwiperSlide><Image src='https://static.naukimg.com/s/0/0/i/new-homepage/footer-logos/iimjobs.png' /></SwiperSlide>
              <SwiperSlide><Image src='https://static.naukimg.com/s/0/0/i/new-homepage/footer-logos/hirist.png' /></SwiperSlide>
              <SwiperSlide><Image src='https://static.naukimg.com/s/0/0/i/new-homepage/footer-logos/jobhai.png' /></SwiperSlide>
              <SwiperSlide><Image src='https://static.naukimg.com/s/0/0/i/new-homepage/footer-logos/techminis.png' /></SwiperSlide>
            </Swiper>
          </Box>
        </Flex>
      </Container>
    </>
  )
}

export default Footer