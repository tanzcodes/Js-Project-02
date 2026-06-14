 function checkSignal() {
            
            let color = document.getElementById('colorInput').value.toLowerCase().trim();
            let resultDiv = document.getElementById('result');

            if (color === "red") {
                resultDiv.innerText = "Must Stop";
                resultDiv.className = "message-box red";
            } 
            else if (color === "yellow") {
                resultDiv.innerText = "Ready to move";
                resultDiv.className = "message-box yellow";
            } 
            else if (color === "green") {
                resultDiv.innerText = "Move now";
                resultDiv.className = "message-box green";
            } 
            else {
                resultDiv.innerText = "Please enter a valid color";
                resultDiv.className = "message-box"; // Reset to default
            }
        }