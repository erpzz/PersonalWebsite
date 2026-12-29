const { createApp } = Vue;

createApp({
    data() {
        return {
            expandedProject: null
        };
    },
    methods: {
        toggleDetails(project) {
            this.expandedProject = this.expandedProject === project ? null : project;
        },
        animateSections() {
            document.querySelectorAll('.section').forEach(section => {
                gsap.from(section, {
                    scrollTrigger: {
                        trigger: section,
                        start: 'top 80%',
                        toggleActions: 'play none none none'
                    },
                    opacity: 0,
                    y: 50,
                    duration: 1
                });
            });
        }
    },
    mounted() {
        gsap.registerPlugin(ScrollTrigger);
        this.animateSections();
    }
}).mount('#app');
