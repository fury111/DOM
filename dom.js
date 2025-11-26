// 1. onchange() - Dropdown selection
function handleColorChange() {
    const select = document.getElementById('colorSelect');
    const result = document.getElementById('colorResult');
    const color = select.value;
    
    if (color) {
        result.textContent = `You selected: ${color}`;
        result.style.color = color;
    } else {
        result.textContent = 'Please select a color';
        result.style.color = 'black';
    }
}

// 2. onclick() - Button click counter
let clickCount = 0;
function handleClick() {
    clickCount++;
    const result = document.getElementById('clickResult');
    result.textContent = `Button clicks: ${clickCount}`;
    result.style.backgroundColor = clickCount % 2 === 0 ? '#d4edda' : '#f8d7da';
}

// 3. onmouseover() & onmouseout() - Hover effects
function handleMouseOver() {
    const box = document.getElementById('hoverBox');
    box.textContent = 'Mouse is over!';
    box.style.backgroundColor = '#ff6b6b';
    box.style.transform = 'scale(1.1)';
}

function handleMouseOut() {
    const box = document.getElementById('hoverBox');
    box.textContent = 'Hover over me!';
    box.style.backgroundColor = '#4CAF50';
    box.style.transform = 'scale(1)';
}

// 4. onkeydown() - Keyboard input
function handleKeyDown(event) {
    const result = document.getElementById('keyResult');
    result.textContent = `Last key pressed: ${event.key} (Key code: ${event.keyCode})`;
    
    // Change background color based on key
    if (event.key === 'Enter') {
        result.style.backgroundColor = '#90EE90';
    } else if (event.key === 'Escape') {
        result.style.backgroundColor = '#FFB6C1';
    }
}

// 5. onload() - Page load event
window.onload = function() {
    const result = document.getElementById('loadResult');
    result.textContent = '✅ Page fully loaded at: ' + new Date().toLocaleTimeString();
    result.style.backgroundColor = '#d4edda';
};

// 6. oninput() - Real-time input
function handleInput() {
    const input = document.getElementById('liveInput');
    const result = document.getElementById('inputResult');
    result.textContent = `You typed: ${input.value}`;
    
    // Change color based on input length
    const length = input.value.length;
    if (length > 10) {
        result.style.color = 'red';
    } else if (length > 5) {
        result.style.color = 'orange';
    } else {
        result.style.color = 'green';
    }
}

// 7. ontoggle() - Details element
function handleToggle() {
    const details = document.getElementById('toggleDetails');
    const result = document.getElementById('toggleResult');
    
    if (details.open) {
        result.textContent = 'Details status: open';
        result.style.backgroundColor = '#d4edda';
    } else {
        result.textContent = 'Details status: closed';
        result.style.backgroundColor = '#f8d7da';
    }
}

// 8. Animation events
let iterationCount = 0;

function startAnimation() {
    const box = document.getElementById('animatedBox');
    box.classList.add('animate');
    iterationCount = 0;
    
    const result = document.getElementById('animationResult');
    result.textContent = 'Animation started...';
    result.style.backgroundColor = '#fff3cd';
}

function handleAnimationEnd() {
    const result = document.getElementById('animationResult');
    result.textContent = 'Animation ended!';
    result.style.backgroundColor = '#f8d7da';
    
    const box = document.getElementById('animatedBox');
    box.classList.remove('animate');
}

function handleAnimationIteration() {
    iterationCount++;
    const result = document.getElementById('animationResult');
    result.textContent = `Animation iteration: ${iterationCount}`;
    
    // Change color every iteration
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57'];
    const box = document.getElementById('animatedBox');
    box.style.backgroundColor = colors[iterationCount % colors.length];
}

// 9. onafterprint() - Print event
window.onafterprint = function() {
    const result = document.getElementById('printResult');
    result.textContent = '✅ Page was printed at: ' + new Date().toLocaleTimeString();
    result.style.backgroundColor = '#d4edda';
};

// Additional: onbeforeprint (for completeness)
window.onbeforeprint = function() {
    const result = document.getElementById('printResult');
    result.textContent = '🖨️ Preparing to print...';
    result.style.backgroundColor = '#fff3cd';
};