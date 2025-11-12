# 3D Presentation - CMOS Power Amplifier for LoRa

An interactive 3D web-based presentation showcasing the research paper on "919 MHz–923 MHz CMOS Power Amplifier with Bias Modulation Linearization for LoRa Applications."

## Features

- **12 Interactive 3D Slides** arranged in a circular carousel
- **Smooth Animations** with easing transitions
- **Mouse Controls** for rotating and zooming the view
- **Keyboard Navigation** using arrow keys
- **Beautiful Gradients** with unique colors for each slide
- **Floating Animation** for dynamic visual effect

## Content Overview

1. **Title Slide** - Introduction and authors
2. **LoRa Introduction** - Sub-GHz applications and benefits
3. **LoRa Technology** - Physical layer specifications
4. **CMOS Challenges** - Design constraints
5. **Linearization Techniques** - Existing approaches
6. **Bias Modulation** - Core innovation
7. **Split-Bias Approach** - Architecture details
8. **SBPA Implementation** - Circuit design
9. **Measurement Results** - S-parameters and stability
10. **Power & Efficiency** - Performance metrics
11. **Linearity Performance** - Key achievements
12. **Conclusion** - Summary and future work

## How to Run

### Start the Server

```bash
node server.js
```

### Open in Browser

Navigate to: `http://localhost:3000`

## Controls

- **← → Arrow Keys** - Navigate between slides
- **Mouse Drag** - Rotate the 3D view
- **Mouse Wheel** - Zoom in/out
- **Previous/Next Buttons** - Navigate slides
- **Reset View Button** - Return to default camera position

## Technology Stack

- **Three.js** - 3D graphics rendering
- **HTML5 Canvas** - Dynamic slide content generation
- **Vanilla JavaScript** - No framework dependencies
- **Node.js HTTP Server** - Simple local hosting

## Key Research Highlights

- **Linear Output Power**: 21 dBm with 29% PAE
- **Peak PAE**: 44.4% at 921 MHz
- **Linearity**: ACLR < -30 dBc, EVM < 4%
- **Frequency Range**: 919-923 MHz (Asia LoRa band)
- **Technology**: 180nm CMOS process
- **Innovation**: On-chip bias modulation without pre-distortion

## Browser Compatibility

Works best in modern browsers with WebGL support:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## License

Educational presentation based on published research paper.
