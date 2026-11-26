'use strict';



// element toggle function
const elementToggleFunc = function (elem) { elem.classList.toggle("active"); }

const escapeHTML = function (value) {
  return String(value ?? "").replace(/[&<>"']/g, function (char) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    }[char];
  });
}

const setText = function (selector, value, root = document) {
  const element = root.querySelector(selector);
  if (element && value !== undefined) element.textContent = value;
}

const setAttr = function (selector, attr, value, root = document) {
  const element = root.querySelector(selector);
  if (element && value) element.setAttribute(attr, value);
}

const formatCategory = function (value) {
  return String(value || "").split(" ").map(function (word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
  }).join(" ");
}

const renderPortfolioData = function (data) {
  if (!data) return;

  const profile = data.profile || {};
  document.title = `${profile.name || "Portfolio"} - Personal Portfolio`;

  setText(".name", profile.name);
  setAttr(".name", "title", profile.name);
  setText(".info-content .title", profile.title);
  setAttr(".avatar-box img", "src", profile.avatar);
  setAttr(".avatar-box img", "alt", profile.name);

  const contacts = document.querySelectorAll(".contacts-list .contact-item");
  if (contacts[0]) {
    const emailLink = contacts[0].querySelector(".contact-link");
    if (emailLink && profile.email) {
      emailLink.textContent = profile.email;
      emailLink.href = `mailto:${profile.email}`;
    }
  }
  if (contacts[1]) {
    const phoneLink = contacts[1].querySelector(".contact-link");
    if (phoneLink && profile.phone) {
      phoneLink.textContent = profile.phone;
      phoneLink.href = `tel:${profile.phone.replace(/[^+\d]/g, "")}`;
    }
  }
  if (contacts[2]) {
    const birthday = contacts[2].querySelector("time");
    if (birthday && profile.birthday) birthday.textContent = profile.birthday;
    if (birthday && profile.birthdayDate) birthday.dateTime = profile.birthdayDate;
  }
  if (contacts[3]) setText("address", profile.location, contacts[3]);

  const socialList = document.querySelector(".social-list");
  if (socialList && Array.isArray(data.socials)) {
    socialList.innerHTML = data.socials.map(function (social) {
      return `
        <li class="social-item">
          <a href="${escapeHTML(social.url || "#")}" class="social-link" aria-label="${escapeHTML(social.name || "social link")}">
            <ion-icon name="${escapeHTML(social.name || "link-outline")}"></ion-icon>
          </a>
        </li>
      `;
    }).join("");
  }

  const aboutText = document.querySelector(".about-text");
  if (aboutText && Array.isArray(data.about)) {
    aboutText.innerHTML = data.about.map(function (paragraph) {
      return `<p>${escapeHTML(paragraph)}</p>`;
    }).join("");
  }

  const serviceList = document.querySelector(".service-list");
  if (serviceList && Array.isArray(data.services)) {
    serviceList.innerHTML = data.services.map(function (service) {
      return `
        <li class="service-item">
          <div class="service-icon-box">
            <img src="${escapeHTML(service.icon)}" alt="${escapeHTML(service.title)} icon" width="40">
          </div>
          <div class="service-content-box">
            <h4 class="h4 service-item-title">${escapeHTML(service.title)}</h4>
            <p class="service-item-text">${escapeHTML(service.text)}</p>
          </div>
        </li>
      `;
    }).join("");
  }

  const renderTimeline = function (list, items) {
    if (!list || !Array.isArray(items)) return;
    list.innerHTML = items.map(function (item) {
      const text = Array.isArray(item.details)
        ? item.details.map(escapeHTML).join("<br>")
        : escapeHTML(item.text);

      return `
        <li class="timeline-item">
          <h4 class="h4 timeline-item-title">${escapeHTML(item.title)}</h4>
          <span>${escapeHTML(item.period)}</span>
          <p class="timeline-text">${text}</p>
        </li>
      `;
    }).join("");
  }

  const timelines = document.querySelectorAll(".resume .timeline-list");
  renderTimeline(timelines[0], data.education);
  renderTimeline(timelines[1], data.experience);

  const skillsList = document.querySelector(".skills-list");
  if (skillsList && Array.isArray(data.skills)) {
    skillsList.innerHTML = data.skills.map(function (skill) {
      const value = Math.max(0, Math.min(100, Number(skill.value) || 0));
      return `
        <li class="skills-item">
          <div class="title-wrapper">
            <h5 class="h5">${escapeHTML(skill.name)}</h5>
            <data value="${value}">${value}%</data>
          </div>
          <div class="skill-progress-bg">
            <div class="skill-progress-fill" style="width: ${value}%;"></div>
          </div>
        </li>
      `;
    }).join("");
  }

  const categories = ["all"].concat([...(new Set((data.projects || []).map(function (project) {
    return project.category;
  }).filter(Boolean)))]);

  const filterList = document.querySelector(".filter-list");
  if (filterList && categories.length) {
    filterList.innerHTML = categories.map(function (category, index) {
      return `
        <li class="filter-item">
          <button class="${index === 0 ? "active" : ""}" data-filter-btn>${escapeHTML(category === "all" ? "All" : formatCategory(category))}</button>
        </li>
      `;
    }).join("");
  }

  const selectList = document.querySelector(".select-list");
  if (selectList && categories.length) {
    selectList.innerHTML = categories.map(function (category) {
      return `
        <li class="select-item">
          <button data-select-item>${escapeHTML(category === "all" ? "All" : formatCategory(category))}</button>
        </li>
      `;
    }).join("");
  }

  const projectList = document.querySelector(".project-list");
  if (projectList && Array.isArray(data.projects)) {
    projectList.innerHTML = data.projects.map(function (project) {
      return `
        <li class="project-item active" data-filter-item data-category="${escapeHTML(project.category)}">
          <a href="${escapeHTML(project.url || "#")}">
            <figure class="project-img">
              <div class="project-item-icon-box">
                <ion-icon name="eye-outline"></ion-icon>
              </div>
              <img src="${escapeHTML(project.image)}" alt="${escapeHTML(project.title)}" loading="lazy">
            </figure>
            <h3 class="project-title">${escapeHTML(project.title)}</h3>
            <p class="project-category">${escapeHTML(formatCategory(project.category))}</p>
          </a>
        </li>
      `;
    }).join("");
  }

  const blogList = document.querySelector(".blog-posts-list");
  if (blogList && Array.isArray(data.blogPosts)) {
    blogList.innerHTML = data.blogPosts.map(function (post) {
      return `
        <li class="blog-post-item">
          <a href="${escapeHTML(post.url || "#")}">
            <figure class="blog-banner-box">
              <img src="${escapeHTML(post.image)}" alt="${escapeHTML(post.title)}" loading="lazy">
            </figure>
            <div class="blog-content">
              <div class="blog-meta">
                <p class="blog-category">${escapeHTML(post.category)}</p>
                <span class="dot"></span>
                <time datetime="${escapeHTML(post.datetime)}">${escapeHTML(post.date)}</time>
              </div>
              <h3 class="h3 blog-item-title">${escapeHTML(post.title)}</h3>
              <p class="blog-text">${escapeHTML(post.text)}</p>
            </div>
          </a>
        </li>
      `;
    }).join("");
  }

  const testimonialsList = document.querySelector(".testimonials-list");
  const testimonialsSection = document.querySelector(".testimonials");
  const testimonialsModal = document.querySelector("[data-modal-container]");
  if (Array.isArray(data.testimonials) && data.testimonials.length === 0) {
    if (testimonialsSection) testimonialsSection.style.display = "none";
    if (testimonialsModal) testimonialsModal.style.display = "none";
  } else if (testimonialsList && Array.isArray(data.testimonials)) {
    testimonialsList.innerHTML = data.testimonials.map(function (testimonial) {
      return `
        <li class="testimonials-item">
          <div class="content-card" data-testimonials-item>
            <figure class="testimonials-avatar-box">
              <img src="${escapeHTML(testimonial.avatar)}" alt="${escapeHTML(testimonial.name)}" width="60" data-testimonials-avatar>
            </figure>
            <h4 class="h4 testimonials-item-title" data-testimonials-title>${escapeHTML(testimonial.name)}</h4>
            <div class="testimonials-text" data-testimonials-text>
              <p>${escapeHTML(testimonial.text)}</p>
            </div>
          </div>
        </li>
      `;
    }).join("");
  }

  const clientsSection = document.querySelector(".clients");
  const clientsList = document.querySelector(".clients-list");
  if (Array.isArray(data.clients) && data.clients.length === 0) {
    if (clientsSection) clientsSection.style.display = "none";
  } else if (clientsList && Array.isArray(data.clients)) {
    clientsList.innerHTML = data.clients.map(function (client) {
      return `
        <li class="clients-item">
          <a href="${escapeHTML(client.url || "#")}">
            <img src="${escapeHTML(client.logo)}" alt="${escapeHTML(client.name || "client logo")}">
          </a>
        </li>
      `;
    }).join("");
  }

  setAttr(".mapbox iframe", "src", profile.mapEmbedUrl);
}

renderPortfolioData(window.portfolioData);



// sidebar variables
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

// sidebar toggle functionality for mobile
sidebarBtn.addEventListener("click", function () { elementToggleFunc(sidebar); });



// testimonials variables
const testimonialsItem = document.querySelectorAll("[data-testimonials-item]");
const modalContainer = document.querySelector("[data-modal-container]");
const modalCloseBtn = document.querySelector("[data-modal-close-btn]");
const overlay = document.querySelector("[data-overlay]");

// modal variable
const modalImg = document.querySelector("[data-modal-img]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalText = document.querySelector("[data-modal-text]");

// modal toggle function
const testimonialsModalFunc = function () {
  modalContainer.classList.toggle("active");
  overlay.classList.toggle("active");
}

// add click event to all modal items
for (let i = 0; i < testimonialsItem.length; i++) {

  testimonialsItem[i].addEventListener("click", function () {

    modalImg.src = this.querySelector("[data-testimonials-avatar]").src;
    modalImg.alt = this.querySelector("[data-testimonials-avatar]").alt;
    modalTitle.innerHTML = this.querySelector("[data-testimonials-title]").innerHTML;
    modalText.innerHTML = this.querySelector("[data-testimonials-text]").innerHTML;

    testimonialsModalFunc();

  });

}

// add click event to modal close button
modalCloseBtn.addEventListener("click", testimonialsModalFunc);
overlay.addEventListener("click", testimonialsModalFunc);



// custom select variables
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-selecct-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");

select.addEventListener("click", function () { elementToggleFunc(this); });

// add event in all select items
for (let i = 0; i < selectItems.length; i++) {
  selectItems[i].addEventListener("click", function () {

    let selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    elementToggleFunc(select);
    filterFunc(selectedValue);

  });
}

// filter variables
const filterItems = document.querySelectorAll("[data-filter-item]");

const filterFunc = function (selectedValue) {

  for (let i = 0; i < filterItems.length; i++) {

    if (selectedValue === "all") {
      filterItems[i].classList.add("active");
    } else if (selectedValue === filterItems[i].dataset.category) {
      filterItems[i].classList.add("active");
    } else {
      filterItems[i].classList.remove("active");
    }

  }

}

// add event in all filter button items for large screen
let lastClickedBtn = filterBtn[0];

for (let i = 0; i < filterBtn.length; i++) {

  filterBtn[i].addEventListener("click", function () {

    let selectedValue = this.innerText.toLowerCase();
    selectValue.innerText = this.innerText;
    filterFunc(selectedValue);

    lastClickedBtn.classList.remove("active");
    this.classList.add("active");
    lastClickedBtn = this;

  });

}



// contact form variables
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

// add event to all form input field
for (let i = 0; i < formInputs.length; i++) {
  formInputs[i].addEventListener("input", function () {

    // check form validation
    if (form.checkValidity()) {
      formBtn.removeAttribute("disabled");
    } else {
      formBtn.setAttribute("disabled", "");
    }

  });
}



// page navigation variables
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

// add event to all nav link
for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function () {

    for (let i = 0; i < pages.length; i++) {
      if (this.innerHTML.toLowerCase() === pages[i].dataset.page) {
        pages[i].classList.add("active");
        navigationLinks[i].classList.add("active");
        window.scrollTo(0, 0);
      } else {
        pages[i].classList.remove("active");
        navigationLinks[i].classList.remove("active");
      }
    }

  });
}
