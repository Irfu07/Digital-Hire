import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../Services/axios";
import { Box, Text, SimpleGrid } from "@chakra-ui/react";

export default function CompanyPage() {
  const { name } = useParams();
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    API.get(`/jobs?company=${name}`)
      .then(res => setJobs(res.data))
      .catch(err => console.log(err));
  }, [name]);

  return (
    <Box mt="80px" p="6">

      <Text fontSize="2xl" fontWeight="bold" mb="4">
        {name} Jobs
      </Text>

      <SimpleGrid columns={{ base: 1, md: 3 }} spacing={5}>
        {jobs.map(job => (
          <Box key={job._id} p="4" bg="white" shadow="sm" borderRadius="md">
            <Text fontWeight="bold">{job.title}</Text>
            <Text>{job.location}</Text>
            <Text fontSize="sm" color="gray.500">{job.type}</Text>
          </Box>
        ))}
      </SimpleGrid>

    </Box>
  );
}