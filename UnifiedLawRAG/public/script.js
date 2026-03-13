// Configuration
const SYSTEMS = {
    hr: {
        name: 'HR Law',
        url: 'http://localhost:3004'
    },
    citizen: {
        name: 'Citizen Law',
        url: 'http://localhost:3001'
    },
    company: {
        name: 'Company Law',
        url: 'http://localhost:3002'
    }
};

// Simple navigation function
function navigateTo(domain) {
    const system = SYSTEMS[domain];
    
    if (!system) {
        alert('System not configured');
        return;
    }
    
    // Just redirect - no fancy loading
    window.location.href = system.url;
}

// Make functions globally available
window.navigateTo = navigateTo;

// Log that script loaded
console.log('Unified UI script loaded');
console.log('Systems configured:', SYSTEMS);