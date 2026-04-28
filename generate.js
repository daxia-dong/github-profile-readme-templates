// 生成50个GitHub Profile README模板
const fs = require('fs');

const templates = {
  minimal: [
    { name: 'clean-dev', title: 'Clean Developer', desc: 'Minimal, professional developer intro' },
    { name: 'simple-coder', title: 'Simple Coder', desc: 'Straightforward coding profile' },
    { name: 'elegant-minimal', title: 'Elegant Minimal', desc: 'Elegant and clean design' },
    { name: 'pure-white', title: 'Pure White', desc: 'White-space focused minimal design' },
    { name: 'dark-simple', title: 'Dark Simple', desc: 'Dark theme minimal profile' },
    { name: 'bare-bones', title: 'Bare Bones', desc: 'Essential info only, no frills' },
    { name: 'center-stage', title: 'Center Stage', desc: 'Centered minimal layout' },
    { name: 'line-minimal', title: 'Line Minimal', desc: 'Minimalist with clean lines' },
    { name: 'essential', title: 'Essential', desc: 'Just the essentials' },
    { name: 'quiet-professional', title: 'Quiet Professional', desc: 'Understated professional profile' },
  ],
  developer: [
    { name: 'showcase-pro', title: 'Showcase Pro', desc: 'Professional project showcase' },
    { name: 'skill-master', title: 'Skill Master', desc: 'Skill-focused developer profile' },
    { name: 'dev-portfolio', title: 'Dev Portfolio', desc: 'Full developer portfolio layout' },
    { name: 'open-source-hero', title: 'Open Source Hero', desc: 'Highlight your OSS contributions' },
    { name: 'tech-lead', title: 'Tech Lead', desc: 'Senior developer profile' },
    { name: 'fullstack-dev', title: 'Fullstack Dev', desc: 'Full-stack developer showcase' },
    { name: 'mobile-dev', title: 'Mobile Dev', desc: 'Mobile developer focused profile' },
    { name: 'devops-engineer', title: 'DevOps Engineer', desc: 'DevOps and cloud profile' },
    { name: 'data-scientist', title: 'Data Scientist', desc: 'Data science portfolio' },
    { name: 'ui-ux-dev', title: 'UI/UX Dev', desc: 'Frontend and design focused' },
  ],
  creative: [
    { name: 'color-pop', title: 'Color Pop', desc: 'Vibrant colorful design' },
    { name: 'retro-wave', title: 'Retro Wave', desc: '80s retro synthwave style' },
    { name: 'anime-dev', title: 'Anime Dev', desc: 'Anime-inspired profile' },
    { name: 'terminal-style', title: 'Terminal Style', desc: 'Hacker terminal themed' },
    { name: 'game-dev', title: 'Game Dev', desc: 'Game developer themed' },
    { name: 'emoji-fun', title: 'Emoji Fun', desc: 'Emoji-rich playful design' },
    { name: 'ascii-art', title: 'ASCII Art', desc: 'ASCII art banner profile' },
    { name: 'gradient-flow', title: 'Gradient Flow', desc: 'Gradient color scheme' },
    { name: 'minimal-art', title: 'Minimal Art', desc: 'Artistic minimal design' },
    { name: 'neon-night', title: 'Neon Night', desc: 'Neon glowing effects' },
  ],
  techstack: [
    { name: 'js-master', title: 'JS Master', desc: 'JavaScript focused profile' },
    { name: 'python-pro', title: 'Python Pro', desc: 'Python developer showcase' },
    { name: 'java-architect', title: 'Java Architect', desc: 'Java enterprise profile' },
    { name: 'go-developer', title: 'Go Developer', desc: 'Golang focused profile' },
    { name: 'rustacean', title: 'Rustacean', desc: 'Rust developer profile' },
    { name: 'ml-engineer', title: 'ML Engineer', desc: 'Machine learning focused' },
    { name: 'cloud-native', title: 'Cloud Native', desc: 'Cloud tech stack profile' },
    { name: 'web-dev-stack', title: 'Web Dev Stack', desc: 'Full web dev tech stack' },
    { name: 'mobile-stack', title: 'Mobile Stack', desc: 'Mobile development stack' },
    { name: 'devops-stack', title: 'DevOps Stack', desc: 'DevOps toolchain profile' },
  ],
  portfolio: [
    { name: 'pro-portfolio', title: 'Pro Portfolio', desc: 'Professional portfolio layout' },
    { name: 'creative-portfolio', title: 'Creative Portfolio', desc: 'Creative portfolio design' },
    { name: 'timeline-portfolio', title: 'Timeline Portfolio', desc: 'Timeline-based portfolio' },
    { name: 'card-portfolio', title: 'Card Portfolio', desc: 'Card-based layout portfolio' },
    { name: 'grid-portfolio', title: 'Grid Portfolio', desc: 'Grid layout showcase' },
    { name: 'story-portfolio', title: 'Story Portfolio', desc: 'Storytelling portfolio' },
    { name: 'badge-portfolio', title: 'Badge Portfolio', desc: 'Badge-heavy portfolio' },
    { name: 'compact-portfolio', title: 'Compact Portfolio', desc: 'Space-efficient portfolio' },
    { name: 'expanded-portfolio', title: 'Expanded Portfolio', desc: 'Detailed full portfolio' },
    { name: 'link-portfolio', title: 'Link Portfolio', desc: 'Link-based portfolio overview' },
  ]
};

function generateTemplate(category, template) {
  const badges = [
    `<img src="https://img.shields.io/badge/-JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black" />`,
    `<img src="https://img.shields.io/badge/-TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" />`,
    `<img src="https://img.shields.io/badge/-React-61DAFB?style=flat-square&logo=react&logoColor=black" />`,
    `<img src="https://img.shields.io/badge/-Node.js-339933?style=flat-square&logo=node.js&logoColor=white" />`,
    `<img src="https://img.shields.io/badge/-Python-3776AB?style=flat-square&logo=python&logoColor=white" />`,
    `<img src="https://img.shields.io/badge/-Docker-2496ED?style=flat-square&logo=docker&logoColor=white" />`,
    `<img src="https://img.shields.io/badge/-Git-F05032?style=flat-square&logo=git&logoColor=white" />`,
    `<img src="https://img.shields.io/badge/-VS_Code-007ACC?style=flat-square&logo=visual-studio-code&logoColor=white" />`,
  ];

  const statsCards = `
<p align="center">
  <img src="https://github-readme-stats.vercel.app/api?username=YOUR_USERNAME&show_icons=true&theme=radical&hide_border=true" width="48%" />
  <img src="https://github-readme-streak-stats.herokuapp.com/?user=YOUR_USERNAME&theme=radical&hide_border=true" width="48%" />
</p>`;

  let content = '';
  
  if (category === 'minimal') {
    content = `# ${template.title} - GitHub Profile Template

<h1 align="center">Hi 👋, I'm [Your Name]</h1>
<h3 align="center">${template.desc}</h3>

<p align="center">
  <img src="https://komarev.com/ghpvc/?username=YOUR_USERNAME&label=Profile%20views&color=0e75b6&style=flat" alt="profile views" />
</p>

---

<p align="center">
  ${badges.slice(0,4).join('\n  ')}
</p>

### 🔭 Currently Working On
- Project 1
- Project 2

### 🌱 Currently Learning
- Technology 1
- Technology 2

### 💬 Ask Me About
- Topic 1
- Topic 2

### 📫 How to Reach Me
[![Email](https://img.shields.io/badge/-Email-D14836?style=flat-square&logo=gmail&logoColor=white)](mailto:email@example.com)
[![LinkedIn](https://img.shields.io/badge/-LinkedIn-0077B5?style=flat-square&logo=linkedin&logoColor=white)](https://linkedin.com/in/yourprofile)
[![Twitter](https://img.shields.io/badge/-Twitter-1DA1F2?style=flat-square&logo=twitter&logoColor=white)](https://twitter.com/yourhandle)

${statsCards}

<details>
  <summary>📊 Weekly Coding Stats</summary>
  
\`\`\`text
JavaScript   12 hrs 34 mins  ████████░░░  65%
Python       3 hrs 12 mins   ██░░░░░░░░░  18%
TypeScript   2 hrs 45 mins   █░░░░░░░░░░  14%
Other        0 hrs 30 mins   ░░░░░░░░░░░   3%
\`\`\`
</details>

---

<p align="center">
  <i>Generated with ❤️ from SENTHUB Templates</i>
  <br>
  <a href="https://senthub.vercel.app">senthub.vercel.app</a>
</p>`;
  }
  // 其他类型也生成类似内容...
  else {
    const emojiMap = {
      'developer': '💻', 'creative': '🎨', 'techstack': '⚡', 'portfolio': '📁'
    };
    content = `# ${template.title} - GitHub Profile Template

<h1 align="center">
  <img src="https://readme-typing-svg.herokuapp.com?font=Fira+Code&pause=1000&color=2C9FD7&center=true&vCenter=true&width=435&lines=${encodeURIComponent(template.desc)}" alt="Typing SVG" />
</h1>

${emojiMap[category] || '🚀'} **${template.title} Template**

<p align="center">
  <img src="https://komarev.com/ghpvc/?username=YOUR_USERNAME&label=Profile%20views&color=0e75b6&style=flat" alt="profile views" />
</p>

<p align="center">
  ${badges.join('\n  ')}
</p>

## 📌 Pinned Projects

| Project | Description | Stars |
|---------|-------------|-------|
| [Project 1](https://github.com/YOUR_USERNAME/project1) | A cool project | ⭐ |
| [Project 2](https://github.com/YOUR_USERNAME/project2) | Another awesome project | ⭐⭐ |
| [Project 3](https://github.com/YOUR_USERNAME/project3) | Yet another project | ⭐⭐⭐ |

## 🛠️ Tech Stack

\`\`\`
Languages:    JavaScript, TypeScript, Python, Go
Frameworks:   React, Next.js, Node.js, Express
Tools:        Docker, Git, VS Code, Figma
Cloud:        AWS, Vercel, Netlify
\`\`\`

## 📈 GitHub Analytics

${statsCards}

## 🤝 Connect With Me

[![Portfolio](https://img.shields.io/badge/-Portfolio-000000?style=flat-square&logo=react&logoColor=white)](https://yourportfolio.com)
[![LinkedIn](https://img.shields.io/badge/-LinkedIn-0077B5?style=flat-square&logo=linkedin&logoColor=white)](https://linkedin.com/in/yourprofile)
[![Twitter](https://img.shields.io/badge/-Twitter-1DA1F2?style=flat-square&logo=twitter&logoColor=white)](https://twitter.com/yourhandle)

---

<p align="center">
  <i>Generated with ❤️ from SENTHUB Templates</i>
  <br>
  <a href="https://senthub.vercel.app">senthub.vercel.app</a>
</p>`;
  }

  return content;
}

// 写入所有模板
Object.entries(templates).forEach(([category, items]) => {
  items.forEach((t, i) => {
    const content = generateTemplate(category, t);
    const filename = `${String(i+1).padStart(2,'0')}-${t.name}.md`;
    fs.writeFileSync(`templates/${category}/${filename}`, content);
  });
  console.log(`✅ ${category}: ${items.length} templates`);
});

console.log('\n✅ 50 templates generated!');
