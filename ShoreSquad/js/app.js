// ShoreSquad JS Features
// Interactive map, weather fetch, crew management

document.addEventListener('DOMContentLoaded', () => {
    // ...existing code...

    // Weather fetch (replace with real API)
    const weather = document.getElementById('weather');
    weather.textContent = 'Weather info loading...';

    // Crew management (simple demo)
    const crewList = document.getElementById('crew-list');
    crewList.innerHTML = '<ul><li>You</li><li>Invite friends!</li></ul>';

    // Accessibility: Focus management
    document.querySelectorAll('section').forEach(sec => {
        sec.setAttribute('tabindex', '0');
    });
});
