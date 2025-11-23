// Premium Claude Interface - Interactive Features

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const messageInput = document.querySelector('.message-input');
    const sendButton = document.querySelector('.send-button');
    const messagesContainer = document.querySelector('.messages-container');
    const newChatBtn = document.querySelector('.new-chat-btn');
    const conversationItems = document.querySelectorAll('.conversation-item');

    // Auto-resize textarea
    messageInput.addEventListener('input', () => {
        messageInput.style.height = 'auto';
        messageInput.style.height = messageInput.scrollHeight + 'px';
    });

    // Send message on Enter (Shift+Enter for new line)
    messageInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    // Send button click
    sendButton.addEventListener('click', sendMessage);

    // New chat button
    newChatBtn.addEventListener('click', () => {
        // Remove welcome message if it exists
        const welcomeMessage = document.querySelector('.welcome-message');
        if (welcomeMessage) {
            welcomeMessage.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => welcomeMessage.remove(), 300);
        }

        // Clear existing messages
        const messages = document.querySelectorAll('.message');
        messages.forEach(msg => {
            msg.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => msg.remove(), 300);
        });

        // Focus input
        setTimeout(() => messageInput.focus(), 400);
    });

    // Conversation switching
    conversationItems.forEach(item => {
        item.addEventListener('click', () => {
            conversationItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
        });
    });

    // Send message function
    function sendMessage() {
        const text = messageInput.value.trim();
        if (!text) return;

        // Remove welcome message if it exists
        const welcomeMessage = document.querySelector('.welcome-message');
        if (welcomeMessage) {
            welcomeMessage.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => welcomeMessage.remove(), 300);
        }

        // Create user message
        appendMessage(text, 'user');

        // Clear input
        messageInput.value = '';
        messageInput.style.height = 'auto';

        // Simulate AI response after a delay
        setTimeout(() => {
            const response = generateResponse(text);
            appendMessage(response, 'assistant');
        }, 1000);
    }

    // Append message to chat
    function appendMessage(text, type) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}-message`;

        const avatarDiv = document.createElement('div');
        avatarDiv.className = `message-avatar ${type}-avatar`;

        if (type === 'user') {
            avatarDiv.textContent = 'U';
        } else {
            avatarDiv.innerHTML = `
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <circle cx="16" cy="16" r="14" fill="url(#avatarGradient${Date.now()})"/>
                    <path d="M12 10h8M10 16h12M12 22h8" stroke="white" stroke-width="2" stroke-linecap="round"/>
                    <defs>
                        <linearGradient id="avatarGradient${Date.now()}" x1="0" y1="0" x2="32" y2="32">
                            <stop offset="0%" stop-color="#D4AF37"/>
                            <stop offset="100%" stop-color="#9B7EBD"/>
                        </linearGradient>
                    </defs>
                </svg>
            `;
        }

        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';

        const textDiv = document.createElement('div');
        textDiv.className = 'message-text';

        // Format text with markdown-style support
        textDiv.innerHTML = formatText(text);

        contentDiv.appendChild(textDiv);
        messageDiv.appendChild(avatarDiv);
        messageDiv.appendChild(contentDiv);

        messagesContainer.appendChild(messageDiv);

        // Scroll to bottom
        messagesContainer.scrollTo({
            top: messagesContainer.scrollHeight,
            behavior: 'smooth'
        });
    }

    // Format text with basic markdown-style formatting
    function formatText(text) {
        // Convert line breaks
        text = text.replace(/\n/g, '<br>');

        // Bold text
        text = text.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

        // Italic text
        text = text.replace(/\*(.+?)\*/g, '<em>$1</em>');

        // Code blocks
        text = text.replace(/`(.+?)`/g, '<code style="background: var(--bg-primary); padding: 2px 6px; border-radius: 4px; font-family: monospace;">$1</code>');

        return `<p>${text}</p>`;
    }

    // Generate AI responses (simulated)
    function generateResponse(userMessage) {
        const responses = [
            "I'd be happy to help you with that! This premium interface showcases a sophisticated color palette with gold and purple accents, designed to provide a luxurious and professional experience.",
            "That's a great question! The interface you're seeing uses a carefully crafted color scheme featuring deep navy backgrounds (#0F0F1E), premium gold accents (#D4AF37), and elegant purple tones (#9B7EBD, #6A5ACD) to create a high-end aesthetic.",
            "Excellent observation! The premium design incorporates smooth gradients, subtle shadows, and refined typography to enhance the overall user experience. Every color has been chosen to convey elegance and professionalism.",
            "I appreciate your interest! This interface demonstrates how thoughtful color choices and design patterns can elevate a user interface from functional to exceptional. The gold and purple gradient represents luxury and wisdom.",
            "Thank you for your message! The premium interface you're experiencing features responsive design, smooth animations, and a carefully balanced color palette that's easy on the eyes while maintaining a sophisticated appearance."
        ];

        // Simple response selection
        const index = Math.floor(Math.random() * responses.length);
        return responses[index];
    }

    // Add smooth scrolling behavior
    messagesContainer.addEventListener('scroll', () => {
        const scrollTop = messagesContainer.scrollTop;
        const scrollHeight = messagesContainer.scrollHeight;
        const clientHeight = messagesContainer.clientHeight;

        // Optional: Add shadow effect when scrolled
        if (scrollTop > 20) {
            document.querySelector('.chat-header').style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.3)';
        } else {
            document.querySelector('.chat-header').style.boxShadow = 'none';
        }
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Cmd/Ctrl + K to focus input
        if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
            e.preventDefault();
            messageInput.focus();
        }

        // Cmd/Ctrl + Shift + N for new chat
        if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key === 'N') {
            e.preventDefault();
            newChatBtn.click();
        }
    });

    // Add fade-out animation style
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeOut {
            from {
                opacity: 1;
                transform: translateY(0);
            }
            to {
                opacity: 0;
                transform: translateY(-10px);
            }
        }
    `;
    document.head.appendChild(style);

    // Initial focus on input
    messageInput.focus();

    // Add typing indicator functionality
    function showTypingIndicator() {
        const indicator = document.createElement('div');
        indicator.className = 'message assistant-message typing-indicator';
        indicator.innerHTML = `
            <div class="message-avatar assistant-avatar">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <circle cx="16" cy="16" r="14" fill="url(#typingGradient)"/>
                    <path d="M12 10h8M10 16h12M12 22h8" stroke="white" stroke-width="2" stroke-linecap="round"/>
                    <defs>
                        <linearGradient id="typingGradient" x1="0" y1="0" x2="32" y2="32">
                            <stop offset="0%" stop-color="#D4AF37"/>
                            <stop offset="100%" stop-color="#9B7EBD"/>
                        </linearGradient>
                    </defs>
                </svg>
            </div>
            <div class="message-content">
                <div class="message-text">
                    <div class="typing-dots">
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </div>
            </div>
        `;

        messagesContainer.appendChild(indicator);
        messagesContainer.scrollTo({
            top: messagesContainer.scrollHeight,
            behavior: 'smooth'
        });

        return indicator;
    }

    // Add typing dots animation style
    const typingStyle = document.createElement('style');
    typingStyle.textContent = `
        .typing-dots {
            display: flex;
            gap: 6px;
            padding: 8px 0;
        }

        .typing-dots span {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: var(--primary-gold);
            animation: typingBounce 1.4s infinite ease-in-out;
        }

        .typing-dots span:nth-child(1) {
            animation-delay: -0.32s;
        }

        .typing-dots span:nth-child(2) {
            animation-delay: -0.16s;
        }

        @keyframes typingBounce {
            0%, 80%, 100% {
                transform: scale(0.8);
                opacity: 0.5;
            }
            40% {
                transform: scale(1.2);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(typingStyle);

    console.log('🎨 Premium Claude Interface loaded successfully!');
    console.log('💎 Keyboard shortcuts:');
    console.log('  - Cmd/Ctrl + K: Focus message input');
    console.log('  - Cmd/Ctrl + Shift + N: New conversation');
    console.log('  - Enter: Send message');
    console.log('  - Shift + Enter: New line');

    // ============================================
    // EMAIL WEBHOOK FUNCTIONALITY
    // ============================================

    // Contact Form Modal Elements
    const contactBtn = document.getElementById('contactBtn');
    const contactModal = document.getElementById('contactModal');
    const closeModal = document.getElementById('closeModal');
    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoading = submitBtn.querySelector('.btn-loading');
    const formStatus = document.getElementById('formStatus');

    // ⚠️ IMPORTANT: Replace this with your actual Web3Forms access key
    // Get your free key at: https://web3forms.com/
    const WEB3FORMS_ACCESS_KEY = 'YOUR_ACCESS_KEY_HERE';

    // Open modal
    contactBtn.addEventListener('click', () => {
        contactModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    // Close modal
    closeModal.addEventListener('click', closeContactModal);
    contactModal.addEventListener('click', (e) => {
        if (e.target === contactModal) {
            closeContactModal();
        }
    });

    function closeContactModal() {
        contactModal.classList.remove('active');
        document.body.style.overflow = 'auto';
        formStatus.textContent = '';
        formStatus.className = 'form-status';
    }

    // Handle form submission
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Check if access key is configured
        if (WEB3FORMS_ACCESS_KEY === 'YOUR_ACCESS_KEY_HERE') {
            showStatus('error', '⚠️ Please configure your Web3Forms access key in script.js');
            return;
        }

        // Disable submit button and show loading
        submitBtn.disabled = true;
        btnText.style.display = 'none';
        btnLoading.style.display = 'inline';

        // Get form data
        const formData = new FormData(contactForm);
        formData.append('access_key', WEB3FORMS_ACCESS_KEY);

        // Add the recipient email (your email)
        formData.append('from_name', formData.get('name'));
        formData.append('subject', `New Contact Form: ${formData.get('subject')}`);
        formData.append('redirect', 'https://web3forms.com/success');

        try {
            // Send to Web3Forms webhook
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData
            });

            const data = await response.json();

            if (data.success) {
                showStatus('success', '✅ Message sent successfully! We\'ll get back to you soon.');
                contactForm.reset();

                // Close modal after 2 seconds
                setTimeout(() => {
                    closeContactModal();
                }, 2000);
            } else {
                showStatus('error', '❌ Failed to send message. Please try again.');
                console.error('Form submission error:', data);
            }
        } catch (error) {
            showStatus('error', '❌ Network error. Please check your connection and try again.');
            console.error('Network error:', error);
        } finally {
            // Re-enable submit button
            submitBtn.disabled = false;
            btnText.style.display = 'inline';
            btnLoading.style.display = 'none';
        }
    });

    // Show status message
    function showStatus(type, message) {
        formStatus.textContent = message;
        formStatus.className = `form-status ${type}`;
    }

    // Escape key to close modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && contactModal.classList.contains('active')) {
            closeContactModal();
        }
    });

    console.log('📧 Email webhook functionality loaded!');
    console.log('⚠️ Remember to configure your Web3Forms access key in script.js');
});
