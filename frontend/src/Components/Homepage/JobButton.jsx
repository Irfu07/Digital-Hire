import { Box, Button, Flex, Grid, Image } from "@chakra-ui/react";
import React from "react";
import { useNavigate } from "react-router-dom";

// All job category buttons with their icons and route category
const jobCategories = [
  { label: 'Remote',       icon: 'https://static.naukimg.com/s/0/0/i/trending-naukri/remote.svg',           category: 'Remote' },
  { label: 'MNC',          icon: 'https://static.naukimg.com/s/0/0/i/trending-naukri/mnc.svg',              category: 'MNC' },
  { label: 'Banking & Finance', icon: 'https://static.naukimg.com/s/0/0/i/trending-naukri/finance.svg',     category: 'Banking' },
  { label: 'Temp WFH',     icon: 'https://static.naukimg.com/s/0/0/i/trending-naukri/temporary-wfh.svg',    category: 'WFH' },
  { label: 'Fortune 500',  icon: 'https://static.naukimg.com/s/0/0/i/trending-naukri/fortune-500.svg',      category: 'Fortune500' },
  { label: 'Project Mgmt', icon: 'https://static.naukimg.com/s/0/0/i/trending-naukri/project-management.svg', category: 'ProjectManagement' },
  { label: 'HR',           icon: 'https://static.naukimg.com/s/0/0/i/trending-naukri/hr.svg',               category: 'HR' },
  { label: 'Data Science', icon: 'https://static.naukimg.com/s/0/0/i/trending-naukri/data-science.svg',     category: 'DataScience' },
  { label: 'Analytics',    icon: 'https://static.naukimg.com/s/0/0/i/trending-naukri/analytics.svg',        category: 'Analytics' },
  { label: 'Engineering',  icon: 'https://static.naukimg.com/s/0/0/i/trending-naukri/engineering.svg',      category: 'Engineering' },
  { label: 'StartUp',      icon: 'https://static.naukimg.com/s/0/0/i/trending-naukri/startup.svg',          category: 'Startup' },
]

const JobButton = () => {
  const navigate = useNavigate()

  const handleClick = (category) => {
    navigate(`/jobs?category=${category}`)
  }

  const btnStyle = {
    textAlign: "center",
    h: "70px",
    bg: "white",
    boxShadow: "rgba(0, 0, 0, 0.02) 0px 1px 3px 0px, rgba(27, 31, 35, 0.15) 0px 0px 0px 1px",
    borderTopLeftRadius: 20,
    borderBottomRightRadius: 20,
    _hover: {
      bg: "#f0f4ff",
      boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px",
      color: "#457eff",
    },
    transition: "all 0.2s",
  }

  return (
    <div>
      <Box width="80%" margin="auto" mt={16}>
        <Grid h="170px" templateRows="repeat(auto, 2fr)">

          {/* Row 1 — first 6 categories */}
          <Flex justifyContent="space-evenly" mb={4}>
            {jobCategories.slice(0, 6).map(({ label, icon, category }) => (
              <Button key={label} {...btnStyle} width="150px"
                onClick={() => handleClick(category)}>
                <Image src={icon} height={10} mr={1} />
                <p>{label}</p>
              </Button>
            ))}
          </Flex>

          {/* Row 2 — remaining 5 categories */}
          <Flex justifyContent="center" gap={4}>
            {jobCategories.slice(6).map(({ label, icon, category }) => (
              <Button key={label} {...btnStyle} width="160px"
                onClick={() => handleClick(category)}>
                <Image src={icon} height={10} mr={1} />
                <p>{label}</p>
              </Button>
            ))}
          </Flex>
        </Grid>
      </Box>
    </div>
  );
};

export default JobButton;