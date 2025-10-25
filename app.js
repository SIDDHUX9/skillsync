// SkillBridge - Main Application Logic

// Application State (using in-memory variables instead of localStorage due to sandbox restrictions)
let appState = {
  currentUser: null,
  users: [],
  sessions: [],
  projects: [],
  messages: [],
  notifications: [],
  tokens: 100,
  currentPage: 'landing-page',
  currentDashboardPage: 'dashboard-home',
  filters: {
    categories: [],
    distance: [],
    rating: [],
    availability: []
  },
  bookingStep: 1,
  selectedUser: null,
  activeConversation: null
};

// Mock Data
const mockUsers = [
  { id: 1, name: 'Sarah Chen', skill: 'Web Development', rating: 4.9, reviews: 156, distance: 3.2, tokensPerHour: 50, bio: 'Full-stack developer with 8 years experience. Specializing in React and Node.js', proficiency: 'expert', location: 'San Francisco, CA', memberSince: 'Jan 2022', sessions: 145, trustScore: 98 },
  { id: 2, name: 'Marcus Johnson', skill: 'Guitar Lessons', rating: 4.7, reviews: 89, distance: 5.8, tokensPerHour: 30, bio: 'Professional guitarist and music teacher for 12 years', proficiency: 'expert', location: 'Austin, TX', memberSince: 'Mar 2021', sessions: 98, trustScore: 95 },
  { id: 3, name: 'Priya Sharma', skill: 'Digital Marketing', rating: 4.8, reviews: 124, distance: 2.5, tokensPerHour: 45, bio: 'Marketing strategist helping businesses grow online', proficiency: 'advanced', location: 'New York, NY', memberSince: 'Jun 2022', sessions: 132, trustScore: 96 },
  { id: 4, name: 'David Lee', skill: 'Photography', rating: 4.9, reviews: 201, distance: 4.1, tokensPerHour: 40, bio: 'Professional photographer specializing in portraits and events', proficiency: 'expert', location: 'Los Angeles, CA', memberSince: 'Sep 2020', sessions: 210, trustScore: 99 },
  { id: 5, name: 'Emma Wilson', skill: 'Yoga Instruction', rating: 4.8, reviews: 167, distance: 1.8, tokensPerHour: 35, bio: 'Certified yoga instructor with focus on mindfulness and wellness', proficiency: 'advanced', location: 'Portland, OR', memberSince: 'Feb 2021', sessions: 178, trustScore: 97 },
  { id: 6, name: 'Michael Brown', skill: 'Data Science', rating: 4.7, reviews: 93, distance: 6.2, tokensPerHour: 55, bio: 'Data scientist helping businesses make data-driven decisions', proficiency: 'expert', location: 'Seattle, WA', memberSince: 'Apr 2022', sessions: 102, trustScore: 94 },
  { id: 7, name: 'Sofia Rodriguez', skill: 'Spanish Language', rating: 4.9, reviews: 178, distance: 3.5, tokensPerHour: 30, bio: 'Native Spanish speaker and language educator', proficiency: 'expert', location: 'Miami, FL', memberSince: 'Jan 2021', sessions: 189, trustScore: 98 },
  { id: 8, name: 'James Taylor', skill: 'Graphic Design', rating: 4.8, reviews: 142, distance: 4.8, tokensPerHour: 45, bio: 'Creative designer with expertise in branding and visual identity', proficiency: 'advanced', location: 'Chicago, IL', memberSince: 'Jul 2021', sessions: 156, trustScore: 96 },
  { id: 9, name: 'Aisha Patel', skill: 'Public Speaking', rating: 4.9, reviews: 112, distance: 2.9, tokensPerHour: 50, bio: 'Communication coach helping professionals present with confidence', proficiency: 'expert', location: 'Boston, MA', memberSince: 'Oct 2021', sessions: 124, trustScore: 97 },
  { id: 10, name: 'Robert Kim', skill: 'Carpentry', rating: 4.7, reviews: 86, distance: 7.1, tokensPerHour: 40, bio: 'Master carpenter with 15 years of woodworking experience', proficiency: 'expert', location: 'Denver, CO', memberSince: 'May 2020', sessions: 95, trustScore: 95 },
  { id: 11, name: 'Lisa Chen', skill: 'Cooking Classes', rating: 4.8, reviews: 134, distance: 3.3, tokensPerHour: 35, bio: 'Culinary expert teaching international cuisine', proficiency: 'advanced', location: 'San Francisco, CA', memberSince: 'Aug 2021', sessions: 145, trustScore: 96 },
  { id: 12, name: 'Thomas Anderson', skill: 'Math Tutoring', rating: 4.9, reviews: 198, distance: 2.1, tokensPerHour: 40, bio: 'Math educator helping students excel in all levels', proficiency: 'expert', location: 'Houston, TX', memberSince: 'Nov 2020', sessions: 215, trustScore: 99 }
];

const mockProjects = [
  { id: 1, title: 'Community Garden Initiative', description: 'Building a community garden to promote sustainable living and bring neighbors together', skillsNeeded: ['Gardening', 'Project Management'], teamSize: '8/15', status: 'Active', location: 'Downtown', startDate: 'Nov 2024', category: 'community' },
  { id: 2, title: 'Local Business Website Development', description: 'Help small businesses create their online presence with modern, responsive websites', skillsNeeded: ['Web Development', 'Graphic Design'], teamSize: '5/10', status: 'Planning', location: 'Various', startDate: 'Dec 2024', category: 'technology' },
  { id: 3, title: 'Free Coding Bootcamp', description: 'Organize and teach coding fundamentals to underserved communities', skillsNeeded: ['Programming', 'Teaching'], teamSize: '12/20', status: 'Active', location: 'Community Center', startDate: 'Oct 2024', category: 'technology' },
  { id: 4, title: 'Neighborhood Art Mural', description: 'Design and paint a collaborative mural celebrating local culture', skillsNeeded: ['Painting', 'Design'], teamSize: '6/12', status: 'Planning', location: 'Main Street', startDate: 'Jan 2025', category: 'arts' },
  { id: 5, title: 'Senior Tech Support Program', description: 'Teach seniors how to use smartphones, computers, and connect with family online', skillsNeeded: ['Technology', 'Communication'], teamSize: '10/15', status: 'Active', location: 'Senior Center', startDate: 'Sep 2024', category: 'community' },
  { id: 6, title: 'Youth Mentorship Network', description: 'Connect professionals with youth for career guidance and skill development', skillsNeeded: ['Various Skills', 'Mentoring'], teamSize: '15/30', status: 'Active', location: 'Multiple Locations', startDate: 'Aug 2024', category: 'community' }
];

const badges = [
  { name: 'First Session', icon: '🎯', description: 'Complete your first learning session' },
  { name: 'Knowledge Sharer', icon: '📚', description: 'Teach 10 sessions' },
  { name: 'Community Builder', icon: '🤝', description: 'Join 3 community projects' },
  { name: '5-Star Mentor', icon: '⭐', description: 'Receive 50 five-star reviews' },
  { name: 'Early Adopter', icon: '🚀', description: 'Join SkillBridge in its first year' },
  { name: 'Super Connector', icon: '🌟', description: 'Connect with 50 different users' }
];

const categories = [
  { name: 'Technology', skills: ['Web Development', 'AI/ML', 'Cybersecurity', 'Mobile Apps', 'Data Science'] },
  { name: 'Arts', skills: ['Graphic Design', 'Photography', 'Music', 'Painting', 'Video Editing'] },
  { name: 'Business', skills: ['Digital Marketing', 'Finance', 'Entrepreneurship', 'Public Speaking'] },
  { name: 'Health', skills: ['Yoga', 'Nutrition', 'Personal Training', 'Mental Wellness'] },
  { name: 'Languages', skills: ['Spanish', 'French', 'Mandarin', 'Sign Language'] },
  { name: 'Trades', skills: ['Carpentry', 'Plumbing', 'Electrical Work', 'Gardening'] },
  { name: 'Cooking', skills: ['Baking', 'International Cuisine', 'Meal Prep'] },
  { name: 'Academic', skills: ['Math Tutoring', 'Science', 'Writing', 'Test Prep'] }
];

// Initialize app
function initApp() {
  appState.users = mockUsers;
  appState.projects = mockProjects;
  generateMockData();
  checkAuth();
}

// Generate mock sessions and messages
function generateMockData() {
  // Generate mock sessions
  appState.sessions = [
    { id: 1, partnerId: 1, partnerName: 'Sarah Chen', skill: 'Web Development', date: '2024-10-28', time: '14:00', duration: '1 hour', status: 'scheduled', type: 'online', location: 'Video Call' },
    { id: 2, partnerId: 3, partnerName: 'Priya Sharma', skill: 'Digital Marketing', date: '2024-10-30', time: '10:00', duration: '2 hours', status: 'scheduled', type: 'in-person', location: 'Coffee Shop Downtown' },
    { id: 3, partnerId: 2, partnerName: 'Marcus Johnson', skill: 'Guitar Lessons', date: '2024-10-15', time: '16:00', duration: '1 hour', status: 'completed', type: 'in-person', location: 'Music Studio' },
    { id: 4, partnerId: 4, partnerName: 'David Lee', skill: 'Photography', date: '2024-10-20', time: '11:00', duration: '3 hours', status: 'completed', type: 'in-person', location: 'City Park' }
  ];

  // Generate mock messages
  appState.messages = [
    { id: 1, userId: 1, userName: 'Sarah Chen', messages: [
      { text: 'Hey! Looking forward to our session tomorrow!', sent: false, time: '2 hours ago' },
      { text: 'Me too! I have a project I want to work on.', sent: true, time: '1 hour ago' },
      { text: 'Perfect! I\'ll prepare some resources for you.', sent: false, time: '30 min ago' }
    ], online: true, unread: 1 },
    { id: 2, userId: 3, userName: 'Priya Sharma', messages: [
      { text: 'Hi! Can we reschedule our session?', sent: false, time: '5 hours ago' },
      { text: 'Sure, what time works for you?', sent: true, time: '4 hours ago' }
    ], online: false, unread: 0 },
    { id: 3, userId: 2, userName: 'Marcus Johnson', messages: [
      { text: 'Thanks for the great lesson today!', sent: false, time: '1 day ago' },
      { text: 'You\'re welcome! Keep practicing!', sent: true, time: '1 day ago' }
    ], online: true, unread: 0 }
  ];

  // Generate mock notifications
  appState.notifications = [
    { icon: '🎉', text: 'You earned 50 tokens for completing a session!', time: '10 min ago' },
    { icon: '⭐', text: 'Sarah Chen left you a 5-star review!', time: '1 hour ago' },
    { icon: '📅', text: 'Reminder: Session with Priya Sharma tomorrow at 10:00 AM', time: '2 hours ago' },
    { icon: '🤝', text: 'You were invited to join "Community Garden Initiative"', time: '5 hours ago' }
  ];
}

// Authentication
function checkAuth() {
  if (appState.currentUser) {
    showPage('dashboard-layout');
    updateDashboard();
  }
}

function handleRegister(event) {
  event.preventDefault();
  const name = document.getElementById('reg-name').value;
  const email = document.getElementById('reg-email').value;
  const location = document.getElementById('reg-location').value;
  const skills = document.getElementById('reg-skills').value;

  appState.currentUser = {
    id: Date.now(),
    name,
    email,
    location,
    skills: skills.split(',').map(s => s.trim()),
    memberSince: 'Oct 2024',
    sessions: 0,
    rating: 5.0,
    trustScore: 85
  };

  showNotification('🎉 Welcome to SkillBridge! Your account has been created.');
  showPage('dashboard-layout');
  updateDashboard();
}

function handleLogin(event) {
  event.preventDefault();
  const email = document.getElementById('login-email').value;

  // Mock login - create a demo user
  appState.currentUser = {
    id: 999,
    name: 'Demo User',
    email,
    location: 'San Francisco, CA',
    skills: ['Web Development', 'Design'],
    memberSince: 'Oct 2024',
    sessions: 24,
    rating: 4.8,
    trustScore: 94
  };

  showNotification('✨ Welcome back to SkillBridge!');
  showPage('dashboard-layout');
  updateDashboard();
}

function handleLogout() {
  appState.currentUser = null;
  showNotification('👋 You have been logged out.');
  showPage('landing-page');
}

// Page Navigation
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(page => {
    page.classList.remove('active');
  });
  document.getElementById(pageId).classList.add('active');
  appState.currentPage = pageId;

  // Initialize 3D animations if needed
  if (pageId === 'landing-page' && window.initLandingGlobe) {
    setTimeout(() => window.initLandingGlobe(), 100);
  }
}

function showDashboardPage(pageId) {
  document.querySelectorAll('.dashboard-page').forEach(page => {
    page.classList.remove('active');
  });
  document.getElementById(pageId).classList.add('active');
  appState.currentDashboardPage = pageId;

  // Update active nav item
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.remove('active');
    if (item.dataset.page === pageId) {
      item.classList.add('active');
    }
  });

  // Initialize page-specific content
  if (pageId === 'discover') {
    initDiscoverPage();
  } else if (pageId === 'sessions') {
    initSessionsPage();
  } else if (pageId === 'messages') {
    initMessagesPage();
  } else if (pageId === 'projects') {
    initProjectsPage();
  } else if (pageId === 'profile') {
    initProfilePage();
  } else if (pageId === 'tokens') {
    initTokensPage();
  }
}

// Update Dashboard
function updateDashboard() {
  if (!appState.currentUser) return;

  // Update user name
  const userName = document.getElementById('user-name-display');
  if (userName) userName.textContent = appState.currentUser.name;

  // Update token balance
  const tokenBalance = document.getElementById('token-balance');
  if (tokenBalance) {
    animateCounter(tokenBalance, 0, appState.tokens, 1000);
  }

  // Update stats
  document.getElementById('total-sessions').textContent = appState.currentUser.sessions || 24;
  document.getElementById('skills-mastered').textContent = appState.currentUser.skills?.length || 8;
  document.getElementById('trust-score').textContent = (appState.currentUser.trustScore || 94) + '%';

  // Initialize 3D coin
  setTimeout(() => {
    if (window.initCoin3D) {
      window.initCoin3D('coin-3d-container');
    }
  }, 100);

  // Populate upcoming sessions
  populateUpcomingSessions();
  populateAIRecommendations();
  populateNotifications();
}

function populateUpcomingSessions() {
  const container = document.getElementById('upcoming-sessions-list');
  if (!container) return;

  const upcomingSessions = appState.sessions.filter(s => s.status === 'scheduled').slice(0, 3);
  
  if (upcomingSessions.length === 0) {
    container.innerHTML = '<p style="color: var(--color-text-secondary);">No upcoming sessions</p>';
    return;
  }

  container.innerHTML = upcomingSessions.map(session => `
    <div class="session-item">
      <div class="session-icon">📅</div>
      <div class="session-info">
        <div class="session-title">${session.skill} with ${session.partnerName}</div>
        <div class="session-time">${session.date} at ${session.time}</div>
      </div>
    </div>
  `).join('');
}

function populateAIRecommendations() {
  const container = document.getElementById('ai-recommendations');
  if (!container) return;

  // Get 3 random users as recommendations
  const recommendations = mockUsers.filter(u => u.rating >= 4.8).slice(0, 3);

  container.innerHTML = recommendations.map(user => `
    <div class="recommendation-item" onclick="showUserProfile(${user.id})">
      <div class="recommendation-avatar">${user.name.charAt(0)}</div>
      <div class="recommendation-name">${user.name}</div>
      <div class="recommendation-skill">${user.skill}</div>
    </div>
  `).join('');
}

function populateNotifications() {
  const container = document.getElementById('notifications-list');
  if (!container) return;

  container.innerHTML = appState.notifications.slice(0, 4).map(notif => `
    <div class="notification-item">
      <div class="notification-icon">${notif.icon}</div>
      <div class="notification-content">
        <div class="notification-text">${notif.text}</div>
        <div class="notification-time">${notif.time}</div>
      </div>
    </div>
  `).join('');
}

// Discover Page
function initDiscoverPage() {
  populateFilters();
  displaySkills();
}

function populateFilters() {
  // Categories
  const categoriesContainer = document.getElementById('category-filters');
  if (categoriesContainer) {
    categoriesContainer.innerHTML = categories.map(cat => `
      <div class="filter-option">
        <input type="checkbox" id="cat-${cat.name}" value="${cat.name}" onchange="filterSkills()">
        <label for="cat-${cat.name}">${cat.name}</label>
      </div>
    `).join('');
  }

  // Distance
  const distanceContainer = document.getElementById('distance-filters');
  if (distanceContainer) {
    distanceContainer.innerHTML = `
      <div class="filter-option">
        <input type="checkbox" id="dist-5" value="5" onchange="filterSkills()">
        <label for="dist-5">< 5 km</label>
      </div>
      <div class="filter-option">
        <input type="checkbox" id="dist-10" value="10" onchange="filterSkills()">
        <label for="dist-10">5-10 km</label>
      </div>
      <div class="filter-option">
        <input type="checkbox" id="dist-20" value="20" onchange="filterSkills()">
        <label for="dist-20">10-20 km</label>
      </div>
      <div class="filter-option">
        <input type="checkbox" id="dist-more" value="999" onchange="filterSkills()">
        <label for="dist-more">20+ km</label>
      </div>
    `;
  }

  // Rating
  const ratingContainer = document.getElementById('rating-filters');
  if (ratingContainer) {
    ratingContainer.innerHTML = `
      <div class="filter-option">
        <input type="checkbox" id="rating-4" value="4" onchange="filterSkills()">
        <label for="rating-4">4+ stars</label>
      </div>
      <div class="filter-option">
        <input type="checkbox" id="rating-3" value="3" onchange="filterSkills()">
        <label for="rating-3">3+ stars</label>
      </div>
    `;
  }

  // Availability
  const availContainer = document.getElementById('availability-filters');
  if (availContainer) {
    availContainer.innerHTML = `
      <div class="filter-option">
        <input type="checkbox" id="avail-now" value="now" onchange="filterSkills()">
        <label for="avail-now">Available Now</label>
      </div>
      <div class="filter-option">
        <input type="checkbox" id="avail-week" value="week" onchange="filterSkills()">
        <label for="avail-week">This Week</label>
      </div>
      <div class="filter-option">
        <input type="checkbox" id="avail-month" value="month" onchange="filterSkills()">
        <label for="avail-month">This Month</label>
      </div>
    `;
  }
}

function displaySkills(filteredUsers = mockUsers) {
  const container = document.getElementById('skills-grid');
  if (!container) return;

  container.innerHTML = filteredUsers.map(user => `
    <div class="skill-card">
      <div class="skill-card-header">
        <div class="skill-avatar">${user.name.charAt(0)}</div>
        <div class="skill-user-info">
          <div class="skill-user-name">${user.name}</div>
          <div class="skill-name">${user.skill}</div>
        </div>
      </div>
      <div class="skill-rating">
        <div class="stars">${'⭐'.repeat(Math.floor(user.rating))}</div>
        <div class="review-count">${user.reviews} reviews</div>
      </div>
      <div class="skill-meta">
        <div class="meta-item">
          <i class="fas fa-map-marker-alt"></i>
          <span>${user.distance} km away</span>
        </div>
        <div class="meta-item">
          <i class="fas fa-coins"></i>
          <span>${user.tokensPerHour} tokens/hr</span>
        </div>
      </div>
      <div class="skill-actions">
        <button class="btn btn-secondary btn-sm" onclick="showUserProfile(${user.id})">View Profile</button>
        <button class="btn btn-primary btn-sm" onclick="bookSession(${user.id})">Book Session</button>
      </div>
    </div>
  `).join('');

  document.getElementById('results-count').textContent = `Showing ${filteredUsers.length} skills`;
}

function filterSkills() {
  const searchTerm = document.getElementById('skill-search')?.value.toLowerCase() || '';
  
  let filtered = mockUsers.filter(user => {
    return user.name.toLowerCase().includes(searchTerm) ||
           user.skill.toLowerCase().includes(searchTerm) ||
           user.location.toLowerCase().includes(searchTerm);
  });

  displaySkills(filtered);
}

function clearFilters() {
  document.querySelectorAll('.filter-option input[type="checkbox"]').forEach(cb => cb.checked = false);
  document.getElementById('skill-search').value = '';
  displaySkills(mockUsers);
}

// Sessions Page
function initSessionsPage() {
  switchSessionTab('upcoming');
}

function switchSessionTab(tab) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.querySelector(`.tab[data-tab="${tab}"]`)?.classList.add('active');

  const container = document.getElementById('sessions-container');
  if (!container) return;

  let sessions = [];
  if (tab === 'upcoming') {
    sessions = appState.sessions.filter(s => s.status === 'scheduled');
  } else if (tab === 'past') {
    sessions = appState.sessions.filter(s => s.status === 'completed');
  } else if (tab === 'cancelled') {
    sessions = appState.sessions.filter(s => s.status === 'cancelled');
  }

  if (sessions.length === 0) {
    container.innerHTML = '<p style="color: var(--color-text-secondary); text-align: center; padding: 2rem;">No sessions found</p>';
    return;
  }

  container.innerHTML = sessions.map(session => `
    <div class="session-card">
      <div class="session-card-icon">📚</div>
      <div class="session-card-content">
        <div class="session-card-header">
          <div>
            <div class="session-card-title">${session.skill}</div>
            <div class="session-partner">with ${session.partnerName}</div>
          </div>
          <span class="status status--${session.status}">${session.status}</span>
        </div>
        <div class="session-details">
          <div class="detail-item">
            <i class="fas fa-calendar"></i>
            <span>${session.date}</span>
          </div>
          <div class="detail-item">
            <i class="fas fa-clock"></i>
            <span>${session.time} (${session.duration})</span>
          </div>
          <div class="detail-item">
            <i class="fas fa-map-marker-alt"></i>
            <span>${session.location}</span>
          </div>
        </div>
        <div class="session-card-actions">
          ${session.status === 'scheduled' ? `
            <button class="btn btn-primary btn-sm" onclick="joinVideoCall('${session.partnerName}')">Join Call</button>
            <button class="btn btn-secondary btn-sm">Reschedule</button>
            <button class="btn btn-outline btn-sm">Cancel</button>
          ` : ''}
          ${session.status === 'completed' ? `
            <button class="btn btn-primary btn-sm" onclick="showReviewModal(${session.partnerId})">Rate & Review</button>
          ` : ''}
        </div>
      </div>
    </div>
  `).join('');
}

// Messages Page
function initMessagesPage() {
  populateConversations();
  if (appState.messages.length > 0) {
    selectConversation(appState.messages[0]);
  }
}

function populateConversations() {
  const container = document.getElementById('conversations-list');
  if (!container) return;

  container.innerHTML = appState.messages.map(conv => `
    <div class="conversation-item ${appState.activeConversation?.id === conv.id ? 'active' : ''}" onclick="selectConversation(${JSON.stringify(conv).replace(/"/g, '&quot;')})">
      <div class="conversation-avatar">
        ${conv.userName.charAt(0)}
        ${conv.online ? '<div class="online-indicator"></div>' : ''}
      </div>
      <div class="conversation-info">
        <div class="conversation-name">${conv.userName}</div>
        <div class="conversation-preview">${conv.messages[conv.messages.length - 1]?.text || ''}</div>
      </div>
    </div>
  `).join('');
}

function selectConversation(conv) {
  if (typeof conv === 'string') {
    conv = JSON.parse(conv);
  }
  appState.activeConversation = conv;

  const chatHeader = document.getElementById('chat-header');
  chatHeader.innerHTML = `
    <div class="conversation-avatar">
      ${conv.userName.charAt(0)}
      ${conv.online ? '<div class="online-indicator"></div>' : ''}
    </div>
    <div>
      <div class="conversation-name">${conv.userName}</div>
      <div style="color: var(--color-text-secondary); font-size: 0.9rem;">${conv.online ? 'Online' : 'Offline'}</div>
    </div>
  `;

  const chatMessages = document.getElementById('chat-messages');
  chatMessages.innerHTML = conv.messages.map(msg => `
    <div class="message ${msg.sent ? 'sent' : 'received'}">
      <div class="message-avatar">${msg.sent ? 'You' : conv.userName.charAt(0)}</div>
      <div class="message-content">
        <div class="message-text">${msg.text}</div>
        <div class="message-time">${msg.time}</div>
      </div>
    </div>
  `).join('');

  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function sendMessage() {
  const input = document.getElementById('message-input');
  if (!input || !input.value.trim()) return;

  const message = {
    text: input.value,
    sent: true,
    time: 'Just now'
  };

  appState.activeConversation.messages.push(message);
  selectConversation(appState.activeConversation);
  input.value = '';

  showNotification('✉️ Message sent!');
}

function handleMessageKeyPress(event) {
  if (event.key === 'Enter') {
    sendMessage();
  }
}

function startNewMessage() {
  showNotification('💬 Select a user from Discover to start a conversation');
}

function toggleEmojiPicker() {
  showNotification('😊 Emoji picker would open here');
}

function attachFile() {
  showNotification('📎 File attachment would open here');
}

// Projects Page
function initProjectsPage() {
  const container = document.getElementById('projects-grid');
  if (!container) return;

  container.innerHTML = appState.projects.map(project => `
    <div class="project-card">
      <div class="project-header">
        <div class="project-title">${project.title}</div>
        <span class="status status--${project.status.toLowerCase()}">${project.status}</span>
      </div>
      <div class="project-description">${project.description}</div>
      <div class="project-skills">
        ${project.skillsNeeded.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
      </div>
      <div class="project-meta">
        <div><i class="fas fa-users"></i> ${project.teamSize}</div>
        <div><i class="fas fa-map-marker-alt"></i> ${project.location}</div>
        <div><i class="fas fa-calendar"></i> ${project.startDate}</div>
      </div>
      <div class="project-actions">
        <button class="btn btn-secondary btn-sm" onclick="viewProjectDetails(${project.id})">View Details</button>
        <button class="btn btn-primary btn-sm" onclick="joinProject(${project.id})">Join Project</button>
      </div>
    </div>
  `).join('');
}

function viewProjectDetails(projectId) {
  const project = appState.projects.find(p => p.id === projectId);
  if (!project) return;
  showNotification(`📋 Viewing details for: ${project.title}`);
}

function joinProject(projectId) {
  const project = appState.projects.find(p => p.id === projectId);
  if (!project) return;
  showNotification(`🎉 You joined: ${project.title}!`);
  appState.tokens += 10;
  updateTokenDisplay();
}

function showCreateProjectModal() {
  openModal('create-project-modal');
}

function handleCreateProject(event) {
  event.preventDefault();
  showNotification('🚀 Project created successfully!');
  closeModal('create-project-modal');
  appState.tokens += 20;
  updateTokenDisplay();
}

// Profile Page
function initProfilePage() {
  if (!appState.currentUser) return;

  document.getElementById('profile-name').textContent = appState.currentUser.name;
  document.getElementById('profile-location').textContent = appState.currentUser.location;
  document.getElementById('profile-sessions').textContent = appState.currentUser.sessions;
  document.getElementById('profile-rating').textContent = appState.currentUser.rating;
  document.getElementById('profile-trust').textContent = appState.currentUser.trustScore + '%';

  // Skills
  const skillsContainer = document.getElementById('profile-skills');
  if (skillsContainer) {
    skillsContainer.innerHTML = appState.currentUser.skills.map(skill => `
      <div class="skill-item">
        <span class="skill-item-name">${skill}</span>
        <span class="skill-level">Advanced</span>
      </div>
    `).join('');
  }

  // Badges
  const badgesContainer = document.getElementById('profile-badges');
  if (badgesContainer) {
    badgesContainer.innerHTML = badges.slice(0, 4).map(badge => `
      <div class="badge-item">
        <div class="badge-icon">${badge.icon}</div>
        <div class="badge-name">${badge.name}</div>
        <div class="badge-description">${badge.description}</div>
      </div>
    `).join('');
  }

  // Reviews
  const reviewsContainer = document.getElementById('profile-reviews');
  if (reviewsContainer) {
    reviewsContainer.innerHTML = `
      <div class="review-item">
        <div class="review-header">
          <span class="reviewer-name">Sarah Chen</span>
          <span class="review-rating">⭐⭐⭐⭐⭐</span>
        </div>
        <div class="review-text">Excellent learning experience! Very patient and knowledgeable.</div>
      </div>
      <div class="review-item">
        <div class="review-header">
          <span class="reviewer-name">David Lee</span>
          <span class="review-rating">⭐⭐⭐⭐⭐</span>
        </div>
        <div class="review-text">Great session! Learned a lot and looking forward to the next one.</div>
      </div>
    `;
  }
}

function showUserProfile(userId) {
  const user = mockUsers.find(u => u.id === userId);
  if (!user) return;

  const content = document.getElementById('modal-profile-content');
  if (!content) return;

  content.innerHTML = `
    <div class="profile-header">
      <div class="profile-cover"></div>
      <div class="profile-info">
        <div class="profile-avatar">
          <div class="avatar-circle">${user.name.charAt(0)}</div>
        </div>
        <div class="profile-details">
          <h2>${user.name}</h2>
          <p>${user.location}</p>
          <div class="profile-stats">
            <div class="profile-stat">
              <strong>${user.sessions}</strong>
              <span>Sessions</span>
            </div>
            <div class="profile-stat">
              <strong>${user.rating}</strong>
              <span>Rating</span>
            </div>
            <div class="profile-stat">
              <strong>${user.trustScore}%</strong>
              <span>Trust Score</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div style="padding: 2rem;">
      <h3>About</h3>
      <p style="color: var(--color-text-secondary); margin-bottom: 2rem;">${user.bio}</p>
      <h3>Primary Skill</h3>
      <div class="skill-tag" style="margin-bottom: 2rem;">${user.skill} - ${user.proficiency}</div>
      <div style="display: flex; gap: 1rem;">
        <button class="btn btn-primary" onclick="bookSession(${user.id})">Book Session</button>
        <button class="btn btn-secondary" onclick="messageUser(${user.id})">Send Message</button>
      </div>
    </div>
  `;

  openModal('user-profile-modal');
}

function messageUser(userId) {
  closeModal('user-profile-modal');
  showDashboardPage('messages');
  showNotification('💬 Opening conversation...');
}

// Tokens Page
function initTokensPage() {
  updateTokenDisplay();
  
  // Initialize large coin
  setTimeout(() => {
    if (window.initCoin3D) {
      window.initCoin3D('coin-large-3d');
    }
  }, 100);

  // Transaction history
  const transactionContainer = document.getElementById('transaction-history');
  if (transactionContainer) {
    transactionContainer.innerHTML = `
      <div class="transaction-item">
        <div>
          <div class="transaction-description">Session Completed</div>
          <div class="transaction-date">Oct 20, 2024</div>
        </div>
        <div class="transaction-amount positive">+50</div>
      </div>
      <div class="transaction-item">
        <div>
          <div class="transaction-description">5-Star Review Received</div>
          <div class="transaction-date">Oct 18, 2024</div>
        </div>
        <div class="transaction-amount positive">+25</div>
      </div>
      <div class="transaction-item">
        <div>
          <div class="transaction-description">Booked Session</div>
          <div class="transaction-date">Oct 15, 2024</div>
        </div>
        <div class="transaction-amount negative">-30</div>
      </div>
      <div class="transaction-item">
        <div>
          <div class="transaction-description">Profile Completed</div>
          <div class="transaction-date">Oct 10, 2024</div>
        </div>
        <div class="transaction-amount positive">+10</div>
      </div>
    `;
  }

  // Leaderboard
  const leaderboardContainer = document.getElementById('leaderboard');
  if (leaderboardContainer) {
    const topUsers = mockUsers.sort((a, b) => b.sessions - a.sessions).slice(0, 5);
    leaderboardContainer.innerHTML = topUsers.map((user, index) => `
      <div class="leaderboard-item">
        <div class="leaderboard-rank">${index + 1}</div>
        <div class="leaderboard-info">
          <div class="leaderboard-name">${user.name}</div>
          <div class="leaderboard-score">${user.sessions} sessions</div>
        </div>
        <div class="leaderboard-tokens">${user.sessions * 50}</div>
      </div>
    `).join('');
  }
}

function updateTokenDisplay() {
  const displays = ['token-balance', 'token-balance-large'];
  displays.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      animateCounter(el, parseInt(el.textContent) || 0, appState.tokens, 500);
    }
  });
}

// Booking
function bookSession(userId) {
  appState.selectedUser = mockUsers.find(u => u.id === userId);
  appState.bookingStep = 1;
  openModal('booking-modal');
  showBookingStep(1);
}

function showBookingModal() {
  if (mockUsers.length > 0) {
    bookSession(mockUsers[0].id);
  }
}

function showBookingStep(step) {
  appState.bookingStep = step;
  
  // Update step indicators
  document.querySelectorAll('.step').forEach((el, index) => {
    el.classList.remove('active', 'completed');
    if (index + 1 < step) el.classList.add('completed');
    if (index + 1 === step) el.classList.add('active');
  });

  const content = document.getElementById('booking-step-content');
  if (!content) return;

  const user = appState.selectedUser;

  switch(step) {
    case 1:
      content.innerHTML = `
        <h3>Select Session Type</h3>
        <div style="display: flex; flex-direction: column; gap: 1rem; margin-top: 1rem;">
          <div class="form-group">
            <label class="form-label">Skill</label>
            <input type="text" class="form-control" value="${user.skill}" readonly>
          </div>
          <div class="form-group">
            <label class="form-label">Session Type</label>
            <select class="form-control" id="session-type">
              <option value="online">Online (Video Call)</option>
              <option value="in-person">In-Person</option>
            </select>
          </div>
          <button class="btn btn-primary btn-full-width" onclick="showBookingStep(2)">Next</button>
        </div>
      `;
      break;
    case 2:
      content.innerHTML = `
        <h3>Choose Date & Time</h3>
        <div style="display: flex; flex-direction: column; gap: 1rem; margin-top: 1rem;">
          <div class="form-group">
            <label class="form-label">Date</label>
            <input type="date" class="form-control" id="session-date" min="${new Date().toISOString().split('T')[0]}">
          </div>
          <div class="form-group">
            <label class="form-label">Time</label>
            <input type="time" class="form-control" id="session-time">
          </div>
          <div class="form-group">
            <label class="form-label">Duration</label>
            <select class="form-control" id="session-duration">
              <option value="1">1 hour</option>
              <option value="2">2 hours</option>
              <option value="3">3 hours</option>
            </select>
          </div>
          <div style="display: flex; gap: 0.5rem;">
            <button class="btn btn-secondary" onclick="showBookingStep(1)">Back</button>
            <button class="btn btn-primary" style="flex: 1;" onclick="showBookingStep(3)">Next</button>
          </div>
        </div>
      `;
      break;
    case 3:
      content.innerHTML = `
        <h3>Session Details</h3>
        <div style="display: flex; flex-direction: column; gap: 1rem; margin-top: 1rem;">
          <div class="form-group">
            <label class="form-label">What would you like to learn?</label>
            <textarea class="form-control" rows="3" id="session-notes" placeholder="Describe your learning goals..."></textarea>
          </div>
          <div class="form-group">
            <label class="form-label">Special Requests</label>
            <input type="text" class="form-control" id="session-requests" placeholder="Any special requirements?">
          </div>
          <div style="display: flex; gap: 0.5rem;">
            <button class="btn btn-secondary" onclick="showBookingStep(2)">Back</button>
            <button class="btn btn-primary" style="flex: 1;" onclick="showBookingStep(4)">Next</button>
          </div>
        </div>
      `;
      break;
    case 4:
      const duration = 2; // default
      const cost = user.tokensPerHour * duration;
      content.innerHTML = `
        <h3>Confirm Booking</h3>
        <div style="display: flex; flex-direction: column; gap: 1rem; margin-top: 1rem;">
          <div class="card">
            <div class="card__body">
              <h4 style="margin-bottom: 1rem;">${user.skill} Session</h4>
              <p><strong>Instructor:</strong> ${user.name}</p>
              <p><strong>Duration:</strong> ${duration} hours</p>
              <p><strong>Cost:</strong> ${cost} tokens</p>
              <div style="background: var(--color-bg); padding: 1rem; border-radius: var(--radius-sm); margin-top: 1rem;">
                <p style="margin: 0;"><strong>Your Balance:</strong> ${appState.tokens} tokens</p>
                <p style="margin: 0;"><strong>After Booking:</strong> ${appState.tokens - cost} tokens</p>
              </div>
            </div>
          </div>
          <div style="display: flex; gap: 0.5rem;">
            <button class="btn btn-secondary" onclick="showBookingStep(3)">Back</button>
            <button class="btn btn-primary" style="flex: 1;" onclick="confirmBooking(${user.id}, ${cost})">Confirm Booking</button>
          </div>
        </div>
      `;
      break;
  }
}

function confirmBooking(userId, cost) {
  if (appState.tokens < cost) {
    showNotification('❌ Insufficient tokens!');
    return;
  }

  const user = mockUsers.find(u => u.id === userId);
  appState.tokens -= cost;
  
  // Add new session
  appState.sessions.push({
    id: Date.now(),
    partnerId: userId,
    partnerName: user.name,
    skill: user.skill,
    date: '2024-11-01',
    time: '14:00',
    duration: '2 hours',
    status: 'scheduled',
    type: 'online',
    location: 'Video Call'
  });

  updateTokenDisplay();
  closeModal('booking-modal');
  showNotification('🎉 Session booked successfully!');
  
  // Show confetti effect
  createConfetti();
}

// Video Call
function joinVideoCall(partnerName) {
  document.getElementById('call-partner-name').textContent = partnerName;
  openModal('video-call-modal');
  startCallTimer();
}

let callTimerInterval;
function startCallTimer() {
  let seconds = 0;
  callTimerInterval = setInterval(() => {
    seconds++;
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    document.getElementById('call-timer').textContent = 
      `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }, 1000);
}

function endCall() {
  clearInterval(callTimerInterval);
  closeModal('video-call-modal');
  showNotification('📞 Call ended. Don\'t forget to leave a review!');
}

function toggleMic() {
  const icon = document.getElementById('mic-icon');
  icon.classList.toggle('fa-microphone');
  icon.classList.toggle('fa-microphone-slash');
  showNotification(icon.classList.contains('fa-microphone') ? '🎤 Microphone on' : '🔇 Microphone off');
}

function toggleCamera() {
  const icon = document.getElementById('camera-icon');
  icon.classList.toggle('fa-video');
  icon.classList.toggle('fa-video-slash');
  showNotification(icon.classList.contains('fa-video') ? '📹 Camera on' : '📷 Camera off');
}

function toggleScreenShare() {
  showNotification('🖥️ Screen sharing toggled');
}

function toggleWhiteboard() {
  showNotification('📝 Whiteboard toggled');
}

function showReviewModal(userId) {
  showNotification('⭐ Review form would open here');
}

// Modal Management
function openModal(modalId) {
  document.getElementById(modalId).classList.add('active');
}

function closeModal(modalId) {
  document.getElementById(modalId).classList.remove('active');
}

// Notifications
function showNotification(message) {
  const toast = document.getElementById('notification-toast');
  if (!toast) return;
  
  toast.textContent = message;
  toast.classList.add('show');
  
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

function showNotifications() {
  showNotification('🔔 Notifications panel would expand here');
}

// Settings
function toggleHighContrast() {
  document.body.classList.toggle('high-contrast');
  showNotification('🎨 High contrast mode toggled');
}

function toggleReducedMotion() {
  document.body.classList.toggle('reduced-motion');
  showNotification('⚡ Reduced motion toggled');
}

function changeFontSize() {
  const size = document.getElementById('font-size').value;
  document.body.className = document.body.className.replace(/font-\w+/g, '');
  document.body.classList.add(`font-${size}`);
  showNotification(`📝 Font size changed to ${size}`);
}

// Sidebar
function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}

// Utility Functions
function animateCounter(element, start, end, duration) {
  if (!element) return;
  const range = end - start;
  const increment = range / (duration / 16);
  let current = start;
  
  const timer = setInterval(() => {
    current += increment;
    if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
      current = end;
      clearInterval(timer);
    }
    element.textContent = Math.floor(current);
  }, 16);
}

function createConfetti() {
  const colors = ['#6366f1', '#8b5cf6', '#f59e0b', '#10b981'];
  const confettiCount = 50;
  
  for (let i = 0; i < confettiCount; i++) {
    const confetti = document.createElement('div');
    confetti.style.position = 'fixed';
    confetti.style.width = '10px';
    confetti.style.height = '10px';
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.left = Math.random() * window.innerWidth + 'px';
    confetti.style.top = '-10px';
    confetti.style.opacity = '1';
    confetti.style.transform = 'rotate(' + Math.random() * 360 + 'deg)';
    confetti.style.transition = 'all 2s ease-out';
    confetti.style.pointerEvents = 'none';
    confetti.style.zIndex = '10000';
    confetti.style.borderRadius = '2px';
    
    document.body.appendChild(confetti);
    
    setTimeout(() => {
      confetti.style.top = window.innerHeight + 'px';
      confetti.style.opacity = '0';
      confetti.style.transform = 'rotate(' + (Math.random() * 720 + 360) + 'deg)';
    }, 10);
    
    setTimeout(() => {
      confetti.remove();
    }, 2000);
  }
}

// Initialize app on load
document.addEventListener('DOMContentLoaded', initApp);