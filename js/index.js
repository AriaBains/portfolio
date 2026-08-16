const ROOT = document.documentElement;
let selectedTheme = 'light';

if (localStorage.getItem('aryan-portfolio-theme')) {
    selectedTheme = localStorage.getItem('aryan-portfolio-theme');
    ROOT.dataset.theme = selectedTheme;
}
else if (ROOT.dataset.theme) {
    selectedTheme = ROOT.dataset.theme;
    localStorage.setItem('aryan-portfolio-theme', selectedTheme);
}
else {
    localStorage.setItem('aryan-portfolio-theme', selectedTheme);
    ROOT.dataset.theme = selectedTheme;
}


document.getElementById('themeBtn').addEventListener('click', e => {
    if (selectedTheme === 'light') {
        setTheme('dark')
    }
    else {
        setTheme('light')
    }
})

function setTheme(theme) {
    selectedTheme = theme;
    ROOT.dataset.theme = theme;
    localStorage.setItem('aryan-portfolio-theme', theme);
}

// Dynamically set Copyright Year
document.getElementById('currentYear').innerText = new Date().getFullYear();