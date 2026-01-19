// Global state management
let currentUser = "";
let currentRoom = "General";

// User Authentication: Username chunne ki suvidha 
function joinChat() {
    const nameInput = document.getElementById('username-input');
    const name = nameInput.value.trim();
    
    if (name === "") {
        alert("Username is required!"); // [cite: 34]
        return;
    }

    currentUser = name;
    document.getElementById('login-screen').classList.add('hidden');
    document.getElementById('chat-screen').classList.remove('hidden');
    
    // System notification for joining [cite: 37]
    addMessage("System", `**${currentUser}** has joined the chat.`, "General");
}

// Basic Text Formatting: Bold, Italics, aur Links [cite: 28]
function formatText(text) {
    return text
        .replace(/\*(.*?)\*/g, '<b>$1</b>') // *bold* [cite: 28]
        .replace(/_(.*?)_/g, '<i>$1</i>')   // _italic_ [cite: 28]
        .replace(/(https?:\/\/[^\s]+)/g, '<a href="$1" target="_blank">$1</a>'); // links [cite: 28]
}

// Message Display with Timestamp [cite: 27]
function addMessage(user, text, room) {
    if (room !== currentRoom) return; 

    const msgDiv = document.getElementById('messages');
    const time = new Date().toLocaleTimeString(); // [cite: 27]

    const div = document.createElement('div');
    div.className = 'message-entry';
    // User identification aur message formatting [cite: 27, 28]
    div.innerHTML = `<strong>${user}</strong> <small>${time}</small><br>${formatText(text)}`;

    msgDiv.appendChild(div);
    
    // Smooth scrolling for user experience [cite: 33]
    msgDiv.scrollTop = msgDiv.scrollHeight; 
}

// Room Management: Naye rooms banana aur join karna [cite: 30, 31]
function createRoom() {
    const roomInput = document.getElementById('new-room-input');
    const roomName = roomInput.value.trim();

    if (roomName) {
        const roomsList = document.getElementById('rooms');
        const li = document.createElement('li');
        li.textContent = roomName;
        li.className = "room-item";
        li.onclick = () => switchRoom(roomName); // [cite: 31]
        
        roomsList.appendChild(li);
        roomInput.value = "";
    } else {
        alert("Please enter a room name."); // [cite: 34]
    }
}

// Real-time switching without refresh [cite: 17]
function switchRoom(name) {
    currentRoom = name;
    document.getElementById('current-room-name').innerText = name;
    document.getElementById('messages').innerHTML = ""; // Clear for new room [cite: 16]
    addMessage("System", `You entered ${name}`, name);
}

// Form submission ko handle karne aur redirect rokne ke liye
document.addEventListener('DOMContentLoaded', () => {
    const messageForm = document.getElementById('message-form');
    
    if (messageForm) {
        messageForm.addEventListener('submit', function(e) {
            // Page ko reload hone se rokta hai 
            e.preventDefault(); 

            const input = document.getElementById('msg-input');
            const messageText = input.value.trim();

            // Agar message khali nahi hai, tabhi send karein 
            if (messageText !== "") {
                addMessage(currentUser, messageText, currentRoom); // [cite: 26]
                input.value = ""; // Input saaf karein
            }
        });
    }
});