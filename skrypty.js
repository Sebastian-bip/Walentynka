// ⚠️ EDIT THIS DATE - Set your relationship start date here
        // Format: 'YYYY-MM-DD' (Year-Month-Day)
        const startDate = new Date('2025-11-30'); // ← CHANGE THIS DATE
        
        function updateTimer() {
            const now = new Date();
            const diff = now - startDate;
            
            // Calculate time differences
            const totalSeconds = Math.floor(diff / 1000);
            const totalMinutes = Math.floor(totalSeconds / 60);
            const totalHours = Math.floor(totalMinutes / 60);
            const totalDays = Math.floor(totalHours / 24);
            
            // Calculate years, months, days
            let years = now.getFullYear() - startDate.getFullYear();
            let months = now.getMonth() - startDate.getMonth();
            let days = now.getDate() - startDate.getDate();
            
            // Adjust for negative values
            if (days < 0) {
                months--;
                const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
                days += prevMonth.getDate();
            }
            
            if (months < 0) {
                years--;
                months += 12;
            }
            
            // Calculate remaining hours
            const hours = now.getHours() - startDate.getHours();
            const displayHours = hours >= 0 ? hours : hours + 24;
            
            // Update display
            document.getElementById('years').textContent = years;
            document.getElementById('months').textContent = months;
            document.getElementById('days').textContent = days;
            document.getElementById('hours').textContent = displayHours;
            
            // Hide years block if less than 1 year
            const yearsBlock = document.getElementById('years').closest('.timer-block');
            if (years === 0) {
                yearsBlock.style.display = 'none';
            } else {
                yearsBlock.style.display = 'block';
            }
        }
        
        // Update immediately and then every minute
        updateTimer();
        setInterval(updateTimer, 60000); // Update every minute