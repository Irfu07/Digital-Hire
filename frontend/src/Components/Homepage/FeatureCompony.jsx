import { Box, Container, Flex, Text, Image, Heading, Button } from '@chakra-ui/react'
import { ChevronRightIcon, StarIcon } from '@chakra-ui/icons'
import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { FreeMode } from 'swiper'
import 'swiper/css'
import 'swiper/css/free-mode'
import 'bootstrap/dist/css/bootstrap.min.css'
import { useNavigate } from 'react-router-dom'

// Company data — fixed spelling errors, added category for routing
const companies = [
  {
    logo: 'https://img.naukimg.com/logo_images/groups/v2/13832.gif',
    name: 'Infosys',
    rating: '3.9',
    reviews: '27.4K+',
    desc: 'Global leader in next-gen digital services',
    category: 'MNC',
  },
  {
    logo: 'https://img.naukimg.com/logo_images/groups/v2/1527726.gif',
    name: 'Incedo',
    rating: '4.0',
    reviews: '400',
    desc: 'US-based consulting & technology services firm',
    category: 'MNC',
  },
  {
    logo: 'https://img.naukimg.com/logo_images/groups/v2/44512.gif',
    name: 'ICICI Bank',           // fixed: was "ICIC Bank"
    rating: '4.0',
    reviews: '34.1K+',
    desc: 'Leading private sector bank in India',
    category: 'Banking',
  },
  {
    logo: 'https://img.naukimg.com/logo_images/groups/v2/240936.gif',
    name: 'JPMorgan Chase Bank',
    rating: '4.2',
    reviews: '3.5K+',
    desc: 'Leader in financial services',
    category: 'Banking',
  },
  {
    logo: 'https://img.naukimg.com/logo_images/groups/v2/4156.gif',
    name: 'Cognizant',
    rating: '3.9',
    reviews: '28.8K+',
    desc: 'Leading ITeS company with global presence',  // fixed: "compony", "globle"
    category: 'MNC',
  },
  {
    logo: 'https://img.naukimg.com/logo_images/groups/v2/42932.gif',
    name: 'Genpact',
    rating: '3.9',
    reviews: '27.4K+',
    desc: 'Global professional services firm',           // fixed: "Film"
    category: 'MNC',
  },
  {
    logo: 'https://img.naukimg.com/logo_images/groups/v2/4577755.gif',
    name: 'Accolite Digital',
    rating: '3.9',
    reviews: '1.2K+',
    desc: 'Digital engineering & technology solutions',
    category: 'Product',
  },
  {
    logo: 'https://img.naukimg.com/logo_images/groups/v2/1574056.gif',
    name: 'Applied Materials',
    rating: '3.9',
    reviews: '2.1K+',
    desc: 'Leading in material engineering solutions',   // fixed: "solutaion"
    category: 'Engineering',
  },
]

const FeatureCompany = () => {
  const navigate = useNavigate()

  return (
    <div>
      <Heading mt={10} mb={10} textAlign='center'>
        Featured companies actively hiring
      </Heading>

      <Box className='container py-4 px-4 justify-content-center'>
        <Swiper
          freeMode={true}
          grabCursor={true}
          modules={[FreeMode]}
          className='mySwiper'
          slidesPerView={5}
          spaceBetween={30}
          breakpoints={{
            0:    { slidesPerView: 1, spaceBetween: 10 },
            480:  { slidesPerView: 2, spaceBetween: 10 },
            768:  { slidesPerView: 3, spaceBetween: 10 },
            1024: { slidesPerView: 4, spaceBetween: 10 },
            1280: { slidesPerView: 4, spaceBetween: 10 },
          }}
        >
          {companies.map((company) => (
            <SwiperSlide key={company.name}>
              <Box
                w={250} h={320}
                border='1px solid RGBA(0, 0, 0, 0.06)'
                justifyContent='center'
                textAlign='center'
                alignItems='center'
                ml={30}
                cursor='pointer'
                transition='all 0.2s'
                _hover={{ boxShadow: 'rgba(149, 157, 165, 0.2) 0px 8px 24px', transform: 'translateY(-2px)' }}
                onClick={() => navigate(`/companies?type=${company.category}`)}
              >
                <Container margin='auto' justifyContent='center'>
                  <Image src={company.logo} ml={12} mt={3} height={38} />
                </Container>
                <Container width='80%' padding={5} mt={5} bg='green.50' borderRadius='15%'>
                  <Text fontSize={20} fontWeight='bold'>{company.name}</Text>
                  <Text>
                    <StarIcon height={4} mt={-1} color='orange.400' />
                    {' '}{company.rating} | {company.reviews} reviews
                  </Text>
                </Container>
                <Container mt={3}>
                  <Text lineHeight={5}>{company.desc}</Text>
                  {/* View Jobs — navigates to /jobs filtered by company category */}
                  <Button
                    mt={3}
                    borderRadius='25%'
                    color='white'
                    bg='#457eff'
                    _hover={{ bg: '#2d6bff' }}
                    onClick={(e) => {
                      e.stopPropagation()
                      navigate(`/jobs?category=${company.category}`)
                    }}
                  >
                    View Jobs
                  </Button>
                </Container>
              </Box>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* View All Companies button — was non-functional, now navigates */}
        <Container textAlign='center' mt={10}>
          <Button
            border='1px solid teal'
            p={7}
            borderRadius='30%'
            bg='white'
            color='teal'
            fontWeight='bold'
            _hover={{ bg: 'teal', color: 'white' }}
            onClick={() => navigate('/companies')}
          >
            View All Companies   {/* fixed spelling: "compony" → "Companies" */}
          </Button>
        </Container>
      </Box>
    </div>
  )
}

export default FeatureCompany