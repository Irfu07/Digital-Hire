module.exports = (resumeText, jobs) => {
  const resumeWords = resumeText.toLowerCase().split(/\s+/);

  return jobs.map(job => {
    const jobWords = job.description.toLowerCase().split(/\s+/);

    let match = 0;
    jobWords.forEach(word => {
      if (resumeWords.includes(word)) match++;
    });

    const score = Math.round((match / jobWords.length) * 100);

    return { ...job._doc, score };
  }).sort((a, b) => b.score - a.score);
};