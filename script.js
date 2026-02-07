    const medicalData = {
        headache: {
            med: "Paracetamol (500mg)",
            food: "Water, Ginger tea, Almonds",
            avoid: "Caffeine, Aged cheese, Alcohol"
        },
        fever: {
            med: "Paracetamol (650mg) or Ibuprofen",
            food: "Soup, Fruits, Plenty of fluids",
            avoid: "Fried food, Spicy food, Caffeine"
        },
        cold: {
            med: "Antihistamine or Decongestant",
            food: "Warm fluids, Honey, Garlic",
            avoid: "Cold drinks, Dairy products"
        },
        cough: {
            med: "Cough Syrup (e.g., Ambroxol)",
            food: "Warm water, Ginger, Honey",
            avoid: "Ice cream, Cold water, Smoking"
        }
    };

    function getAdvice() {
        const name = document.getElementById("userName").value;
        const problem = document.getElementById("problemSelect").value;
        const resultArea = document.getElementById("resultArea");
        const resultContent = document.getElementById("resultContent");

        if (!name || !problem) {
            alert("Please enter your name and select a problem!");
            return;
        }

        const data = medicalData[problem];
        
        resultArea.style.display = "block";
        resultArea.style.backgroundColor = "#e9ecef";

        resultContent.innerHTML = `
            <h3>Hello, ${name}!</h3>
            <p><strong>Selected Issue:</strong> ${problem.toUpperCase()}</p>
            <div class="result-item">
                <div class="result-title">Prescribed Medicine:</div>
                <div class="medicine">${data.med}</div>
            </div>
            <div class="result-item">
                <div class="result-title">Foods to Eat:</div>
                <div class="recommend">${data.food}</div>
            </div>
            <div class="result-item">
                <div class="result-title">Foods to Avoid:</div>
                <div class="avoid">${data.avoid}</div>
            </div>
        `;
    }