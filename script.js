/* ==========================================================================
   DEVELOPER PORTFOLIO - DYNAMIC INTERACTION SCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // 1. HEADER SCROLL EFFECT
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. MOBILE MENU DRAWER TOGGLE
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('open');
            navMenu.classList.toggle('open');
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileToggle.classList.remove('open');
            navMenu.classList.remove('open');
        });
    });

    // 3. SKILLS TABS TOGGLE
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.add('hidden'));

            btn.classList.add('active');
            const targetTab = btn.getAttribute('data-tab');
            document.getElementById(targetTab).classList.remove('hidden');
        });
    });

    // 4. CASE STUDY EXPAND COLLAPSE
    const toggleDetailsBtns = document.querySelectorAll('.toggle-details-btn');
    toggleDetailsBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const caseDetails = btn.closest('.project-card').querySelector('.project-case-details');
            caseDetails.classList.toggle('hidden');
            
            if (caseDetails.classList.contains('hidden')) {
                btn.textContent = 'Explore Case Study';
            } else {
                btn.textContent = 'Close Case Study';
                // Smooth scroll to view newly opened content
                caseDetails.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        });
    });

    // 5. ANIMATED STATS COUNT UP
    const statNums = document.querySelectorAll('.stat-num');
    const statsSection = document.querySelector('.stats-section');
    let animated = false;

    const animateStats = () => {
        statNums.forEach(stat => {
            const target = parseFloat(stat.getAttribute('data-target'));
            let current = 0;
            const increment = target / 50;
            const isFloat = target % 1 !== 0;

            const updateCount = () => {
                if (current < target) {
                    current += increment;
                    if (current > target) current = target;
                    
                    if (isFloat) {
                        stat.textContent = current.toFixed(1) + '%';
                    } else {
                        stat.textContent = Math.floor(current) + (stat.textContent.includes('%') || target === 200 ? '' : '%');
                        if (target === 200) stat.textContent += '+';
                    }
                    setTimeout(updateCount, 20);
                }
            };
            updateCount();
        });
    };

    // Intersection Observer for Stats
    if (statsSection && 'IntersectionObserver' in window) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !animated) {
                    animateStats();
                    animated = true;
                }
            });
        }, { threshold: 0.5 });
        statsObserver.observe(statsSection);
    } else {
        // Fallback for older browsers
        setTimeout(animateStats, 1000);
    }

    // 6. INTERACTIVE DEVOPS TERMINAL EMULATOR
    const terminalInput = document.getElementById('terminal-input');
    const terminalBody = document.getElementById('terminal-body');

    const commands = {
        help: 'Available commands: <br> - <span class="terminal-highlight">skills</span>: Lists core cloud/DevOps stack.<br> - <span class="terminal-highlight">certifications</span>: Checks professional AWS credentials.<br> - <span class="terminal-highlight">uptime</span>: Checks cloud host availability metrics.<br> - <span class="terminal-highlight">deploy</span>: Initiates an automated microservices deployment simulation.<br> - <span class="terminal-highlight">clear</span>: Clears terminal history.',
        skills: '<strong>Core DevOps Stack:</strong><br>' +
                '  • Cloud: AWS (EKS, VPC, S3, RDS, IAM)<br>' +
                '  • IaC: Terraform, CloudFormation<br>' +
                '  • CI/CD: Jenkins, GitHub Actions<br>' +
                '  • Containers: Docker, Kubernetes, Helm<br>' +
                '  • Config: Ansible<br>' +
                '  • Observability: Prometheus, Grafana, CloudWatch',
        certifications: '<strong>Professional Credentials:</strong><br>' +
                        '  [✓] AWS Certified Solutions Architect – Associate (Active)<br>' +
                        '  [/] AWS Certified DevOps Engineer – Professional (In Progress)',
        uptime: '<strong>Infrastructure Status Dashboard:</strong><br>' +
                '  • AWS Cloudfront Edge Status: ONLINE<br>' +
                '  • Cluster Node Health: 100%<br>' +
                '  • Average API Latency: 42ms<br>' +
                '  • Active Pods (Kubernetes): 14/14 running<br>' +
                '  • Global Uptime Rate: 99.98% over past 365 days',
        clear: ''
    };

    const runDeploySimulation = () => {
        const lines = [
            { text: 'Initializing deployment pipeline for service: "auth-gateway"...', delay: 100 },
            { text: 'Retrieving latest code revision from git (branch: master)...', delay: 400 },
            { text: 'Running Maven test suites & compliance checks...', delay: 700 },
            { text: 'SonarQube Quality Gate Status: [PASSED] (0 Critical Vulnerabilities)', delay: 1000 },
            { text: 'Docker: Starting multi-stage build pattern...', delay: 1200 },
            { text: 'Docker: Packaging microservices binaries onto alpine-based layer...', delay: 1500 },
            { text: 'Docker: Image successfully optimized (Size reduced to 242MB). Pushing to ECR...', delay: 1800 },
            { text: 'Terraform: Applying environment changes to AWS EKS cluster configuration...', delay: 2100 },
            { text: 'Kubernetes: Performing rolling-update (Zero Downtime)...', delay: 2400 },
            { text: 'Kubernetes: 3/3 replica sets verified in namespace "production".', delay: 2600 },
            { text: 'Prometheus: Verification probe success. HTTP status 200 returned.', delay: 2800 },
            { text: '🎉 Deployment Completed Successfully! 99.9% availability index intact.', delay: 3000 }
        ];

        let lineIdx = 0;
        
        const appendNextLine = () => {
            if (lineIdx < lines.length) {
                const lineData = lines[lineIdx];
                const outLine = document.createElement('div');
                outLine.className = 'terminal-output';
                
                if (lineData.text.startsWith('🎉')) {
                    outLine.innerHTML = `<span style="color: #27c93f; font-weight: bold;">${lineData.text}</span>`;
                } else if (lineData.text.includes('[PASSED]')) {
                    outLine.innerHTML = lineData.text.replace('[PASSED]', '<span style="color: #27c93f; font-weight: bold;">[PASSED]</span>');
                } else {
                    outLine.innerHTML = lineData.text;
                }
                
                terminalBody.appendChild(outLine);
                terminalBody.scrollTop = terminalBody.scrollHeight;
                
                lineIdx++;
                setTimeout(appendNextLine, lineData.delay - (lineIdx > 1 ? lines[lineIdx - 2].delay : 0));
            } else {
                // Re-enable input
                terminalInput.disabled = false;
                terminalInput.focus();
            }
        };

        // Disable input during deployment simulation
        terminalInput.disabled = true;
        appendNextLine();
    };

    if (terminalInput) {
        terminalInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const inputVal = terminalInput.value.trim().toLowerCase();
                terminalInput.value = '';

                // Print input prompt line
                const inputLine = document.createElement('div');
                inputLine.className = 'terminal-line';
                inputLine.innerHTML = `<span class="prompt">guest@yogeshwaran-devops:~$</span> <span>${inputVal}</span>`;
                terminalBody.appendChild(inputLine);

                // Process command
                if (inputVal === 'clear') {
                    terminalBody.innerHTML = '';
                } else if (inputVal === 'deploy') {
                    runDeploySimulation();
                    return; // Skip standard response handler to manage timing asynchronously
                } else if (inputVal in commands) {
                    const output = document.createElement('div');
                    output.className = 'terminal-output';
                    output.innerHTML = commands[inputVal];
                    terminalBody.appendChild(output);
                } else if (inputVal !== '') {
                    const output = document.createElement('div');
                    output.className = 'terminal-output';
                    output.innerHTML = `command not found: <span style="color: #ff5f56;">${inputVal}</span>. Type <span class="terminal-highlight">help</span> for assistance.`;
                    terminalBody.appendChild(output);
                }

                terminalBody.scrollTop = terminalBody.scrollHeight;
            }
        });
    }

    // 7. CONTACT FORM SUBMISSION HANDLER
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            formStatus.textContent = 'Verifying security token and sending message...';
            formStatus.className = 'form-status';

            // Simulate server network latency
            setTimeout(() => {
                formStatus.textContent = 'Success! Your message was delivered securely via AWS SES API.';
                formStatus.className = 'form-status success';
                contactForm.reset();
            }, 1200);
        });
    }

    // 8. SCROLLSPY ACTIVE NAV HIGHLIGHTS
    const sections = document.querySelectorAll('section[id]');
    
    const scrollSpy = () => {
        const scrollY = window.pageYOffset;
        
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120;
            const sectionId = current.getAttribute('id');
            const navLink = document.querySelector(`.nav-menu a[href*=${sectionId}]`);
            
            if (navLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLinks.forEach(link => link.classList.remove('active'));
                    navLink.classList.add('active');
                }
            }
        });
    };
    
    window.addEventListener('scroll', scrollSpy);
});
