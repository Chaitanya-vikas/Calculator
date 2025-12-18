# Real Life Calculator

![Calculator](calculator.png)

A simple, interactive web-based calculator application with a modern UI and smooth user experience.

## Features

- ✅ **Basic Arithmetic Operations**: Addition, subtraction, multiplication, and division
- ✅ **Modulo Operation**: Calculate remainders
- ✅ **Decimal Support**: Perform calculations with decimal numbers
- ✅ **Clear Function**: Reset the calculator with the "C" button
- ✅ **Delete Function**: Remove the last entered digit using "Del" button
- ✅ **Error Handling**: Display "Error" for invalid expressions
- ✅ **Responsive Design**: Grid-based layout with hover effects
- ✅ **Modern UI**: Gradient background, rounded corners, and shadow effects
- ✅ **Interactive Buttons**: Color-coded buttons for different operations

## File Structure

```
calculator/
├── index.html      # Main HTML file with calculator markup and logic
├── styles.css      # CSS stylesheet for calculator styling
├── script.js       # Additional JavaScript (not currently used by calculator)
└── README.md       # This file
```

## How to Use

1. **Open the Calculator**: Open `index.html` in any modern web browser
2. **Enter Numbers**: Click number buttons (0-9) to enter values
3. **Select Operation**: Click an operation button (+, -, *, /, %)
4. **Complete Calculation**: Click "=" to see the result
5. **Clear Display**: Click "C" to reset the calculator
6. **Remove Last Digit**: Click "Del" to delete the most recent input

## Example Calculations

- `7 + 8 =` → `15`
- `10 * 5 =` → `50`
- `20 / 4 =` → `5`
- `17 % 5 =` → `2`
- `3.5 + 2.5 =` → `6`

## Technical Details

### HTML Structure
- Calculator container with 4-column grid layout
- Input display area (spans all 4 columns)
- 20 calculator buttons arranged in a grid

### CSS Features
- **Grid Layout**: 4-column responsive grid
- **Color Scheme**: 
  - Gray buttons for numbers
  - Blue buttons for operations
  - Red buttons for Clear and Delete
  - White background for display
- **Effects**:
  - Hover effects on buttons (color change)
  - Box shadow for depth
  - Rounded corners
  - Gradient background

### JavaScript Logic
- Event listeners on all buttons
- Calculation using JavaScript's `eval()` function
- Error handling with try-catch block
- Display update in real-time

## Browser Support

Works on all modern browsers that support:
- ES6 JavaScript
- CSS Grid Layout
- CSS Gradients

Tested on:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

## Limitations

- Uses `eval()` for calculations (acceptable for simple calculator, but not recommended for production applications)
- No support for complex nested expressions or keyboard input
- No calculation history

## Future Enhancements

- Keyboard support for number and operation input
- Calculation history
- Scientific calculator functions (sin, cos, sqrt, etc.)
- Redo/Undo functionality
- Dark/Light theme toggle
- Mobile-optimized interface

## Getting Started

### Quick Start
1. Clone or download this project
2. Open `index.html` in your web browser
3. Start calculating!

### No Installation Required
This is a pure HTML/CSS/JavaScript project with no dependencies or build process.

## License

This project is free to use and modify.

## Notes

- The calculator performs operations sequentially (left to right)
- Invalid expressions (e.g., "5++3") will display "Error"
- Clearing the display does not reset the calculation history in the background
- All calculations are performed client-side in the browser

---

Enjoy using the calculator! 🧮
