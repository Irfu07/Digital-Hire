import { useState } from "react";
import API from "../Services/axios";
import {
  Box,
  Button,
  Input,
  Text,
  Stack,
  Tag,
  SimpleGrid,
} from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";

export default function UploadResume() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [skills, setSkills] = useState([]);
  const [jobs, setJobs] = useState([]);

  const navigate = useNavigate();

  const uploadResume = async () => {
    if (!file) return alert("Select a file");

    const formData = new FormData();
    formData.append("resume", file);

    try {
      const res = await API.post("/resume/upload", formData);

      setPreview(res.data.resumeText.slice(0, 500));
      setSkills(res.data.skills);
      setJobs(res.data.recommendations);

    } catch (err) {
      console.log("ERROR:", err.response?.data || err.message);
      alert("Upload failed (check console)");
    }
  };

  const highlight = (text) => {
    let result = text;
    skills.forEach(skill => {
      const regex = new RegExp(`(${skill})`, "gi");
      result = result.replace(regex, "<mark>$1</mark>");
    });
    return result;
  };

  return (
    <Box p="6" mt="80px">

      <Text fontSize="2xl" fontWeight="bold" mb="4">
        Upload Resume
      </Text>

      <Stack spacing={4}>

        <Input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <Button colorScheme="blue" onClick={uploadResume}>
          Upload & Analyze
        </Button>

        {/* PREVIEW */}
        {preview && (
          <Box bg="white" p="4" borderRadius="md" shadow="sm">
            <Text fontWeight="bold">Resume Preview</Text>
            <Box
              dangerouslySetInnerHTML={{
                __html: highlight(preview),
              }}
            />
          </Box>
        )}

        {/* SKILLS */}
        {skills.length > 0 && (
          <Box>
            <Text fontWeight="bold">Skills</Text>
            <Stack direction="row" wrap="wrap">
              {skills.map((s, i) => (
                <Tag key={i} colorScheme="blue">{s}</Tag>
              ))}
            </Stack>
          </Box>
        )}

        {/* JOBS */}
        {jobs.length > 0 && (
          <Box>
            <Text fontSize="xl" fontWeight="bold">
              Recommended Jobs
            </Text>

            <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4}>
              {jobs.map(job => (
                <Box key={job._id} p="4" bg="white" shadow="sm" borderRadius="md">

                  <Text fontWeight="bold">{job.title}</Text>
                  <Text>{job.company}</Text>
                  <Text fontSize="sm" color="gray.500">
                    {job.location}
                  </Text>

                  <Text color="green.500" mt="2">
                    Match: {job.score}%
                  </Text>

                  <Button
                    size="sm"
                    mt="2"
                    onClick={() => navigate(`/jobs/${job._id}`)}
                  >
                    View
                  </Button>

                </Box>
              ))}
            </SimpleGrid>
          </Box>
        )}

      </Stack>
    </Box>
  );
}