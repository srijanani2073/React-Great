// Greatest of 3 Numbers Finder using React
const { useState, useEffect } = React;
const { createRoot } = ReactDOM;

// Main App Component
function GreatestNumberApp() {
    const [activeTab, setActiveTab] = useState('compare');
    const [num1, setNum1] = useState(15);
    const [num2, setNum2] = useState(25);
    const [num3, setNum3] = useState(10);
    const [result, setResult] = useState(null);
    const [comparisonSteps, setComparisonSteps] = useState([]);
    const [history, setHistory] = useState([]);

    // Function to find greatest of 3 numbers using multiple methods
    const findGreatest = (a, b, c) => {
        const numbers = [
            { value: parseFloat(a), label: 'First', original: a },
            { value: parseFloat(b), label: 'Second', original: b },
            { value: parseFloat(c), label: 'Third', original: c }
        ];

        // Check for invalid inputs
        if (numbers.some(num => isNaN(num.value))) {
            return {
                error: 'Please enter valid numbers for all three inputs',
                numbers: numbers
            };
        }

        // Method 1: Using Math.max
        const greatest = Math.max(numbers[0].value, numbers[1].value, numbers[2].value);
        
        // Method 2: Using if-else comparisons
        const ifElseResult = findGreatestIfElse(numbers[0].value, numbers[1].value, numbers[2].value);
        
        // Method 3: Using ternary operator
        const ternaryResult = findGreatestTernary(numbers[0].value, numbers[1].value, numbers[2].value);

        // Find all numbers that are equal to the greatest
        const greatestNumbers = numbers.filter(num => num.value === greatest);
        const istie = greatestNumbers.length > 1;

        // Generate comparison steps
        const steps = generateComparisonSteps(numbers[0].value, numbers[1].value, numbers[2].value);

        return {
            numbers: numbers,
            greatest: greatest,
            greatestNumbers: greatestNumbers,
            isValid: true,
            istie: istie,
            methods: {
                mathMax: greatest,
                ifElse: ifElseResult,
                ternary: ternaryResult
            },
            steps: steps
        };
    };

    // Method using if-else statements
    const findGreatestIfElse = (a, b, c) => {
        let greatest;
        if (a >= b && a >= c) {
            greatest = a;
        } else if (b >= a && b >= c) {
            greatest = b;
        } else {
            greatest = c;
        }
        return greatest;
    };

    // Method using ternary operator
    const findGreatestTernary = (a, b, c) => {
        return (a >= b) ? ((a >= c) ? a : c) : ((b >= c) ? b : c);
    };

    // Generate step-by-step comparison
    const generateComparisonSteps = (a, b, c) => {
        const steps = [];
        
        steps.push({
            description: 'Initial Numbers',
            comparison: `a = ${a}, b = ${b}, c = ${c}`,
            highlight: false
        });

        // Step 1: Compare a and b
        steps.push({
            description: 'Step 1: Compare first two numbers',
            comparison: `${a} ${a >= b ? '>=' : '<'} ${b}`,
            result: a >= b ? `${a} is greater or equal` : `${b} is greater`,
            highlight: false
        });

        // Step 2: Compare result with c
        const tempMax = Math.max(a, b);
        steps.push({
            description: 'Step 2: Compare with third number',
            comparison: `${tempMax} ${tempMax >= c ? '>=' : '<'} ${c}`,
            result: tempMax >= c ? `${tempMax} is the greatest` : `${c} is the greatest`,
            highlight: true
        });

        // Final result
        const final = Math.max(a, b, c);
        const equalNumbers = [a, b, c].filter(num => num === final);
        if (equalNumbers.length > 1) {
            steps.push({
                description: 'Result',
                comparison: `Multiple numbers are equal`,
                result: `Greatest value: ${final} (appears ${equalNumbers.length} times)`,
                highlight: true
            });
        } else {
            steps.push({
                description: 'Result',
                comparison: `Greatest number found`,
                result: `Greatest value: ${final}`,
                highlight: true
            });
        }

        return steps;
    };

    // Handle comparison
    const handleCompareNumbers = () => {
        const result = findGreatest(num1, num2, num3);
        setResult(result);
        
        if (result.isValid) {
            setComparisonSteps(result.steps);
            
            // Add to history
            const historyEntry = {
                numbers: [parseFloat(num1), parseFloat(num2), parseFloat(num3)],
                greatest: result.greatest,
                timestamp: new Date().toLocaleTimeString(),
                istie: result.isTime
            };
            
            setHistory(prev => [historyEntry, ...prev.slice(0, 9)]); // Keep last 10 entries
        } else {
            setComparisonSteps([]);
        }
    };

    // Generate random numbers
    const generateRandomNumbers = () => {
        const random1 = Math.floor(Math.random() * 100) + 1;
        const random2 = Math.floor(Math.random() * 100) + 1;
        const random3 = Math.floor(Math.random() * 100) + 1;
        
        setNum1(random1);
        setNum2(random2);
        setNum3(random3);
        
        // Auto-compare after generating
        setTimeout(() => {
            const result = findGreatest(random1, random2, random3);
            setResult(result);
            if (result.isValid) {
                setComparisonSteps(result.steps);
            }
        }, 100);
    };

    // Clear all inputs
    const clearInputs = () => {
        setNum1('');
        setNum2('');
        setNum3('');
        setResult(null);
        setComparisonSteps([]);
    };

    // Clear history
    const clearHistory = () => {
        setHistory([]);
    };

    // Auto-compare on component mount
    useEffect(() => {
        handleCompareNumbers();
    }, []);

    // Handle input changes
    const handleNum1Change = (e) => {
        setNum1(e.target.value);
    };

    const handleNum2Change = (e) => {
        setNum2(e.target.value);
    };

    const handleNum3Change = (e) => {
        setNum3(e.target.value);
    };

    // Switch tabs
    const switchTab = (tab) => {
        setActiveTab(tab);
    };

    // Load example from history
    const loadFromHistory = (historyItem) => {
        setNum1(historyItem.numbers[0]);
        setNum2(historyItem.numbers[1]);
        setNum3(historyItem.numbers[2]);
        setActiveTab('compare');
        setTimeout(() => handleCompareNumbers(), 100);
    };

    return React.createElement('div', { className: 'container' },
        // Title
        React.createElement('h1', { className: 'title' }, 'Greatest of 3 Numbers'),
        React.createElement('p', { className: 'subtitle' }, 
        ),
        
        // Tabs
        React.createElement('div', { className: 'tabs' },
            React.createElement('button', {
                className: `tab ${activeTab === 'compare' ? 'active' : ''}`,
                onClick: () => switchTab('compare')
            }, 'Compare Numbers'),
            
        ),

        // Compare Numbers Tab
        activeTab === 'compare' && React.createElement('div', null,
            React.createElement('div', { className: 'input-section' },
                // Number inputs
                React.createElement('div', { className: 'numbers-input' },
                    React.createElement('div', { className: 'number-input-group' },
                        React.createElement('label', { htmlFor: 'num1' }, 'First Number'),
                        React.createElement('input', {
                            type: 'number',
                            id: 'num1',
                            value: num1,
                            onChange: handleNum1Change,
                            step: 'any'
                        })
                    ),
                    
                    React.createElement('div', { className: 'vs-text' }, 'VS'),
                    
                    React.createElement('div', { className: 'number-input-group' },
                        React.createElement('label', { htmlFor: 'num2' }, 'Second Number'),
                        React.createElement('input', {
                            type: 'number',
                            id: 'num2',
                            value: num2,
                            onChange: handleNum2Change,
                            step: 'any'
                        })
                    ),
                    
                    React.createElement('div', { className: 'vs-text' }, 'VS'),
                    
                    React.createElement('div', { className: 'number-input-group' },
                        React.createElement('label', { htmlFor: 'num3' }, 'Third Number'),
                        React.createElement('input', {
                            type: 'number',
                            id: 'num3',
                            value: num3,
                            onChange: handleNum3Change,
                            step: 'any'
                        })
                    )
                ),

                // Buttons
                React.createElement('div', { className: 'button-group' },
                    React.createElement('button', {
                        className: 'button',
                        onClick: handleCompareNumbers
                    }, 'Find Greatest'),
                    React.createElement('button', {
                        className: 'button secondary',
                        onClick: clearInputs
                    }, 'Clear')
                )
            ),

            // Result Display
            result && React.createElement('div', { className: 'result-section' },
                React.createElement('div', {
                    className: `greatest-result ${result.error ? 'error' : (result.isTime ? 'tie' : 'success')}`
                }, result.error ? result.error : 
                    result.isTime 
                        ? `Multiple numbers equal ${result.greatest}`
                        : `Greatest number is: ${result.greatest}`
                ),

            )
        ),
    );
}

// Render the app
document.addEventListener('DOMContentLoaded', function() {
    const root = createRoot(document.getElementById('root'));
    root.render(React.createElement(GreatestNumberApp));
});