// function calculateGrade(score) {
//   if (score > 100 || score < 0) {
//     return 'Invalid score';
//   } else if (score >= 70) {
//     return 'A';
//   } else if (score >= 60) {
//     return 'B';
//   } else if (score >= 50) {
//     return 'C';
//   } else if (score >= 40) {
//     return 'D';
//   } else {
//     return 'F';
//   }

// }

// // Example call:
// console.log(calculateGrade(75)); // Displays 'A'



        // JavaScript code goes here, as an internal script
        function calculateGrade(score) {
            if (score > 100 || score < 0) {
                return 'Invalid score';
            } else if (score >= 70) {
                return 'A';
            } else if (score >= 60) {
                return 'B';
            } else if (score >= 50) {
                return 'C';
            } else if (score >= 40) {
                return 'D';
            } else {
                return 'F';
            }
        }

        // Function to get input and display result
        function displayGrade() {
            // Get the score from the input field
            const scoreInput = document.getElementById('score');
            const score = parseFloat(scoreInput.value); // Convert the input value to a number

            // Calculate the grade
            const grade = calculateGrade(score);

            // Display the result in the output area
            document.getElementById('result').innerHTML = `Score: ${score} | Grade: **${grade}**`;

            // Also log the result to the console as requested
            console.log(`Score: ${score} | Grade: ${grade}`);
        }




let numbers = [12, 45, 3, 22, 89, 5, 30];

// 1. Print all numbers using a loop (for...of loop example)
console.log("All numbers:");
for (const number of numbers) {
  console.log(number);
}

// 2. Print only even numbers
console.log("Even numbers:");
for (const number of numbers) {
  if (number % 2 === 0) {
    console.log(number);
  }
}

// 3. Find and print the largest number
let largestNumber = numbers[0]; // Initialize with the first number
for (let i = 1; i < numbers.length; i++) {
  if (numbers[i] > largestNumber) {
    largestNumber = numbers[i];
  }
}
console.log("Largest number:", largestNumber);

// 4. Calculate and print the total sum of the array
let sum = 0;
for (const number of numbers) {
  sum += number;
}
console.log("Total sum:", sum);



ript>
        // JavaScript Code
        let numbers = [12, 45, 3, 22, 89, 5, 30];
        const resultsDiv = document.getElementById('results');

        function printResult(title, content) {
            const p = document.createElement('p');
            p.innerHTML = `<strong>${title}:</strong> ${content}`;
            resultsDiv.appendChild(p);
        }

        // 1. Print all numbers using a loop
        function printAllNumbers() {
            let output = '';
            for (let i = 0; i < numbers.length; i++) {
                output += numbers[i] + (i === numbers.length - 1 ? '' : ', ');
            }
            printResult('All numbers', output);
        }

        // 2. Print only even numbers
        function printEvenNumbers() {
            let output = '';
            for (let i = 0; i < numbers.length; i++) {
                if (numbers[i] % 2 === 0) { // The modulus operator (%) checks for an even number
                    output += numbers[i] + ', ';
                }
            }
            printResult('Even numbers', output.slice(0, -2)); // Remove trailing comma and space
        }

        // 3. Find and print the largest number
        function findLargestNumber() {
            let largest = numbers[0]; // Initialize largest with the first element
            for (let i = 1; i < numbers.length; i++) {
                if (numbers[i] > largest) {
                    largest = numbers[i];
                }
            }
            printResult('Largest number', largest);
        }

        // 4. Calculate and print the total sum of the array
        function calculateSum() {
            let sum = 0;
            for (let i = 0; i < numbers.length; i++) { // An iterative approach uses a loop
                sum += numbers[i];
            }
            printResult('Total sum', sum);
        }

        // Run all functions when the script loads
        window.onload = () => {
            printAllNumbers();
            printEvenNumbers();
            findLargestNumber();
            calculateSum();
        };

// 1. Create an object called student with name, age, course, and scores (array of 3 numbers).
const student = {
    name: 'Alice Smith',
    age: 20,
    course: 'Computer Science',
    scores: [85, 92, 88]
};

// 2. Print the student's name and course.
console.log(`Student Name: ${student.name}`);
console.log(`Course: ${student.course}`);

// 3. Calculate the average of the scores.
// The reduce method sums all elements, then divides by the number of elements (scores.length).
const averageScore = student.scores.reduce((sum, score) => sum + score, 0) / student.scores.length;

// 4. Display: 'Student’s average score is __' (replace with actual values).
console.log(`Student’s average score is ${averageScore}`);


    
        // JavaScript code
        document.addEventListener('DOMContentLoaded', (event) => {
            // Get references to the HTML elements
            const numberInput = document.getElementById('number-input');
            const checkButton = document.getElementById('check-button');
            const resultParagraph = document.getElementById('result-paragraph');

            // Function to handle the number check logic
            function checkNumber() {
                // Get the number from the input field and convert it to an integer
                const number = parseInt(numberInput.value, 10);

                // Check if the input is a valid number
                if (isNaN(number)) {
                    resultParagraph.textContent = 'Please enter a valid number.';
                    resultParagraph.className = 'red'; // Optional: Use red for error messages
                    return;
                }

                // Check if the number is even or odd using the modulo operator (%)
                if (number % 2 === 0) {
                    resultParagraph.textContent = 'The number is Even';
                    resultParagraph.className = 'green';
                } else {
                    resultParagraph.textContent = 'The number is Odd';
                    resultParagraph.className = 'red';
                }
            }

            // Use addEventListener to attach the click event handler to the button
            checkButton.addEventListener('click', checkNumber);
        });
    
document.addEventListener('DOMContentLoaded', () => {
    // Select elements from the HTML
    const checkBtn = document.getElementById('checkBtn');
    const ageInput = document.getElementById('age');
    const citizenCheckbox = document.getElementById('citizen');
    const resultDiv = document.getElementById('result');

    // Add an event listener to the button
    checkBtn.addEventListener('click', () => {
        // Convert the age input value to a number
        const age = Number(ageInput.value);
        const isCitizen = citizenCheckbox.checked;

        // Clear previous results
        resultDiv.textContent = '';
        resultDiv.style.color = '';

        // Check eligibility conditions
        if (isNaN(age) || age < 0) {
            resultDiv.textContent = 'Invalid age input.';
            resultDiv.style.color = 'black';
        } else if (age < 18) {
            resultDiv.textContent = 'Too young to vote';
            resultDiv.style.color = 'red';
        } else if (age > 100) {
            resultDiv.textContent = 'Invalid age';
            resultDiv.style.color = 'red';
        } else if (!isCitizen) {
            resultDiv.textContent = 'Only citizens can vote';
            resultDiv.style.color = 'red';
        } else {
            // Otherwise, the person is eligible
            resultDiv.textContent = 'You are eligible to vote';
            resultDiv.style.color = 'green';
        }
    });
});

