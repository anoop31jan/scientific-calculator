# Scientific Calculator App

A beautiful, modern scientific calculator built with HTML, CSS, and JavaScript.

## Features

- ✨ Modern, glass-morphism design
- 🔢 Basic arithmetic operations (+, -, ×, ÷)
- 🧮 **Scientific Functions:**
  - **Logarithmic**: log (base 10), ln (natural log)
  - **Root Functions**: √ (square root), ∛ (cube root)
  - **Power Functions**: x², x³, x^y (any power)
  - **Trigonometric**: sin, cos, tan (in degrees)
- 🎯 Responsive layout for all screen sizes
- ⌨️ Enhanced keyboard support
- 🚫 Comprehensive error handling
- 🎨 Smooth animations and hover effects

## How to Use

### Running the Calculator
1. Open `index.html` in any modern web browser
2. Use the on-screen buttons or your keyboard to perform calculations

### Basic Operations
- **Numbers (0-9)**: Enter digits
- **Operators (+, -, ×, ÷)**: Perform arithmetic operations
- **Decimal (.)**: Add decimal point
- **Equals (=)**: Calculate result
- **C**: Clear all
- **⌫**: Delete last character

### Scientific Functions

#### Logarithmic Functions
- **log**: Base-10 logarithm
- **ln**: Natural logarithm (base e)
- *Usage*: Enter number → Press log/ln button

#### Root Functions
- **√**: Square root
- **∛**: Cube root
- *Usage*: Enter number → Press root button

#### Power Functions
- **x²**: Square the number
- **x³**: Cube the number
- **x^y**: Raise x to the power of y
- *Usage for x^y*: Enter base → Press x^y → Enter exponent → Press =

#### Trigonometric Functions
- **sin**: Sine (input in degrees)
- **cos**: Cosine (input in degrees)
- **tan**: Tangent (input in degrees)
- *Usage*: Enter angle in degrees → Press sin/cos/tan button

### Keyboard Shortcuts
- **Number keys (0-9)**: Enter numbers
- **+, -, *, /**: Basic operators
- **Enter or =**: Calculate/Complete operation
- **Escape or C**: Clear all
- **Backspace**: Delete last character
- **s**: Calculate sine
- **q**: Calculate square root
- **^**: Power operation (x^y)

### Example Calculations

```
Basic: 5 + 3 = 8
Square: 4 → x² = 16
Square Root: 16 → √ = 4
Power: 2 → x^y → 3 → = = 8 (2³)
Trigonometry: 30 → sin = 0.5
Logarithm: 100 → log = 2
```

## Error Handling

The calculator includes comprehensive error checking:
- ❌ Division by zero
- ❌ Negative numbers for square root
- ❌ Invalid inputs for logarithms (≤ 0)
- ❌ Invalid mathematical operations

## Technical Details

- **Frontend**: Pure HTML5, CSS3, JavaScript (ES6+)
- **Styling**: CSS Grid, Flexbox, Glass-morphism design
- **Math Library**: JavaScript Math object for scientific functions
- **Trigonometry**: Operates in degrees (automatically converts to radians)
- **Precision**: Rounds results to avoid floating-point errors

## Browser Compatibility

Works on all modern browsers including:
- Chrome, Firefox, Safari, Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

Enjoy advanced calculating! 🧮📐 