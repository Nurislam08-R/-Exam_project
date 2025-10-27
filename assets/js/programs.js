// Programs page functionality
document.addEventListener('DOMContentLoaded', () => {
    initializeProgramFilter();
    initializeProgramModal();
});

// Program filtering functionality
function initializeProgramFilter() {
    const filterInput = document.getElementById('programFilter');
    const filterButtons = document.querySelectorAll('[data-filter]');
    const programItems = document.querySelectorAll('.program-item');

    // Text search filter
    filterInput?.addEventListener('input', utils.debounce(function(e) {
        const searchTerm = e.target.value.toLowerCase();
        
        programItems.forEach(item => {
            const text = item.textContent.toLowerCase();
            item.style.display = text.includes(searchTerm) ? '' : 'none';
        });
    }, 300));

    // Category filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const category = this.dataset.filter;

            // Update active button state
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            // Filter items
            programItems.forEach(item => {
                if (category === 'all' || item.dataset.category === category) {
                    item.style.display = '';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// Program details modal functionality
function initializeProgramModal() {
    const programModal = document.getElementById('programModal');
    if (!programModal) return;

    const modal = new bootstrap.Modal(programModal);
    
    // Program details data
    const programDetails = {
        computer: {
            title: 'Computer Engineering',
            description: `Our Computer Engineering program prepares students for careers in software development, 
                         hardware design, and systems integration. Through a combination of theoretical knowledge 
                         and practical experience, students learn to design and implement computer systems and software.`,
            highlights: [
                'Advanced programming and software engineering',
                'Computer architecture and hardware design',
                'Embedded systems and IoT',
                'Artificial Intelligence and Machine Learning',
                'Network security and cryptography'
            ],
            courses: [
                'Data Structures and Algorithms',
                'Digital Logic Design',
                'Computer Architecture',
                'Operating Systems',
                'Software Engineering',
                'Database Systems',
                'Computer Networks'
            ]
        },
        mechanical: {
            title: 'Mechanical Engineering',
            description: `The Mechanical Engineering program focuses on the design, manufacturing, and maintenance 
                         of mechanical systems. Students learn to apply principles of physics and materials science 
                         to create innovative solutions for real-world problems.`,
            highlights: [
                'Advanced CAD/CAM technologies',
                'Thermal and fluid systems',
                'Robotics and automation',
                'Sustainable engineering practices',
                'Project management skills'
            ],
            courses: [
                'Engineering Mechanics',
                'Thermodynamics',
                'Fluid Mechanics',
                'Machine Design',
                'Manufacturing Processes',
                'Heat Transfer',
                'Control Systems'
            ]
        },
        electrical: {
            title: 'Electrical Engineering',
            description: `Our Electrical Engineering program covers the study and application of electricity, 
                         electronics, and electromagnetism. Students develop expertise in power systems, 
                         control systems, and electronic devices.`,
            highlights: [
                'Power generation and distribution',
                'Electronic circuit design',
                'Signal processing',
                'Control systems',
                'Renewable energy systems'
            ],
            courses: [
                'Circuit Theory',
                'Digital Electronics',
                'Electromagnetic Theory',
                'Power Systems',
                'Control Systems',
                'Microprocessors',
                'Communication Systems'
            ]
        }
    };

    // Modal content update handler
    programModal.addEventListener('show.bs.modal', function(event) {
        const button = event.relatedTarget;
        const program = button.getAttribute('data-program');
        const details = programDetails[program];

        if (!details) return;

        const modalTitle = this.querySelector('.modal-title');
        const modalBody = this.querySelector('.modal-body');

        modalTitle.textContent = details.title;
        modalBody.innerHTML = `
            <div class="program-details">
                <p class="lead">${details.description}</p>
                
                <h4 class="mt-4">Program Highlights</h4>
                <ul class="feature-list">
                    ${details.highlights.map(highlight => `<li>${highlight}</li>`).join('')}
                </ul>

                <h4 class="mt-4">Core Courses</h4>
                <ul class="course-list">
                    ${details.courses.map(course => `<li>${course}</li>`).join('')}
                </ul>

                <div class="alert alert-info mt-4">
                    <strong>Ready to start your journey?</strong><br>
                    Click the Apply Now button below to begin your application process.
                </div>
            </div>
        `;
    });
}