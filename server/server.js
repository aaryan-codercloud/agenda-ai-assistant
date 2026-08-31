const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const axios = require('axios');
const cheerio = require('cheerio');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// AI Suggestions Generator
function generateSuggestions(agenda) {
  const suggestions = [
    `Start by understanding the fundamentals of "${agenda}".`,
    `Practice hands-on projects related to ${agenda} to solidify your understanding.`,
    `Join communities and forums dedicated to ${agenda} for peer support.`,
    `Set realistic goals and create a timeline for learning ${agenda}.`,
    `Keep up with the latest trends and updates in ${agenda}.`,
    `Consider taking a structured course or certification in ${agenda}.`,
    `Document your progress and create a portfolio showcasing your ${agenda} skills.`,
    `Collaborate with others learning ${agenda} to accelerate your growth.`,
  ];

  return suggestions.slice(0, 4);
}

// Web Search Function (using free sources)
async function searchForLinks(agenda) {
  try {
    // Using a simple approach with popular educational sites
    const links = [
      {
        title: `Learn ${agenda} - Official Documentation`,
        description: `Complete guide and official docs for ${agenda}`,
        url: `https://www.google.com/search?q=${encodeURIComponent(agenda)}+official+documentation`,
      },
      {
        title: `${agenda} Tutorials on YouTube`,
        description: `Video tutorials and courses for ${agenda}`,
        url: `https://www.youtube.com/results?search_query=${encodeURIComponent(agenda)}+tutorial`,
      },
      {
        title: `${agenda} Courses on Udemy`,
        description: `Comprehensive courses for ${agenda} learning`,
        url: `https://www.udemy.com/courses/search/?q=${encodeURIComponent(agenda)}`,
      },
      {
        title: `${agenda} on GitHub`,
        description: `Open-source projects and resources for ${agenda}`,
        url: `https://github.com/search?q=${encodeURIComponent(agenda)}`,
      },
      {
        title: `${agenda} Community - Stack Overflow`,
        description: `Ask questions and find solutions for ${agenda}`,
        url: `https://stackoverflow.com/questions/tagged/${encodeURIComponent(agenda.replace(/\s+/g, '-')).toLowerCase()}`,
      },
      {
        title: `${agenda} Best Practices & Tips`,
        description: `Tips, tricks, and best practices for ${agenda}`,
        url: `https://www.google.com/search?q=${encodeURIComponent(agenda)}+best+practices`,
      },
    ];

    return links;
  } catch (error) {
    console.error('Search error:', error);
    return [];
  }
}

// API Routes
app.post('/api/search', async (req, res) => {
  try {
    const { agenda } = req.body;

    if (!agenda || agenda.trim() === '') {
      return res.status(400).json({ error: 'Agenda is required' });
    }

    // Get links (simulated web search)
    const links = await searchForLinks(agenda);

    // Generate AI suggestions
    const suggestions = generateSuggestions(agenda);

    // Return results with timing info
    res.json({
      agenda,
      links,
      suggestions,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('API Error:', error);
    res.status(500).json({ error: 'Failed to process request' });
  }
});

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Start Server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log(`📋 API endpoint: http://localhost:${PORT}/api/search`);
  console.log(`🏥 Health check: http://localhost:${PORT}/api/health`);
});
