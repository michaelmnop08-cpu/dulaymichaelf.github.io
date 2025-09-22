// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  const icon = themeToggle.querySelector('i');
  if (document.body.classList.contains('dark-mode')) {
    icon.className = 'fas fa-sun';
  } else {
    icon.className = 'fas fa-moon';
  }
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  });
});

// Edit Website Button
const editBtn = document.getElementById('editBtn');
const mediaSection = document.getElementById('mediaSection');
const viewAdmin = document.getElementById('viewAdmin');

editBtn.addEventListener('click', () => {
  mediaSection.style.display = mediaSection.style.display === 'none' ? 'block' : 'none';
});

viewAdmin.addEventListener('click', (e) => {
  e.preventDefault();
  mediaSection.style.display = mediaSection.style.display === 'none' ? 'block' : 'none';
});

// File Upload System
const fileInput = document.getElementById('fileInput');
const uploadBtn = document.getElementById('uploadBtn');
const fileList = document.getElementById('fileList');

uploadBtn.addEventListener('click', () => {
  if (fileInput.files.length === 0) {
    alert('Please select at least one file.');
    return;
  }

  for (let file of fileInput.files) {
    const li = document.createElement('p');
    const fileIcon = file.type.includes('image') ? '📷' : 
                     file.type.includes('video') ? '🎬' : 
                     file.type.includes('pdf') ? '📄' : 
                     file.type.includes('doc') ? '📝' : '📎';
    li.innerHTML = `${fileIcon} <strong>${file.name}</strong> (${(file.size / 1000).toFixed(1)} KB)`;
    fileList.appendChild(li);

    // Save to browser storage
    const reader = new FileReader();
    reader.onload = function(e) {
      localStorage.setItem(file.name, e.target.result);
    };
    reader.readAsDataURL(file);
  }

  alert('✅ Files saved locally! Refresh page to view them.');
  fileInput.value = ''; // Clear input
});

// Load saved files on page load
window.addEventListener('load', () => {
  for (let key in localStorage) {
    if (key.endsWith('.jpg') || key.endsWith('.png') || key.endsWith('.pdf') || key.endsWith('.mp4') || key.endsWith('.docx')) {
      const li = document.createElement('p');
      const fileIcon = key.endsWith('.jpg') || key.endsWith('.png') ? '📷' : 
                       key.endsWith('.pdf') ? '📄' : 
                       key.endsWith('.mp4') ? '🎬' : '📝';
      li.innerHTML = `${fileIcon} <strong>${key}</strong>`;
      fileList.appendChild(li);
    }
  }

  // Load profile image if uploaded
  if (localStorage.getItem('profile.jpg') || localStorage.getItem('profile.png')) {
    const imgSrc = localStorage.getItem('profile.jpg') || localStorage.getItem('profile.png');
    document.getElementById('profileImage').src = imgSrc;
  }
});

// Contact Form (demo only)
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  alert('Thank you for your message! In a real deployment, this would be sent via Formspree or a backend.');
  this.reset();
});