let userData = {};
        let selectedSymptoms = [];
        let geminiApiKey = '';
        let users = {};

        window.onload = function() {
            const today = new Date().toISOString().split('T')[0];
            document.getElementById('lastPeriodDate').setAttribute('max', today);
            document.getElementById('welcomeTime').textContent = getCurrentTime();
            
            loadUsersFromStorage();
            
            const textarea = document.getElementById('chatInput');
            textarea.addEventListener('input', function() {
                this.style.height = 'auto';
                this.style.height = Math.min(this.scrollHeight, 120) + 'px';
            });
        };

        function loadUsersFromStorage() {
            const stored = localStorage.getItem('femcareUsers');
            if (stored) {
                users = JSON.parse(stored);
            }
        }

        function saveUsersToStorage() {
            localStorage.setItem('femcareUsers', JSON.stringify(users));
        }

        function togglePassword(fieldId) {
            const field = document.getElementById(fieldId);
            const toggle = field.nextElementSibling;
            
            if (field.type === 'password') {
                field.type = 'text';
                toggle.textContent = '🙈';
            } else {
                field.type = 'password';
                toggle.textContent = '👁️';
            }
        }

        function showLoginForm() {
            document.getElementById('signupFormContainer').classList.add('hidden');
            document.getElementById('loginFormContainer').classList.remove('hidden');
        }

        function showSignupForm() {
            document.getElementById('loginFormContainer').classList.add('hidden');
            document.getElementById('signupFormContainer').classList.remove('hidden');
        }

        document.getElementById('loginForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('loginEmail').value.trim();
            const password = document.getElementById('loginPassword').value;
            
            if (!users[email]) {
                alert('❌ Email registered nahi hai! Pehle signup karein.');
                return;
            }
            
            if (users[email].password !== password) {
                alert('❌ Password galat hai! Dobara try karein.');
                return;
            }
            
            userData = users[email];
            showDashboard();
        });

        document.getElementById('signupForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('signupEmail').value.trim();
            const password = document.getElementById('signupPassword').value;
            const name = document.getElementById('signupName').value;
            
            if (users[email]) {
                alert('❌ Email already registered hai! Login karein ya different email use karein.');
                return;
            }
            
            const height = parseFloat(document.getElementById('height').value);
            const weight = parseFloat(document.getElementById('weight').value);
            const bmi = calculateBMI(height, weight);
            
            userData = {
                name: name,
                email: email,
                password: password,
                age: document.getElementById('age').value,
                height: height,
                weight: weight,
                bmi: bmi,
                lastPeriodDate: document.getElementById('lastPeriodDate').value,
                cycleLength: parseInt(document.getElementById('cycleLength').value),
                periodDuration: parseInt(document.getElementById('periodDuration').value),
                loginDate: new Date().toISOString()
            };
            
            users[email] = userData;
            saveUsersToStorage();
            
            alert('✅ Account successfully created! Dashboard par redirect ho rahe hain...');
            showDashboard();
        });

        function calculateBMI(height, weight) {
            const heightInMeters = height / 100;
            return (weight / (heightInMeters * heightInMeters)).toFixed(1);
        }

        function getBMICategory(bmi) {
            if (bmi < 18.5) return 'Underweight';
            if (bmi < 25) return 'Normal';
            if (bmi < 30) return 'Overweight';
            return 'Obese';
        }

        function getBMICategoryColor(category) {
            switch(category) {
                case 'Underweight': return '#60a5fa';
                case 'Normal': return '#4ade80';
                case 'Overweight': return '#fbbf24';
                case 'Obese': return '#ef4444';
                default: return '#4ade80';
            }
        }

        function calculateIdealWeight(height) {
            const heightInMeters = height / 100;
            const minIdeal = (18.5 * heightInMeters * heightInMeters).toFixed(1);
            const maxIdeal = (24.9 * heightInMeters * heightInMeters).toFixed(1);
            return `${minIdeal}-${maxIdeal} kg`;
        }

        function showDashboard() {
            document.getElementById('loginPage').style.display = 'none';
            document.getElementById('dashboard').style.display = 'block';
            
            const initial = userData.name.charAt(0).toUpperCase();
            document.getElementById('userAvatar').textContent = initial;
            document.getElementById('userName').textContent = `Namaste, ${userData.name}!`;
            
            updateBMIDisplay();
            calculateCycleInfo();
            generateCalendar();
        }

        function updateBMIDisplay() {
            const bmi = userData.bmi;
            const category = getBMICategory(bmi);
            const color = getBMICategoryColor(category);
            
            document.getElementById('bmiValue').textContent = bmi;
            document.getElementById('bmiCategory').textContent = category;
            document.getElementById('bmiBadge').textContent = category;
            document.getElementById('bmiBadge').style.background = color;
            document.getElementById('bmiBadge').style.color = 'white';
            
            document.getElementById('heightDisplay').textContent = userData.height + ' cm';
            document.getElementById('weightDisplay').textContent = userData.weight + ' kg';
            document.getElementById('idealWeight').textContent = calculateIdealWeight(userData.height);
            
            if (category === 'Normal') {
                document.getElementById('weightStatus').textContent = 'Perfect ✓';
            } else if (category === 'Underweight') {
                document.getElementById('weightStatus').textContent = 'Low';
            } else if (category === 'Overweight') {
                document.getElementById('weightStatus').textContent = 'High';
            } else {
                document.getElementById('weightStatus').textContent = 'Very High';
            }
            
            const bmiDisplay = document.querySelector('.bmi-display');
            bmiDisplay.style.background = `linear-gradient(135deg, ${color} 0%, ${color}dd 100%)`;
        }

        function calculateCycleInfo() {
            const lastPeriod = new Date(userData.lastPeriodDate);
            const today = new Date();
            const daysSinceLastPeriod = Math.floor((today - lastPeriod) / (1000 * 60 * 60 * 24));
            const cycleDay = (daysSinceLastPeriod % userData.cycleLength) + 1;
            
            const nextPeriod = new Date(lastPeriod);
            nextPeriod.setDate(lastPeriod.getDate() + userData.cycleLength);
            const daysUntilPeriod = Math.ceil((nextPeriod - today) / (1000 * 60 * 60 * 24));
            
            const ovulationDate = new Date(nextPeriod);
            ovulationDate.setDate(nextPeriod.getDate() - 14);
            const daysUntilOvulation = Math.ceil((ovulationDate - today) / (1000 * 60 * 60 * 24));
            
            let currentPhase = '';
            let phaseId = '';
            
            if (cycleDay >= 1 && cycleDay <= userData.periodDuration) {
                currentPhase = 'Menstrual Phase';
                phaseId = 'phase1';
            } else if (cycleDay <= 13) {
                currentPhase = 'Follicular Phase';
                phaseId = 'phase2';
            } else if (cycleDay >= 14 && cycleDay <= 16) {
                currentPhase = 'Ovulation Phase';
                phaseId = 'phase3';
            } else {
                currentPhase = 'Luteal Phase';
                phaseId = 'phase4';
            }
            
            document.getElementById('cycleDay').textContent = cycleDay;
            document.getElementById('lastPeriodDisplay').textContent = formatDate(lastPeriod);
            document.getElementById('nextPeriodDisplay').textContent = formatDate(nextPeriod);
            document.getElementById('cycleLengthDisplay').textContent = userData.cycleLength + ' days';
            document.getElementById('currentPhaseDisplay').textContent = currentPhase;
            document.getElementById('daysUntilNext').textContent = daysUntilPeriod > 0 ? daysUntilPeriod : '0';
            document.getElementById('ovulationDays').textContent = daysUntilOvulation > 0 ? daysUntilOvulation : '-';
            
            document.querySelectorAll('.phase-item').forEach(item => item.classList.remove('active'));
            document.getElementById(phaseId).classList.add('active');
            
            if (cycleDay >= 1 && cycleDay <= userData.periodDuration) {
                document.getElementById('userStatus').textContent = 'Period active - Take care!';
            } else if (daysUntilPeriod <= 7) {
                document.getElementById('userStatus').textContent = 'Period approaching soon';
            } else {
                document.getElementById('userStatus').textContent = 'Cycle tracking active';
            }
        }

        function formatDate(date) {
            const options = { day: 'numeric', month: 'short', year: 'numeric' };
            return date.toLocaleDateString('en-IN', options);
        }

        function getCurrentTime() {
            return new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
        }

        function toggleSymptom(btn, symptom) {
            btn.classList.toggle('active');
            
            if (btn.classList.contains('active')) {
                if (!selectedSymptoms.includes(symptom)) {
                    selectedSymptoms.push(symptom);
                }
            } else {
                selectedSymptoms = selectedSymptoms.filter(s => s !== symptom);
            }
            
            document.getElementById('symptomCount').textContent = selectedSymptoms.length + ' Selected';
        }

        function analyzeSymptoms() {
            if (selectedSymptoms.length === 0) {
                alert('Kripya pehle symptoms select karein!');
                return;
            }

            const tips = [];
            
            if (selectedSymptoms.includes('Cramps')) {
                tips.push({icon: '🌡️', text: 'Hot water bag use karein pet par - heat therapy cramps ko reduce karti hai'});
                tips.push({icon: '🧘‍♀️', text: 'Child pose aur butterfly yoga poses try karein'});
            }
            
            if (selectedSymptoms.includes('Headache')) {
                tips.push({icon: '💧', text: 'Dehydration headache ka major cause hai - zyada paani piyein'});
                tips.push({icon: '🌿', text: 'Peppermint tea ya chamomile tea headache relief deti hai'});
            }
            
            if (selectedSymptoms.includes('Mood Swings')) {
                tips.push({icon: '🎵', text: 'Relaxing music sunein ya meditation karein'});
                tips.push({icon: '🏃‍♀️', text: 'Light exercise endorphins release karta hai jo mood improve karta hai'});
            }
            
            if (selectedSymptoms.includes('Fatigue')) {
                tips.push({icon: '⚡', text: 'Iron-rich foods: spinach, dates, pomegranate, beetroot khayein'});
                tips.push({icon: '🍵', text: 'Green tea energy boost deti hai without caffeine overload'});
            }
            
            if (selectedSymptoms.includes('Bloating')) {
                tips.push({icon: '🥗', text: 'Salty aur processed foods avoid karein'});
                tips.push({icon: '🚶‍♀️', text: '15-20 minute walk digestion improve karta hai'});
            }

            if (selectedSymptoms.includes('Nausea')) {
                tips.push({icon: '🍋', text: 'Ginger tea ya lemon water nausea mein bahut effective hai'});
                tips.push({icon: '🍪', text: 'Chhote chhote meals frequent intervals par khayein'});
            }

            if (selectedSymptoms.includes('Back Pain')) {
                tips.push({icon: '🛁', text: 'Warm bath lein ya heating pad use karein'});
                tips.push({icon: '💆‍♀️', text: 'Gentle back massage ya acupressure try karein'});
            }

            if (selectedSymptoms.includes('Acne')) {
                tips.push({icon: '🧼', text: 'Face ko gentle cleanser se 2 times clean karein'});
                tips.push({icon: '💧', text: 'Hydration aur proper sleep skin health ke liye zaroori hai'});
            }

            tips.push({icon: '💊', text: 'Agar symptoms severe hain toh gynecologist se consult karein'});
            tips.push({icon: '📝', text: 'Regular symptoms track karna patterns samajhne mein help karta hai'});
            
            const container = document.getElementById('tipsContainer');
            container.innerHTML = tips.map(tip => `
                <div class="tip-item">
                    <div class="icon">${tip.icon}</div>
                    <div class="text">${tip.text}</div>
                </div>
            `).join('');
            
            container.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }

        function generateCalendar() {
            const calendar = document.getElementById('calendar');
            const today = new Date();
            const currentMonth = today.toLocaleString('default', { month: 'long', year: 'numeric' });
            document.getElementById('currentMonth').textContent = currentMonth;
            
            const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
            const lastDay = new Date(today.getFullYear(), today.getMonth() + 1, 0);
            const startingDayOfWeek = firstDay.getDay();
            
            const lastPeriod = new Date(userData.lastPeriodDate);
            const nextPeriod = new Date(lastPeriod);
            nextPeriod.setDate(lastPeriod.getDate() + userData.cycleLength);
            
            const ovulationDate = new Date(nextPeriod);
            ovulationDate.setDate(nextPeriod.getDate() - 14);
            
            let html = '';
            
            const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
            days.forEach(day => {
                html += `<div class="calendar-day header">${day}</div>`;
            });
            
            for (let i = 0; i < startingDayOfWeek; i++) {
                html += '<div class="calendar-day"></div>';
            }
            
            for (let day = 1; day <= lastDay.getDate(); day++) {
                const currentDate = new Date(today.getFullYear(), today.getMonth(), day);
                let classes = 'calendar-day';
                let marker = '';
                
                if (currentDate >= lastPeriod && currentDate < new Date(lastPeriod.getTime() + userData.periodDuration * 24 * 60 * 60 * 1000)) {
                    classes += ' period';
                    marker = '🩸';
                } else if (currentDate >= nextPeriod && currentDate < new Date(nextPeriod.getTime() + userData.periodDuration * 24 * 60 * 60 * 1000)) {
                    classes += ' period';
                    marker = '🩸';
                } else if (currentDate.toDateString() === ovulationDate.toDateString()) {
                    classes += ' ovulation';
                    marker = '✨';
                } else if (currentDate >= new Date(ovulationDate.getTime() - 5 * 24 * 60 * 60 * 1000) && 
                          currentDate <= new Date(ovulationDate.getTime() + 1 * 24 * 60 * 60 * 1000)) {
                    classes += ' fertile';
                    marker = '💕';
                }
                
                html += `
                    <div class="${classes}">
                        <div class="number">${day}</div>
                        <div class="marker">${marker}</div>
                    </div>
                `;
            }
            
            calendar.innerHTML = html;
        }

        async function sendMessage() {
            const input = document.getElementById('chatInput');
            const message = input.value.trim();
            
            if (!message) return;
            
            if (!geminiApiKey) {
                addAIMessage('⚠️ Pehle API key set karein! Settings icon par click karke Gemini API key add karein.');
                return;
            }
            
            addUserMessage(message);
            input.value = '';
            input.style.height = 'auto';
            
            showTypingIndicator();
            
            await getGeminiResponse(message);
        }

        function sendQuickMessage(message) {
            document.getElementById('chatInput').value = message;
            sendMessage();
        }

        function addUserMessage(text) {
            const messagesContainer = document.getElementById('chatMessages');
            const messageDiv = document.createElement('div');
            messageDiv.className = 'message user';
            messageDiv.innerHTML = `
                <div class="message-content">${text}</div>
                <div class="message-time">${getCurrentTime()}</div>
            `;
            messagesContainer.appendChild(messageDiv);
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }

        function addAIMessage(text) {
            const messagesContainer = document.getElementById('chatMessages');
            
            const typingIndicator = document.querySelector('.typing-indicator');
            if (typingIndicator) {
                typingIndicator.parentElement.remove();
            }
            
            const messageDiv = document.createElement('div');
            messageDiv.className = 'message ai';
            messageDiv.innerHTML = `
                <div class="message-content">${text}</div>
                <div class="message-time">${getCurrentTime()}</div>
            `;
            messagesContainer.appendChild(messageDiv);
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }

        function showTypingIndicator() {
            const messagesContainer = document.getElementById('chatMessages');
            const typingDiv = document.createElement('div');
            typingDiv.className = 'message ai';
            typingDiv.innerHTML = `
                <div class="typing-indicator">
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                </div>
            `;
            messagesContainer.appendChild(typingDiv);
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }

        async function getGeminiResponse(userMessage) {
            try {
                const bmiCategory = getBMICategory(userData.bmi);
                const context = `
You are Sakhi, a caring and knowledgeable AI health assistant for women. You can respond in both Hindi and English, mixing them naturally like how people talk in India.

User Information:
- Name: ${userData.name}
- Age: ${userData.age}
- Height: ${userData.height} cm
- Weight: ${userData.weight} kg
- BMI: ${userData.bmi} (${bmiCategory})
- Last Period: ${userData.lastPeriodDate}
- Cycle Length: ${userData.cycleLength} days
- Period Duration: ${userData.periodDuration} days
- Current Symptoms: ${selectedSymptoms.join(', ') || 'None reported'}

Important guidelines:
1. Be warm, friendly, and empathetic
2. Use Hinglish (mix of Hindi and English) naturally
3. Give accurate health advice
4. Be supportive about periods and women's health
5. Suggest seeing a doctor for serious symptoms
6. Keep responses conversational and not too long
7. Use emojis appropriately to make messages friendly
8. If asked about BMI, provide insights based on the category
9. Give diet and exercise suggestions based on BMI if relevant

User's message: ${userMessage}

Respond in a helpful, caring way. If they ask about their period dates or BMI, use the information provided above.
`;

                const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${geminiApiKey}`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        contents: [{
                            parts: [{
                                text: context
                            }]
                        }]
                    })
                });

                if (!response.ok) {
                    throw new Error('API request failed');
                }

                const data = await response.json();
                const aiResponse = data.candidates[0].content.parts[0].text;
                
                addAIMessage(aiResponse);
                
            } catch (error) {
                console.error('Error:', error);
                addAIMessage('❌ Sorry! Kuch technical problem ho gayi. Kripya API key check karein ya baad mein try karein.');
            }
        }

        function handleChatEnter(event) {
            if (event.key === 'Enter' && !event.shiftKey) {
                event.preventDefault();
                sendMessage();
            }
        }

        function openApiSettings() {
            document.getElementById('apiModal').classList.add('active');
            if (geminiApiKey) {
                document.getElementById('geminiApiKey').value = geminiApiKey;
            }
        }

        function closeApiSettings() {
            document.getElementById('apiModal').classList.remove('active');
        }

        function saveApiKey() {
            const apiKey = document.getElementById('geminiApiKey').value.trim();
            
            if (!apiKey) {
                alert('Kripya API key enter karein!');
                return;
            }
            
            geminiApiKey = apiKey;
            closeApiSettings();
            
            addAIMessage('✅ API key successfully saved! Ab aap mujhse baat kar sakti hain. Koi bhi sawaal puchhein!');
        }

        function exportToExcel() {
            const lastPeriod = new Date(userData.lastPeriodDate);
            const today = new Date();
            const daysSinceLastPeriod = Math.floor((today - lastPeriod) / (1000 * 60 * 60 * 24));
            const cycleDay = (daysSinceLastPeriod % userData.cycleLength) + 1;
            
            const nextPeriod = new Date(lastPeriod);
            nextPeriod.setDate(lastPeriod.getDate() + userData.cycleLength);
            
            const ovulationDate = new Date(nextPeriod);
            ovulationDate.setDate(nextPeriod.getDate() - 14);
            
            const bmiCategory = getBMICategory(userData.bmi);
            
            const wb = XLSX.utils.book_new();
            
            const personalData = [
                ['FemCare - Health Report'],
                ['Generated on: ' + new Date().toLocaleString()],
                [],
                ['Personal Information'],
                ['Name', userData.name],
                ['Email', userData.email],
                ['Age', userData.age + ' years'],
                ['Height', userData.height + ' cm'],
                ['Weight', userData.weight + ' kg'],
                ['BMI', userData.bmi],
                ['BMI Category', bmiCategory],
                ['Ideal Weight Range', calculateIdealWeight(userData.height)],
            ];
            
            const ws1 = XLSX.utils.aoa_to_sheet(personalData);
            XLSX.utils.book_append_sheet(wb, ws1, 'Personal Info');
            
            const periodData = [
                ['Period Tracking Data'],
                [],
                ['Last Period Date', formatDate(lastPeriod)],
                ['Next Period Date', formatDate(nextPeriod)],
                ['Cycle Length', userData.cycleLength + ' days'],
                ['Period Duration', userData.periodDuration + ' days'],
                ['Current Cycle Day', cycleDay],
                ['Ovulation Date', formatDate(ovulationDate)],
                [],
                ['Phase Information'],
                ['Current Phase', document.getElementById('currentPhaseDisplay').textContent],
            ];
            
            const ws2 = XLSX.utils.aoa_to_sheet(periodData);
            XLSX.utils.book_append_sheet(wb, ws2, 'Period Tracking');
            
            const symptomsData = [
                ['Current Symptoms'],
                [],
                ['Date', new Date().toLocaleDateString()],
                ['Symptoms Count', selectedSymptoms.length],
                [],
                ['Symptom', 'Status'],
            ];
            
            if (selectedSymptoms.length > 0) {
                selectedSymptoms.forEach(symptom => {
                    symptomsData.push([symptom, 'Active']);
                });
            } else {
                symptomsData.push(['No symptoms reported', '-']);
            }
            
            const ws3 = XLSX.utils.aoa_to_sheet(symptomsData);
            XLSX.utils.book_append_sheet(wb, ws3, 'Symptoms');
            
            const recommendations = [
                ['Health Recommendations Based on BMI'],
                [],
                ['BMI', userData.bmi],
                ['Category', bmiCategory],
                [],
                ['Recommendations'],
            ];
            
            if (bmiCategory === 'Underweight') {
                recommendations.push(['1. Protein-rich diet lein (eggs, dairy, nuts)']);
                recommendations.push(['2. Healthy fats include karein (avocado, olive oil)']);
                recommendations.push(['3. Strength training exercises karein']);
                recommendations.push(['4. Regular meals aur snacks lein']);
            } else if (bmiCategory === 'Normal') {
                recommendations.push(['1. Balanced diet maintain karein']);
                recommendations.push(['2. Regular exercise continue karein (30 min daily)']);
                recommendations.push(['3. Adequate hydration maintain karein']);
                recommendations.push(['4. Good sleep schedule follow karein']);
            } else if (bmiCategory === 'Overweight' || bmiCategory === 'Obese') {
                recommendations.push(['1. Calorie intake control karein']);
                recommendations.push(['2. Daily 45-60 min exercise karein']);
                recommendations.push(['3. Processed foods aur sugar kam karein']);
                recommendations.push(['4. Portion control practice karein']);
                recommendations.push(['5. Nutritionist se consult karein']);
            }
            
            const ws4 = XLSX.utils.aoa_to_sheet(recommendations);
            XLSX.utils.book_append_sheet(wb, ws4, 'Recommendations');
            
            const fileName = `FemCare_Report_${userData.name}_${new Date().toISOString().split('T')[0]}.xlsx`;
            XLSX.writeFile(wb, fileName);
            
            alert('✅ Excel file successfully downloaded!');
        }

        function refreshData() {
            calculateCycleInfo();
            updateBMIDisplay();
            generateCalendar();
            
            const btn = event.target;
            btn.style.transform = 'rotate(360deg)';
            btn.style.transition = 'transform 0.5s';
            setTimeout(() => {
                btn.style.transform = 'rotate(0deg)';
            }, 500);
        }

        function logout() {
            if (confirm('Kya aap logout karna chahti hain?')) {
                userData = {};
                selectedSymptoms = [];
                
                document.getElementById('dashboard').style.display = 'none';
                document.getElementById('loginPage').style.display = 'flex';
                document.getElementById('loginForm').reset();
                document.getElementById('signupForm').reset();
                showLoginForm();
                
                document.getElementById('chatMessages').innerHTML = `
                    <div class="message ai">
                        <div class="message-content">
                            Namaste! Main Sakhi hun, aapki AI health buddy! Main aapki periods, health, symptoms, BMI aur wellbeing ke baare mein koi bhi sawaal ka jawab de sakti hun. Aap mujhse Hindi ya English mein baat kar sakti hain. Kaise madad kar sakti hun aapki?
                        </div>
                        <div class="message-time">${getCurrentTime()}</div>
                    </div>
                `;
                
                document.querySelectorAll('.symptom-btn').forEach(btn => btn.classList.remove('active'));
                document.getElementById('symptomCount').textContent = '0 Selected';
            }
        }

        window.onclick = function(event) {
            const modal = document.getElementById('apiModal');
            if (event.target === modal) {
                closeApiSettings();
            }
        }