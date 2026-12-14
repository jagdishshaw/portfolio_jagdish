(() => {
  const github = "https://github.com/jagdishshaw/";
  const projects = [
    { name: "Food-Bridge", category: "live", type: "Food donation website", visibility: "Public", description: "Helps food donors share safe surplus meals with nearby verified NGOs. Follow a donation from posting to pickup and see the impact totals.", tech: ["Next.js", "TypeScript", "Supabase"], repo: `${github}Food-Bridge`, demo: "https://foodbridge-nvcf.onrender.com", status: "Live demo" },
    { name: "portfolio_jagdish", category: "live", type: "Main portfolio", visibility: "Public", description: "My personal website with an easy project dashboard, background, skills, and contact details.", tech: ["HTML", "CSS", "JavaScript"], repo: `${github}portfolio_jagdish`, demo: "https://portfolio-jagdish-d4id.onrender.com", status: "Live demo" },
    { name: "happy-birthday-shreyaji", category: "live", type: "Personal website", visibility: "Private source", description: "An interactive birthday greeting website made as a personal project.", tech: ["Web design", "Animation"], repo: `${github}happy-birthday-shreyaji`, demo: "https://happy-birthday-shreyaji-2006.onrender.com", status: "Live demo" },
    { name: "OIBSIP", category: "live", type: "Internship projects", visibility: "Public", description: "Three beginner web projects: a studio landing page, a personal portfolio, and a temperature converter.", tech: ["HTML", "CSS", "JavaScript"], repo: `${github}OIBSIP`, demo: "https://oibsip-showcase.onrender.com", status: "Live demo" },
    { name: "portfolio", category: "live", type: "Portfolio website", visibility: "Public", description: "An earlier version of my personal portfolio, with a short introduction and links to my work.", tech: ["HTML", "CSS", "JavaScript"], repo: `${github}portfolio`, demo: "https://portfolio-archive-fr8w.onrender.com", status: "Live demo" },
    { name: "password-strength-checker", category: "tools", type: "Python security tool", visibility: "Public", description: "Checks a password’s length and character mix, then explains simple ways to make it stronger.", tech: ["Python", "Command line"], repo: `${github}password-strength-checker`, status: "Run locally" },
    { name: "AWS-Cloud-Security-Auditor", category: "tools", type: "Cloud security tool", visibility: "Public", description: "A Python tool for checking AWS S3, EC2, and IAM settings. It needs access to an AWS account, so it is not run as a public demo.", tech: ["Python", "AWS"], repo: `${github}AWS-Cloud-Security-Auditor`, status: "Run locally", statusClass: "local" },
    { name: "Network-Packet-Sniffer", category: "tools", type: "Network tool", visibility: "Public", description: "A Python command-line tool for inspecting network packets on the computer where it runs. Public hosting cannot capture your local network.", tech: ["Python", "Networking"], repo: `${github}Network-Packet-Sniffer`, status: "Run locally", statusClass: "local" },
    { name: "File-Integrity-Monitor", category: "tools", type: "File security tool", visibility: "Public", description: "Creates a file-checking baseline and reports when files are changed, removed, or added.", tech: ["Python", "SHA-256"], repo: `${github}File-Integrity-Monitor`, status: "Run locally", statusClass: "local" },
    { name: "20sep-hackathon", category: "other", type: "Hackathon prototype", visibility: "Public", description: "A concept for exploring spending receipts and music history. The repository is missing files referenced by its page, so it does not have a reliable live demo yet.", tech: ["Python", "HTML"], repo: `${github}20sep-hackathon`, status: "Prototype needs files", statusClass: "incomplete" },
    { name: "jagdishshaw", category: "other", type: "GitHub profile", visibility: "Public", description: "The README that appears on my GitHub profile. It introduces me and highlights my learning and projects.", tech: ["Markdown", "GitHub"], repo: `${github}jagdishshaw`, status: "View profile README", statusClass: "local" },
    { name: "jagdish_leetcode", category: "other", type: "Coding practice", visibility: "Private source", description: "A private collection of coding practice files. It is a code repository rather than a website, so there is no live demo.", tech: ["SQL", "Practice"], repo: `${github}jagdish_leetcode`, status: "Private repository", statusClass: "local" }
  ];

  const grid = document.getElementById("project-grid");
  const search = document.getElementById("project-search");
  const empty = document.getElementById("empty-state");
  const filters = [...document.querySelectorAll("[data-filter]")];
  let activeFilter = "all";
  document.getElementById("year").textContent = new Date().getFullYear();
  document.getElementById("total-count").textContent = String(projects.length);
  document.getElementById("live-count").textContent = String(projects.filter((project) => project.demo).length);
  document.getElementById("tool-count").textContent = String(projects.filter((project) => project.category === "tools").length);

  const addLink = (container, href, label, secondary = false) => {
    const link = document.createElement("a");
    link.href = href;
    link.textContent = label;
    if (secondary) link.className = "secondary";
    link.target = "_blank";
    link.rel = "noreferrer";
    container.append(link);
  };

  const render = () => {
    const query = search.value.trim().toLowerCase();
    const visible = projects.filter((project) => {
      const matchesFilter = activeFilter === "all" || project.category === activeFilter;
      const text = [project.name, project.type, project.description, ...project.tech].join(" ").toLowerCase();
      return matchesFilter && (!query || text.includes(query));
    });
    grid.replaceChildren();
    visible.forEach((project) => {
      const card = document.createElement("article");
      card.className = "project-tile";
      const top = document.createElement("div");
      top.className = "project-tile-top";
      const type = document.createElement("span");
      type.className = "project-type";
      type.textContent = project.type;
      const visibility = document.createElement("span");
      visibility.className = `project-visibility${project.visibility === "Private source" ? " private" : ""}`;
      visibility.textContent = project.visibility;
      top.append(type, visibility);
      const title = document.createElement("h3");
      title.textContent = project.name;
      const description = document.createElement("p");
      description.textContent = project.description;
      const tags = document.createElement("div");
      tags.className = "project-tags";
      project.tech.forEach((item) => {
        const tag = document.createElement("span");
        tag.textContent = item;
        tags.append(tag);
      });
      const status = document.createElement("div");
      status.className = `project-status${project.statusClass ? ` ${project.statusClass}` : ""}`;
      status.textContent = project.status;
      const links = document.createElement("div");
      links.className = "project-links";
      if (project.demo) addLink(links, project.demo, "Live demo ↗");
      addLink(links, project.repo, project.visibility === "Private source" ? "Private source ↗" : "View code ↗", Boolean(project.demo));
      card.append(top, title, description, tags, status, links);
      grid.append(card);
    });
    empty.hidden = visible.length > 0;
  };

  filters.forEach((button) => button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filters.forEach((item) => {
      const selected = item === button;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    render();
  }));
  search.addEventListener("input", render);
  render();
})();
