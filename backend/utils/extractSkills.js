module.exports = (text) => {
  const skills = [
    "javascript", "react", "node", "mongodb",
    "python", "java", "c++", "sql",
    "html", "css", "tailwind"
  ];

  const found = [];

  const lower = text.toLowerCase();

  skills.forEach(skill => {
    if (lower.includes(skill)) {
      found.push(skill);
    }
  });

  return found;
};