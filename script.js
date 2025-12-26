// Links data - customize these with your actual links
const links = [
    {
        title: "Main Channel",
        url: "https://www.youtube.com/@RocPulse",
        iconUrl: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/youtube.svg",
        variant: "primary"
    },
    {
        title: "Twitter/X",
        url: "https://x.com/rocpulse",
        iconUrl: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/x-light.svg",
        variant: "primary"
    },
    {
        title: "Contact Us",
        url: "#contact",
        icon: "📧",
        variant: "tertiary",
        isContact: true
    }
];

// Function to create 3D button elements
function createButton(link) {
    const button = document.createElement('a');
    button.href = link.url;
    button.className = `link-button ${link.variant}`;

    // Don't open in new tab if it's the contact button
    if (!link.isContact) {
        button.target = "_blank";
        button.rel = "noopener noreferrer";
    }

    // Add icon if provided
    if (link.iconUrl) {
        const icon = document.createElement('img');
        icon.className = 'icon-img';
        icon.src = link.iconUrl;
        icon.alt = '';
        button.appendChild(icon);
    } else if (link.icon) {
        const icon = document.createElement('span');
        icon.className = 'icon';
        icon.textContent = link.icon;
        button.appendChild(icon);
    }

    // Add title text
    const text = document.createElement('span');
    text.textContent = link.title;
    button.appendChild(text);

    // Add 3D tilt effect on mouse move
    button.addEventListener('mousemove', (e) => {
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;

        button.style.transform = `
            translateY(-4px)
            translateZ(20px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
        `;
    });

    // Reset transform on mouse leave
    button.addEventListener('mouseleave', () => {
        button.style.transform = '';
    });

    return button;
}

// Initialize the page
function init() {
    const container = document.getElementById('linksContainer');

    // Create and append all buttons
    links.forEach(link => {
        const button = createButton(link);
        container.appendChild(button);
    });
}

// Check if it's Christmas and add festive elements
function checkChristmas() {
    const today = new Date();
    const month = today.getMonth(); // 0-11 (11 = December)
    const day = today.getDate();

    // Check if it's December 24-26 (Christmas Eve, Christmas, Boxing Day)
    if (month === 11 && day >= 24 && day <= 26) {
        addChristmasElements();
    }
}

function addChristmasElements() {
    // Add Christmas class to body
    document.body.classList.add('christmas-mode');

    // Add snowflakes
    createSnowflakes();
}

function createSnowflakes() {
    const snowContainer = document.createElement('div');
    snowContainer.className = 'snow-container';
    document.body.appendChild(snowContainer);

    // Create 50 snowflakes
    for (let i = 0; i < 50; i++) {
        const snowflake = document.createElement('div');
        snowflake.className = 'snowflake';
        snowflake.innerHTML = '❄';
        snowflake.style.left = Math.random() * 100 + '%';
        snowflake.style.animationDuration = (Math.random() * 3 + 2) + 's';
        snowflake.style.animationDelay = Math.random() * 5 + 's';
        snowflake.style.fontSize = (Math.random() * 10 + 10) + 'px';
        snowflake.style.opacity = Math.random() * 0.6 + 0.4;
        snowContainer.appendChild(snowflake);
    }
}


// Update copyright year
function updateCopyrightYear() {
    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
}

// Hamburger menu toggle
function initHamburgerMenu() {
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');

    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
        });

        // Close menu when clicking on a link
        const mobileLinks = document.querySelectorAll('.mobile-link');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
            });
        });
    }
}

// Video Modal functionality
function initVideoModal() {
    const modal = document.getElementById('videoModal');
    const latestBtn = document.getElementById('latestBtn');
    const latestBtnMobile = document.getElementById('latestBtnMobile');
    const podcastBtn = document.getElementById('podcastBtn');
    const podcastBtnMobile = document.getElementById('podcastBtnMobile');
    const closeBtn = document.querySelector('.video-close');
    const videoContent = document.getElementById('videoContent');

    const SWAMPDOGGAMES_CHANNEL_ID = 'UCmNDU5RK8RGGx_RN5Hzc7qQ'; // SwampDogGames channel ID
    const LIVESTREAMS_CHANNEL_ID = 'UCxvCQd5gR-ZGkPbp5dRPPiQ'; // SwampDogLivestreams channel ID

    async function loadLatestVideo(channelId, channelName, channelUrl) {
        try {
            // Show loading message
            videoContent.innerHTML = '<div class="video-loading">Loading latest video...</div>';

            // Try to get the latest video from the RSS feed
            const rssUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`;

            let xmlText = null;
            let success = false;

            // Try multiple CORS proxies with timeout
            const proxies = [
                { url: 'https://api.allorigins.win/get?url=', type: 'json' },
                { url: 'https://corsproxy.io/?', type: 'text' },
                { url: 'https://proxy.cors.sh/', type: 'text' },
                { url: 'https://api.codetabs.com/v1/proxy?quest=', type: 'text' }
            ];

            for (const proxy of proxies) {
                try {
                    console.log('Trying proxy:', proxy.url);

                    const controller = new AbortController();
                    const timeoutId = setTimeout(() => controller.abort(), 5000); // 5 second timeout

                    const response = await fetch(proxy.url + encodeURIComponent(rssUrl), {
                        method: 'GET',
                        headers: {
                            'Accept': 'application/xml, text/xml, application/json, */*'
                        },
                        signal: controller.signal
                    });

                    clearTimeout(timeoutId);

                    if (response.ok) {
                        console.log('Response status:', response.status, 'from:', proxy.url);

                        if (proxy.type === 'json') {
                            const data = await response.json();
                            xmlText = data.contents;
                            console.log('Got JSON response, extracted contents');

                            // Decode HTML entities if present
                            const tempDiv = document.createElement('div');
                            tempDiv.innerHTML = xmlText;
                            xmlText = tempDiv.textContent || tempDiv.innerText || xmlText;
                        } else {
                            xmlText = await response.text();
                            console.log('Got text response');
                        }

                        if (xmlText && xmlText.length > 0) {
                            console.log('Successfully fetched from:', proxy.url, 'Length:', xmlText.length);
                            success = true;
                            break;
                        }
                    }
                } catch (proxyError) {
                    console.log('Proxy failed:', proxy.url, proxyError.message);
                    continue;
                }
            }

            if (!success || !xmlText) {
                console.error('All proxies failed or returned empty content');
                throw new Error('All proxies failed');
            }

            console.log('XML text preview:', xmlText.substring(0, 200));

            // Parse XML
            const parser = new DOMParser();
            const xmlDoc = parser.parseFromString(xmlText, 'text/xml');

            // Check for parse errors
            const parseError = xmlDoc.querySelector('parsererror');
            if (parseError) {
                console.error('XML parse error:', parseError.textContent);
                throw new Error('Failed to parse XML');
            }

            // Get the first (latest) video entry
            const entries = xmlDoc.querySelectorAll('entry');
            console.log('Found entries:', entries.length);

            if (entries.length > 0) {
                const firstEntry = entries[0];

                // Try multiple ways to get video ID
                let videoId = firstEntry.querySelector('videoId')?.textContent;
                if (!videoId) {
                    videoId = firstEntry.querySelector('yt\\:videoId')?.textContent;
                }
                if (!videoId) {
                    // Try getting from link element
                    const link = firstEntry.querySelector('link[rel="alternate"]');
                    if (link) {
                        const href = link.getAttribute('href');
                        const match = href?.match(/watch\?v=([^&]+)/);
                        if (match) videoId = match[1];
                    }
                }

                const title = firstEntry.querySelector('title')?.textContent || 'Latest Video';
                const videoUrl = `https://www.youtube.com/watch?v=${videoId}`;

                console.log('Video ID:', videoId, 'Title:', title);

                if (videoId) {
                    // Display with both embedded player and direct link option
                    videoContent.innerHTML = `
                        <h3 class="video-title">${title}</h3>
                        <div class="video-wrapper">
                            <iframe
                                src="https://www.youtube.com/embed/${videoId}"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowfullscreen>
                            </iframe>
                        </div>
                        <div style="margin-top: 20px; text-align: center;">
                            <a href="${videoUrl}" target="_blank" style="display: inline-block; padding: 12px 24px; background-color: #ee3e38; color: white; text-decoration: none; border-radius: 5px; font-weight: 500; transition: opacity 0.3s;">
                                Watch on YouTube
                            </a>
                        </div>
                        <p style="color: #999; margin-top: 15px; text-align: center; font-size: 14px;">
                            If the video doesn't play above, click "Watch on YouTube"
                        </p>
                    `;
                } else {
                    throw new Error('No video ID found');
                }
            } else {
                throw new Error('No videos found in feed');
            }
        } catch (error) {
            console.error('Error loading video:', error);
            console.error('Full error details:', error.stack);

            // Fallback: Direct link to channel with better messaging
            videoContent.innerHTML = `
                <div class="video-loading">
                    <h3 style="margin-bottom: 20px; color: #FFFFFF;">Unable to load video preview</h3>
                    <p style="margin-bottom: 20px; color: #CCCCCC;">We couldn't fetch the latest video due to CORS restrictions.</p>
                    <p style="margin-bottom: 20px; color: #CCCCCC;">Click below to view the latest content on YouTube:</p>
                    <a href="${channelUrl}" target="_blank" style="display: inline-block; padding: 12px 24px; background-color: #ee3e38; color: white; text-decoration: none; border-radius: 5px; font-weight: 500; transition: opacity 0.3s;">
                        Open ${channelName} Channel
                    </a>
                </div>
            `;
        }
    }

    function openLatestVideo(e) {
        e.preventDefault();
        modal.classList.add('active');

        // Rick Roll placeholder
        const videoId = 'dQw4w9WgXcQ';
        const title = 'Latest Video';

        videoContent.innerHTML = `
            <h3 class="video-title">${title}</h3>
            <div class="video-wrapper">
                <iframe
                    src="https://www.youtube.com/embed/${videoId}"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen>
                </iframe>
            </div>
            <div style="margin-top: 20px; text-align: center;">
                <a href="https://www.youtube.com/watch?v=${videoId}" target="_blank" style="display: inline-block; padding: 12px 24px; background-color: #ee3e38; color: white; text-decoration: none; border-radius: 5px; font-weight: 500; transition: opacity 0.3s;">
                    Watch on YouTube
                </a>
            </div>
        `;
    }

    function openPodcast(e) {
        e.preventDefault();
        modal.classList.add('active');

        // Rick Roll placeholder
        const videoId = 'dQw4w9WgXcQ';
        const title = 'Latest Podcast Episode';

        videoContent.innerHTML = `
            <h3 class="video-title">${title}</h3>
            <div class="video-wrapper">
                <iframe
                    src="https://www.youtube.com/embed/${videoId}"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen>
                </iframe>
            </div>
            <div style="margin-top: 20px; text-align: center;">
                <a href="https://www.youtube.com/watch?v=${videoId}" target="_blank" style="display: inline-block; padding: 12px 24px; background-color: #ee3e38; color: white; text-decoration: none; border-radius: 5px; font-weight: 500; transition: opacity 0.3s;">
                    Watch on YouTube
                </a>
            </div>
        `;
    }

    function closeModal() {
        modal.classList.remove('active');
        // Clear video to stop playback
        setTimeout(() => {
            videoContent.innerHTML = '<div class="video-loading">Loading latest video...</div>';
        }, 300);
    }

    if (latestBtn) {
        latestBtn.addEventListener('click', openLatestVideo);
    }

    if (latestBtnMobile) {
        latestBtnMobile.addEventListener('click', openLatestVideo);
    }

    if (podcastBtn) {
        podcastBtn.addEventListener('click', openPodcast);
    }

    if (podcastBtnMobile) {
        podcastBtnMobile.addEventListener('click', openPodcast);
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }

    // Close modal when clicking outside content
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
    }

    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
        if (e.key === 'Escape' && aboutModal.classList.contains('active')) {
            closeAboutModal();
        }
    });

    // About Modal functionality
    const aboutModal = document.getElementById('aboutModal');
    const aboutBtns = document.querySelectorAll('a[href="#about"]');
    const aboutCloseBtn = document.querySelector('.about-close');

    function openAboutModal(e) {
        e.preventDefault();
        aboutModal.classList.add('active');
        // Close hamburger menu if open
        const mobileMenu = document.querySelector('.mobile-menu');
        const hamburger = document.querySelector('.hamburger');
        if (mobileMenu && mobileMenu.classList.contains('active')) {
            mobileMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    }

    function closeAboutModal() {
        aboutModal.classList.remove('active');
    }

    // Add event listeners to all About buttons
    aboutBtns.forEach(btn => {
        btn.addEventListener('click', openAboutModal);
    });

    if (aboutCloseBtn) {
        aboutCloseBtn.addEventListener('click', closeAboutModal);
    }

    // Close about modal when clicking outside content
    if (aboutModal) {
        aboutModal.addEventListener('click', (e) => {
            if (e.target === aboutModal) {
                closeAboutModal();
            }
        });
    }

    // Contact Modal functionality
    const contactModal = document.getElementById('contactModal');
    const contactBtns = document.querySelectorAll('a[href="#contact"]');
    const contactCloseBtn = document.querySelector('.contact-close');
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    function openContactModal(e) {
        e.preventDefault();
        contactModal.classList.add('active');
    }

    function closeContactModal() {
        contactModal.classList.remove('active');
        // Reset form after a delay
        setTimeout(() => {
            contactForm.reset();
            formStatus.className = 'form-status';
            formStatus.textContent = '';
        }, 300);
    }

    // Add event listeners to all Contact buttons
    contactBtns.forEach(btn => {
        btn.addEventListener('click', openContactModal);
    });

    if (contactCloseBtn) {
        contactCloseBtn.addEventListener('click', closeContactModal);
    }

    // Close contact modal when clicking outside content
    if (contactModal) {
        contactModal.addEventListener('click', (e) => {
            if (e.target === contactModal) {
                closeContactModal();
            }
        });
    }

    // Handle form submission
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const submitBtn = contactForm.querySelector('.submit-btn');
            const formData = new FormData(contactForm);
            const data = {
                name: formData.get('name'),
                email: formData.get('email'),
                subject: formData.get('subject'),
                message: formData.get('message')
            };

            // Disable submit button
            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending...';
            formStatus.className = 'form-status';
            formStatus.textContent = '';

            try {
                // Use FormSubmit.co service for email forwarding
                const response = await fetch('https://formsubmit.co/ajax/rocpulse@gmail.com', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify(data)
                });

                if (response.ok) {
                    formStatus.className = 'form-status success';
                    formStatus.textContent = 'Message sent successfully! We\'ll get back to you soon.';
                    contactForm.reset();
                } else {
                    throw new Error('Failed to send message');
                }
            } catch (error) {
                console.error('Error submitting form:', error);
                formStatus.className = 'form-status error';
                formStatus.textContent = 'Failed to send message. Please try emailing us directly at rocpulse@gmail.com';
            } finally {
                submitBtn.disabled = false;
                submitBtn.textContent = 'Send Message';
            }
        });
    }

    // Close contact modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && contactModal.classList.contains('active')) {
            closeContactModal();
        }
    });
}

// Run initialization when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        init();
        initHamburgerMenu();
        initVideoModal();
        checkChristmas();
        updateCopyrightYear();
    });
} else {
    init();
    initHamburgerMenu();
    initVideoModal();
    checkChristmas();
    updateCopyrightYear();
}

// Add click analytics (optional)
document.addEventListener('click', (e) => {
    if (e.target.closest('.link-button')) {
        const button = e.target.closest('.link-button');
        console.log('Button clicked:', button.textContent.trim());
        // Add your analytics tracking here
    }
});
